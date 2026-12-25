---
id: create-an-external-collection.md
title: "Create an External Collection"
summary: "An external collection is a type of data collection in Milvus that accesses data from external storage systems or database tables such as AWS S3 and Iceberg without copying it into Milvus. It acts as a query layer over data lakes while maintaining compatibility with Milvus query interfaces."
beta: Milvus 3.0.x
---

# Create an External Collection

An external collection is a type of data collection in Milvus that accesses data from external storage systems or database tables such as AWS S3 and Iceberg without copying it into Milvus. It acts as a query layer over data lakes while maintaining compatibility with Milvus query interfaces.

<div class="alert note">

This feature requires Storage V3. For enablement instructions and compatibility considerations, see [Storage V3](storage-v3.md).

</div>


## Overview

In a typical AI data pipeline, users may already have stored their data in Parquet or other formats on their storage system, such as AWS S3. To make Milvus consume this externally stored data, users usually need to import it into Milvus' own storage using Extract-Transform-Load (ETL) pipelines.

This bring-your-data-to-Milvus workflow creates redundant data that is hard to synchronize and adds to the engineering maintenance burden to ensure data consistency.

![Bring data to compute workflow](../../../../assets/external-collection-bring-data-to-compute.png)

To resolve these issues, Milvus delivers external collections that let you access your externally stored data from Milvus without worrying about data synchronization and ETL pipelines.

![Bring compute to data workflow](../../../../assets/external-collection-bring-compute-to-data.png)

Once created, an external collection can access your data directly and keep it in the same place where you store it. In the background, Milvus creates manifest files to record the mappings between the Milvus metadata and the rows in external data files. After the manifest files are ready, you can create indexes in the external collection as you would in any managed collection.

When your data changes, manually triggering a sub-second refresh updates the metadata, keeping Milvus always up to date.


## Step 1: Create schema

As with creating a managed collection, you also need to create a schema before creating an external collection. However, the schema is slightly different from that of a managed collection.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#javascript">NodeJS</a>
    <a href="#bash">cURL</a>
</div>

```python
from pymilvus import MilvusClient, DataType

schema = MilvusClient.create_schema(
    external_source='s3://s3.<region-id>.amazonaws.com/<bucket>/',
    external_spec='{
        "format": "parquet",
        "extfs": {
            ...
        }
    }'
)
```

```java
import com.google.gson.JsonObject;
import io.milvus.v2.service.collection.request.CreateCollectionReq;

JsonObject externalSpec = new JsonObject();
externalSpec.addProperty("format", "parquet");
externalSpec.add("extfs", new JsonObject());

CreateCollectionReq.CollectionSchema schema = CreateCollectionReq.CollectionSchema.builder()
        .externalSource("s3://s3.<region-id>.amazonaws.com/<bucket>/")
        .externalSpec(externalSpec)
        .build();
```

```go
import (
    "github.com/milvus-io/milvus/client/v3/entity"
    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

schema := entity.NewSchema().
    WithName("product_embeddings").
    WithExternalSource("s3://my-bucket/embeddings/").
    WithExternalSpec(`{"format": "parquet", "extfs": { ... }}`)
```

```javascript
import { MilvusClient, DataType } from "@zilliz/milvus2-sdk-node";

// The Node.js SDK takes these values as createCollection() parameters
const external_source = "s3://s3.<region-id>.amazonaws.com/<bucket>/";
const external_spec = JSON.stringify({
    format: "parquet",
    extfs: {
        // ...
    },
});
```

```bash
export fields='[
        {
            "fieldName": "product_id",
            "dataType": "Int64",
            "isPrimary": true
        },
        {
            "fieldName": "embedding",
            "dataType": "FloatVector",
            "elementTypeParams": {
                "dim": "768"
            }
        },
        {
            "fieldName": "product_name",
            "dataType": "VarChar",
            "elementTypeParams": {
                "max_length": 512
            }
        }
    ]'
```

To create the schema for an external collection, you need to specify the source data URI, the data format, and authentication settings.

<table>
   <tr>
     <th><p>Parameter Name</p></th>
     <th><p>Parameter Description</p></th>
     <th><p>Example Value</p></th>
   </tr>
   <tr>
     <td><p><code>format</code></p></td>
     <td><p>Format of the target source data. Use <code>parquet</code> for Parquet files, <code>lance-table</code> for a Lance dataset directory, <code>vortex</code> for Vortex files, or <code>iceberg-table</code> for an Iceberg table. For Iceberg, <code>external_source</code> must point to the table's metadata JSON file.</p></td>
     <td><p><code>parquet</code></p></td>
   </tr>
   <tr>
     <td><p><code>snapshot_id</code></p></td>
     <td><p>A valid snapshot ID from the source table's metadata. For Iceberg (<code>iceberg-table</code>), it pins the Iceberg snapshot to read: omitting it reads the current snapshot of the metadata JSON file that <code>external_source</code> points to, and snapshots written after that file are not discovered automatically. For Lance (<code>lance-table</code>), it pins a specific Lance dataset version, so refreshes keep reading that version even after the dataset is overwritten: omit it to always read the latest Lance version. This parameter applies only when you set <code>format</code> to <code>iceberg-table</code> or <code>lance-table</code>.</p></td>
     <td><p><code>473984310232959286</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs</code></p></td>
     <td><p>External file system settings in a stringified JSON structure.</p></td>
     <td><p>--</p></td>
   </tr>
</table>

<details summary="Iceberg table example">

For an Iceberg table on AWS S3, the following `external_spec` uses IAM authentication. The Milvus deployment must already have access to the metadata JSON and the manifest and data files it references.

Set `external_source` to your metadata file, such as `s3://s3.us-west-2.amazonaws.com/my-bucket/my-table/metadata/v1.metadata.json`. Replace `snapshot_id` with an existing snapshot ID from that file and adjust `extfs` for your storage environment. Omitting `snapshot_id` reads the current snapshot of that metadata file: refreshing with `v1.metadata.json` does not discover a new `v2.metadata.json` automatically. To move to a newer snapshot, point `external_source` at the newer metadata file and refresh again.

```json
{
    "format": "iceberg-table",
    "snapshot_id": "473984310232959286",
    "extfs": {
        "cloud_provider": "aws",
        "region": "us-west-2",
        "use_iam": "true"
    }
}
```

For supported storage providers and Iceberg restrictions, see [Storage V3](storage-v3.md).

</details>

<details summary="Lance dataset example">

For a Lance dataset directory on AWS S3, set `external_source` to the dataset directory URI and `format` to `lance-table`. To pin a fixed dataset version instead of always reading the latest one, add `snapshot_id` with the target Lance version number.

```json
{
    "format": "lance-table",
    "snapshot_id": "1",
    "extfs": {
        "cloud_provider": "aws",
        "region": "us-west-2",
        "use_iam": "true"
    }
}
```

`snapshot_id` accepts the version number as a JSON number or a numeric string, such as `"1"`. After refreshing the collection, confirm that the pinned version is being read by comparing the row count — for example, `count(*)` through a query or the collection's `row_count` statistic — against the number of rows in that version of the dataset. A value that cannot be parsed as an integer, such as `"v2"`, is rejected: creating the collection or refreshing it fails with an invalid-spec error, rather than silently falling back to the latest version. Omit `snapshot_id` to read the latest Lance version: `0` and `-1` are also treated as the latest version.

</details>

<details summary="Authentication Options">

You have the following options to set the authentication settings:

### Use AWS AK/SK

This option applies to self-hosted MinIO or the scenario where you have AK/SK for work.

```json
{
    "format": "...",
    "extfs": {
        "access_key_id":     "AKIA..",
        "access_key_value":  "u4Lh...",
        "region":            "us-west-2",
        "cloud_provider":    "aws",
        "use_ssl":           "true",
        "use_virtual_host":  "true"
    }
}
```

<table>
   <tr>
     <th><p>Parameter Name</p></th>
     <th><p>Parameter Description</p></th>
     <th><p>Example Value</p></th>
   </tr>
   <tr>
     <td><p><code>extfs.access_key_id</code></p></td>
     <td><p>Access key ID</p></td>
     <td><p><code>AKIA...</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.access_key_value</code></p></td>
     <td><p>Access key value</p></td>
     <td><p><code>u7LH...</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.region</code></p></td>
     <td><p>Cloud region ID</p></td>
     <td><p><code>us-west-2</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.cloud_provider</code></p></td>
     <td><p>Cloud provider ID</p></td>
     <td><p><code>aws</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.use_ssl</code></p></td>
     <td><p>Whether SSL is used to establish connections.</p></td>
     <td><p><code>true</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.use_virtual_host</code></p></td>
     <td><p>Whether to use virtual hosting for access to your bucket.</p><p>For details, refer to <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html">this article</a>.</p></td>
     <td><p><code>true</code></p></td>
   </tr>
</table>

### Use AWS IAM

This option applies to the scenario where Milvus runs on an EC2 instance or an EKS cluster. In this case, you do not need to hardcode the AK/SK.

```json
{
    "format": "...",
    "extfs": {
        "use_iam":           "true",
        "iam_endpoint":      "https://sts.<region>.amazonaws.com",
        "region":            "us-west-2",
        "cloud_provider":    "aws",
        "use_ssl":           "true"
    }
}
```

<table>
   <tr>
     <th><p>Parameter Name</p></th>
     <th><p>Parameter Description</p></th>
     <th><p>Example Value</p></th>
   </tr>
   <tr>
     <td><p><code>extfs.use_iam</code></p></td>
     <td><p>Whether to use AWS IAM.</p><p>Set this to <code>"true"</code> for this option.</p></td>
     <td><p><code>true</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.iam_endpoint</code></p></td>
     <td><p>A valid AWS STS endpoint. </p><p>For details, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_region-endpoints.html">this article</a>.</p></td>
     <td><p><code>https:&ast;//&ast;sts.&lt;region&gt;.amazonaws.com</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.region</code></p></td>
     <td><p>Cloud region ID</p></td>
     <td><p><code>us-west-2</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.cloud_provider</code></p></td>
     <td><p>Cloud provider ID</p></td>
     <td><p><code>aws</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.use_ssl</code></p></td>
     <td><p>Whether SSL is used to establish connections.</p></td>
     <td><p><code>true</code></p></td>
   </tr>
</table>

### Use Milvus global credentials

This option applies when you store external data in the Milvus bucket, and the global MinIO settings specified in `milvus.yaml` can be used directly to access the data.

```json
{
    "format": "...",
    "extfs": {
        "storage_type": "remote"
    }
}
```

### Use IAM Role ARN

This option applies when your organization uses different AWS accounts to manage the Milvus cluster and the bucket that holds the target data files.

In this case, the bucket owner should create an IAM role that

- Attaches `AmazonS3FullAccess` or a more fine-grained policy for bucket access.

- Includes a self-defined `sts:ExternalId` in the Condition field of the role's Trust Policy.

Then, the bucket owner should provide you with the IAM role ARN and the External ID so you can call `sts:AssumeRole` with those values to assume the IAM Role.

The following is an example permission policy to be attached to the IAM role with the allowed permissions. You can adjust this to meet your requirements.

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "s3:ListBucket",
                "s3:GetBucketLocation"
            ],
            "Resource": "arn:aws:s3:::SOURCE-DATA-BUCKET"
        },
        {
            "Effect": "Allow",
            "Action": [
                "s3:GetObject",
                "s3:PutObject",
                "s3:DeleteObject"
            ],
            "Resource": "arn:aws:s3:::SOURCE-DATA-BUCKET/*"
        }
    ]
}
```

And the trust policy associated with the IAM role defines who is allowed to assume it.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "AWS": "arn:aws:iam::ACCOUNT_RUNNING_MILVUS:root"
      },
      "Action": "sts:AssumeRole",
      "Condition": {
        "StringEquals": {
          "sts:ExternalId": "YOUR_UNIQUE_EXTERNAL_ID"
        }
      }
    }
  ]
}
```

Once you have obtained the IAM Role ARN and the External ID, you can set up the `external_spec` parameter as follows:

```json
{
    "format": "...",
    "extfs": {
        "cloud_provider": "aws",
        "region": "us-west-2",
        "storage_type": "remote",
        "use_ssl": "true",
        "use_iam": "true",
        "role_arn": "arn:aws:iam::306787000000:role/lentitude-bucket-role",
        "external_id": "YOUR_UNIQUE_EXTERNAL_ID",
        "load_frequency": "900"
    }
}
```

<table>
   <tr>
     <th><p>Parameter Name</p></th>
     <th><p>Parameter Description</p></th>
     <th><p>Example Value</p></th>
   </tr>
   <tr>
     <td><p><code>extfs.cloud_provider</code></p></td>
     <td><p>Cloud provider ID</p></td>
     <td><p><code>aws</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.region</code></p></td>
     <td><p>Cloud region ID</p></td>
     <td><p><code>us-west-2</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.use_ssl</code></p></td>
     <td><p>Whether SSL is used to establish connections.</p></td>
     <td><p><code>true</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.use_iam</code></p></td>
     <td><p>Whether to use AWS IAM.</p><p>Set this to <code>"true"</code> for this option.</p></td>
     <td><p><code>true</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.role_arn</code></p></td>
     <td><p>IAM Role ARN obtained from the bucket owner.</p></td>
     <td><p><code>arn:aws:iam::306787000000:role/...</code></p></td>
   </tr>
   <tr>
     <td><p><code>extfs.external_id</code></p></td>
     <td><p>External ID obtained from the bucket owner.</p></td>
     <td><p>--</p></td>
   </tr>
   <tr>
     <td><p><code>extfs.load_frequency</code></p></td>
     <td><p>Requested lifetime (TTL) of the temporary credentials, in seconds.</p></td>
     <td><p><code>900</code></p></td>
   </tr>
</table>

### Use a credential broker

Instead of embedding static credentials in `external_spec`, you can have Milvus fetch time-limited storage credentials from a credential broker service. Set `extfs.credential_endpoint` to the broker's HTTP(S) endpoint URL; the credentials it returns are used to access the external data, and the broker endpoint itself must be allow-listed by the cluster operator. Milvus re-validates the external source and spec on every refresh. After the operator removes the endpoint from `common.security.credentialBrokerAllowedEndpoints` and restarts all Milvus components, refresh jobs that reuse the saved endpoint fail revalidation with an `external source/spec failed revalidation` error.

```json
{
    "format": "...",
    "extfs": {
        "cloud_provider": "aws",
        "region": "us-west-2",
        "use_iam": "true",
        "credential_endpoint": "https://broker.example.com/token?scope=s3"
    }
}
```

The required settings differ by storage provider:

<table>
   <tr>
      <th><p>Provider</p></th>
      <th><p>Required settings alongside <code>credential_endpoint</code></p></th>
      <th><p>Rejected settings</p></th>
   </tr>
   <tr>
      <td><p>S3-compatible (<code>cloud_provider</code> of <code>aws</code>, <code>aliyun</code>, or <code>tencent</code>)</p></td>
      <td><p><code>region</code>, plus <code>role_arn</code> (or <code>use_iam: "true"</code> to have the broker use its own IAM identity instead of assuming the role)</p></td>
      <td><p><code>access_key_id</code>, <code>access_key_value</code>, <code>anonymous</code></p></td>
   </tr>
   <tr>
      <td><p>GCP (<code>cloud_provider</code> of <code>gcp</code>)</p></td>
      <td><p><code>use_iam: "true"</code> to use the broker's own identity, or <code>gcp_target_service_account</code> to impersonate a target service account</p></td>
      <td><p><code>role_arn</code>, <code>access_key_id</code>, <code>access_key_value</code>, <code>external_id</code>, <code>session_name</code>, <code>anonymous</code></p></td>
   </tr>
   <tr>
      <td><p>Azure (<code>cloud_provider</code> of <code>azure</code>, with an <code>azure://</code> source URI)</p></td>
      <td><p><code>access_key_id</code> carrying the storage account name, plus <code>azure_client_id</code>, <code>azure_tenant_id</code>, and <code>region</code>; with <code>use_iam: "true"</code>, only the storage account name is required when the source URI names the Azure Storage authority (<code>azure://&lt;authority&gt;/&lt;container&gt;/&lt;path&gt;</code>). With the <code>azure://&lt;container&gt;/&lt;path&gt;</code> form, <code>region</code> is still required so the authority can be resolved.</p></td>
      <td><p><code>access_key_value</code>, <code>role_arn</code>, <code>gcp_target_service_account</code>, <code>anonymous</code>; broker IAM also rejects <code>external_id</code> and <code>session_name</code></p></td>
   </tr>
</table>

<div class="alert note">

- A credential broker is not a standalone credential mode: alongside `credential_endpoint`, the spec must carry the cloud identity settings for its provider — `role_arn` or `use_iam: "true"` for S3-compatible providers, `use_iam: "true"` or `gcp_target_service_account` for GCP, and the Azure settings above. Those identity settings remain mutually exclusive with one another and with static AK/SK and `anonymous=true`: an `external_spec` can use exactly one of them.
- The optional `load_frequency` setting is the requested lifetime (TTL) of the temporary credentials, in seconds. It must be an integer between 900 and 3600 for S3-compatible and GCP credential brokers and for Azure broker IAM; the Azure non-IAM broker mode does not enforce this range.
- The cluster operator must allow-list the broker endpoint in `common.security.credentialBrokerAllowedEndpoints`. This configuration defaults to an empty list, which means all credential broker requests are denied. For details, refer to [common.security.credentialBrokerAllowedEndpoints](configure_common.md#commonsecuritycredentialBrokerAllowedEndpoints).

</div>

</details>


## Step 2: Add fields

Once the schema is ready, you can add fields as follows:

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#bash">cURL</a>
</div>

```python
schema.add_field(
    field_name="product_id",
    datatype=DataType.INT64,
    # highlight-next
    external_field="id" # field name in the external data file
)
schema.add_field(
    field_name="product_name",
    datatype=DataType.VARCHAR,
    max_length=512,
    # highlight-next
    external_field="name"
)
schema.add_field(
    field_name="embedding",
    datatype=DataType.FLOAT_VECTOR,
    dim=768,
    # highlight-next
    external_field="vector"
)
```

```java
schema.addField(AddFieldReq.builder()
        .fieldName("product_id")
        .dataType(DataType.Int64)
        .externalField("id")
        .build());
schema.addField(AddFieldReq.builder()
        .fieldName("product_name")
        .dataType(DataType.VarChar)
        .maxLength(512)
        .externalField("name")
        .build());
schema.addField(AddFieldReq.builder()
        .fieldName("embedding")
        .dataType(DataType.FloatVector)
        .dimension(768)
        .externalField("vector")
        .build());
```

```go
schema = schema.
    WithField(
        entity.NewField().
            WithName("product_id").
            WithDataType(entity.FieldTypeInt64).
            WithExternalField("id"),
    ).
    WithField(
        entity.NewField().
            WithName("product_name").
            WithDataType(entity.FieldTypeVarChar).
            WithMaxLength(512).
            WithExternalField("name"),
    ).
    WithField(
        entity.NewField().
            WithName("embedding").
            WithDataType(entity.FieldTypeFloatVector).
            WithDim(768).
            WithExternalField("vector"),
    )
```

```rust
let schema = schema
    .add_field(
        FieldSchema::new()
            .name("product_id")
            .data_type(DataType::Int64)
            .external_field("id"),
    )
    .add_field(
        FieldSchema::new()
            .name("product_name")
            .data_type(DataType::VarChar)
            .max_length(512)
            .external_field("name"),
    )
    .add_field(
        FieldSchema::new()
            .name("embedding")
            .data_type(DataType::FloatVector)
            .dimension(768)
            .external_field("vector"),
    );
```

```cpp
schema.AddField(milvus::FieldSchema("product_id", milvus::DataType::INT64, "").WithExternalField("id"));
schema.AddField(milvus::FieldSchema("product_name", milvus::DataType::VARCHAR, "").WithMaxLength(512).WithExternalField("name"));
schema.AddField(milvus::FieldSchema("embedding", milvus::DataType::FLOAT_VECTOR, "").WithDimension(768).WithExternalField("vector"));
```

```javascript
const schema = [
    { name: 'product_id', data_type: 'Int64', external_field: 'id' },
    { name: 'product_name', data_type: 'VarChar', max_length: 512, external_field: 'name' },
    { name: 'embedding', data_type: 'FloatVector', dim: 768, external_field: 'vector' },
];
```

```bash
export schema="{
    \"externalSource\": \"volume://my_volume/path/to/a/folder\",
    \"externalSpec\": \"{\\\"format\\\": \\\"parquet\\\"}\",
    \"fields\": $fields
}"
```

<div class="alert note">

- In addition to top-level fields, an external collection can include StructArray fields whose elements are read from a Struct or list-of-Structs column in the external data source. For details, see [Use a StructArray field in an external collection](create-structarray-field.md#Use-a-StructArray-field-in-an-external-collection--Milvus-307).
- The dynamic field is available only in external collections that use the `milvus-table` format, where the hidden `$meta` column is supplied by the source snapshot. Enabling the dynamic field in an external collection with any other format fails. For details, see [Enable Dynamic Field](enable-dynamic-field.md).

</div>

### Map precomputed sparse vectors

An external collection can expose a sparse vector field whose values are precomputed in the source data. Declare the field as `SPARSE_FLOAT_VECTOR` and map it to the source column with `external_field` as you would for any other field:

```python
schema.add_field(
    field_name="sparse_vec",
    datatype=DataType.SPARSE_FLOAT_VECTOR,
    external_field="sparse_vec" # column name in the external data file
)
```

The source column can store sparse vectors in any of the following representations, provided the source file format supports it:

| Representation | Description |
| --- | --- |
| Arrow `map<index, weight>` | An Arrow Map column with integer indices and floating-point weights. |
| Arrow `struct<indices: list<I>, values: list<V>>` | A Struct column with parallel index and weight lists. The child lists may be `list` or `large_list`. |
| Binary | Raw bytes encoding consecutive `(uint32, float32)` index-weight pairs. A separate `dim` is not required. |

Indices (`I`) may be typed `int32`, `uint32`, `int64`, or `uint64`, and weights (`V`) may be typed `float32` or `float64`.

When the external data is read, rows are normalized to ascending indices without modifying the source files. The following source rows are rejected:

- Rows containing duplicate indices.
- Rows with an index outside the range `[0, UINT32_MAX)`.
- Rows with a negative or non-finite weight, or a weight that does not fit a float32.
- Binary rows that do not contain complete `(uint32, float32)` pairs.

Null handling is permissive on whole rows but strict within them: nullable fields accept null rows, empty rows remain empty sparse vectors, and a non-null Struct whose two child lists are both null also represents an empty vector. However, a Struct with only one null child list, or null indices or weights inside a list, is rejected.

<div class="alert note">

- Adding a sparse vector field to an already-created external collection follows the same schema-evolution rules as other fields: map it with `external_field` and refresh the collection. For the evolution limits, refer to [Alter External Collection Schema](alter-external-collection-schema.md).

</div>

## Step 3: Create a collection

After adding all the fields to the schema, you can create the external collection.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#bash">cURL</a>
</div>

```python
from pymilvus import MilvusClient, DataType
import time

# connect the database
client = MilvusClient(
    uri="http://localhost:19530",
    token="root:Milvus"
)

client.use_database(
    db_name="my_database"
)
# create the collection
client.create_collection(
    collection_name="test_collection",
    schema=schema
)
```

```java
import com.google.gson.JsonObject;
import io.milvus.v2.service.collection.request.CreateCollectionReq;
import io.milvus.v2.common.DataType;
import io.milvus.v2.service.collection.request.AddFieldReq;
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.common.IndexParam;
import io.milvus.v2.service.index.request.CreateIndexReq;
import java.util.*;
import io.milvus.v2.service.utility.request.GetRefreshExternalCollectionProgressReq;
import io.milvus.v2.service.utility.request.RefreshExternalCollectionReq;
import io.milvus.v2.service.utility.response.GetRefreshExternalCollectionProgressResp;
import io.milvus.v2.service.utility.response.RefreshExternalCollectionJobInfo;
import io.milvus.v2.service.utility.response.RefreshExternalCollectionResp;
import java.util.concurrent.TimeUnit;

ConnectConfig connectConfig = ConnectConfig.builder()
        .uri("http://localhost:19530")
        .token("root:Milvus")
        .build();
MilvusClientV2 client = new MilvusClientV2(connectConfig);
client.useDatabase("my_database");
CreateCollectionReq createReq = CreateCollectionReq.builder()
        .collectionName("test_collection")
        .collectionSchema(schema)
        .build();
client.createCollection(createReq);
```

```go
import (
    "github.com/milvus-io/milvus/client/v3/entity"

    "github.com/milvus-io/milvus/client/v3/milvusclient"
    "context"
    "fmt"
    "github.com/milvus-io/milvus/client/v3/index"
    "time"
)

ctx, cancel := context.WithCancel(context.Background())
defer cancel()
milvusAddr := "http://localhost:19530"
token := "root:Milvus"
client, err := milvusclient.New(ctx, &milvusclient.ClientConfig{
    Address: milvusAddr,
    APIKey: token,
})
if err != nil {
    fmt.Println(err.Error())
    // handle error
}
err = client.UseDatabase(ctx, milvusclient.NewUseDatabaseOption("my_database"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption("test_collection", schema))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}
```

```rust
use milvus::v2::prelude::*;
use serde_json::json;

let client = ClientV2::new(
    &ConnectConfig::new()
        .uri("http://localhost:19530")
        .token("root:Milvus"),
)
.await?;

client.use_database("my_database").await?;

client
    .create_collection(
        CreateCollectionRequest::builder()
            .collection_name("test_collection")
            .schema(schema)
            .build()?,
    )
    .await?;
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>
#include <thread>
#include <chrono>

auto client = milvus::MilvusClientV2::Create();
auto status = client->Connect(milvus::ConnectParam("http://localhost:19530", "root:Milvus"));
status = client->UseDatabase("my_database");
status = client->CreateCollection(milvus::CreateCollectionRequest()
    .WithCollectionName("test_collection")
    .WithCollectionSchema(std::make_shared<milvus::CollectionSchema>(schema)));
```

```javascript
import { MilvusClient } from "@zilliz/milvus2-sdk-node";

const client = new MilvusClient({
    address: "http://localhost:19530",
    token: "root:Milvus",
});

await client.useDatabase({ db_name: "my_database" });

await client.createCollection({
    collection_name: "test_collection",
    schema,
    external_source,
    external_spec,
});
```

```bash
export PROJECT_ENDPOINT='http://localhost:19530'
export TOKEN='root:Milvus'

curl --request POST \
--url "${PROJECT_ENDPOINT}/v2/vectordb/collections/create" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d "{
    \"dbName\": \"my_database\",
    \"collectionName\": \"test_collection\",
    \"schema\": $schema
}"
```

## Step 4: Create indexes

You can create indexes for external collection fields as you do in managed collections.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#bash">cURL</a>
</div>

```python
index_params = client.prepare_index_params()
# Add indexes
index_params.add_index(
    field_name="embedding",
    index_type="AUTOINDEX",
    metric_type="COSINE"
)
index_params.add_index(
    field_name="product_name",
    index_type="AUTOINDEX"
)
client.create_index(
    db_name="my_database",
    collection_name="test_collection",
    index_params=index_params
)
```

```java
IndexParam indexParamForIdField = IndexParam.builder()
        .fieldName("product_name")
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .build();
IndexParam indexParamForVectorField = IndexParam.builder()
        .fieldName("embedding")
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.COSINE)
        .build();
List<IndexParam> indexParams = new ArrayList<>();
indexParams.add(indexParamForIdField);
indexParams.add(indexParamForVectorField);
CreateIndexReq createIndexReq = CreateIndexReq.builder()
        .databaseName("my_database")
        .collectionName("test_collection")
        .indexParams(indexParams)
        .build();
client.createIndex(createIndexReq);
```

```go
collectionName := "test_collection"

indexTask, err := client.CreateIndex(ctx,
    milvusclient.NewCreateIndexOption(collectionName, "embedding", index.NewAutoIndex(entity.COSINE)))
if err != nil {
    fmt.Println(err.Error())
    // handle err
}
err = indexTask.Await(ctx)
if err != nil {
    fmt.Println(err.Error())
    // handle err
}

_, err = client.CreateIndex(ctx,
    milvusclient.NewCreateIndexOption(collectionName, "product_name", index.NewAutoIndex(entity.L2)))
if err != nil {
    fmt.Println(err.Error())
    // handle err
}
```

```rust
client
    .create_index(
        CreateIndexRequest::builder()
            .collection_name("test_collection")
            .index_param(
                IndexParam::new()
                    .field_name("embedding")
                    .index_type(IndexType::AutoIndex)
                    .metric_type(MetricType::Cosine),
            )
            .index_param(
                IndexParam::new()
                    .field_name("product_name")
                    .index_type(IndexType::AutoIndex),
            )
            .build()?,
    )
    .await?;
```

```cpp
milvus::CreateIndexRequest indexRequest;
indexRequest.WithDatabaseName("my_database");
indexRequest.WithCollectionName("test_collection");
indexRequest.AddIndex(milvus::IndexDesc("embedding", "", milvus::IndexType::AUTOINDEX, milvus::MetricType::COSINE));
indexRequest.AddIndex(milvus::IndexDesc("product_name", "", milvus::IndexType::AUTOINDEX));
status = client->CreateIndex(indexRequest);
```

```javascript
client.createIndex({
    db_name: "my_database",
    collection_name: "test_collection",
    field_name: "product_name",
    index_type: "AUTOINDEX"
})
client.createIndex({
    db_name: "my_database",
    collection_name: "test_collection",
    field_name: "embedding",
    index_type: "AUTOINDEX",
    metric_type: "COSINE"
})
```

```bash
export indexParams='[
        {
            "fieldName": "embedding",
            "metricType": "COSINE",
            "indexName": "embedding",
            "indexType": "AUTOINDEX"
        },
        {
            "fieldName": "product_name",
            "indexName": "product_name",
            "indexType": "AUTOINDEX"
        }
    ]'

curl --request POST \
--url "${PROJECT_ENDPOINT}/v2/vectordb/indexes/create" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d "{
    \"dbName\": \"my_database\",
    \"collectionName\": \"test_collection\",
    \"indexParams\": $indexParams
}"
```

## Step 5: Refresh data

Once the collection is ready, refresh it to create the metadata and indexes for your data.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#bash">cURL</a>
</div>

```python
job_id = client.refresh_external_collection(
    db_name="my_database",
    collection_name="test_collection"
)
while True:
    progress = client.get_refresh_external_collection_progress(job_id=job_id)
    print(f"  {progress.state}: {progress.progress}%")
    if progress.state == "RefreshCompleted":
        elapsed = progress.end_time - progress.start_time
        print(f"  Completed in {elapsed}ms")
        break
    elif progress.state == "RefreshFailed":
        print(f"  Failed: {progress.reason}")
        break
    time.sleep(2)
```

```java
RefreshExternalCollectionResp refreshResp = client.refreshExternalCollection(
        RefreshExternalCollectionReq.builder()
                .databaseName("my_database")
                .collectionName("test_collection")
                .build());

long jobId = refreshResp.getJobId();

while (true) {
    GetRefreshExternalCollectionProgressResp resp = client.getRefreshExternalCollectionProgress(
            GetRefreshExternalCollectionProgressReq.builder()
                    .jobId(jobId)
                    .build());
    RefreshExternalCollectionJobInfo jobInfo = resp.getJobInfo();
    if ("RefreshCompleted".equals(jobInfo.getState())) {
        long elapsed = jobInfo.getEndTime() - jobInfo.getStartTime();
        System.out.printf("  Refresh completed in %dms%n", elapsed);
        break;
    } else if ("RefreshFailed".equals(jobInfo.getState())) {
        System.out.printf("  Refresh failed: %s%n", jobInfo.getReason());
    }
    TimeUnit.SECONDS.sleep(2);
}
```

```go
refreshResult, err := client.RefreshExternalCollection(ctx,
    milvusclient.NewRefreshExternalCollectionOption("test_collection"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}
jobID := refreshResult.JobID
for {
    progress, err := client.GetRefreshExternalCollectionProgress(ctx,
        milvusclient.NewGetRefreshExternalCollectionProgressOption(jobID))
    if err != nil {
        fmt.Println(err.Error())
        // handle error
    }
    fmt.Printf("State: %s\n", progress.State)
    if progress.State == entity.RefreshStateCompleted {
        fmt.Println("Refresh completed!")
        break
    }
    if progress.State == entity.RefreshStateFailed {
        fmt.Printf("Refresh failed: %s\n", progress.Reason)
        break
    }
    time.Sleep(2 * time.Second)
}
```

```rust
let refresh = client
    .refresh_external_collection(
        RefreshExternalCollectionRequest::builder()
            .database_name("my_database")
            .collection_name("test_collection")
            .build()?,
    )
    .await?;
loop {
    let progress = client
        .get_refresh_external_collection_progress(
            GetRefreshExternalCollectionProgressRequest::builder()
                .job_id(refresh.job_id())
                .build()?,
        )
        .await?;
    let job_info = progress.job_info();
    println!("  {}: {}%", job_info.get_state().as_str(), job_info.get_progress());
    match job_info.get_state() {
        RefreshExternalCollectionStateCode::Completed => {
            println!("  Completed in {}ms", job_info.get_end_time() - job_info.get_start_time());
            break;
        }
        RefreshExternalCollectionStateCode::Failed => {
            println!("  Failed: {}", job_info.get_reason());
            break;
        }
        _ => tokio::time::sleep(std::time::Duration::from_secs(2)).await,
    }
}
```

```cpp
milvus::RefreshExternalCollectionRequest refreshRequest;
refreshRequest.WithDatabaseName("my_database");
refreshRequest.WithCollectionName("test_collection");
milvus::RefreshExternalCollectionResponse refreshResponse;
status = client->RefreshExternalCollection(refreshRequest, refreshResponse);
while (true) {
    milvus::GetRefreshExternalCollectionProgressRequest progressRequest;
    progressRequest.WithJobID(refreshResponse.JobID());
    milvus::GetRefreshExternalCollectionProgressResponse progressResponse;
    status = client->GetRefreshExternalCollectionProgress(progressRequest, progressResponse);
    const auto& jobInfo = progressResponse.JobInfo();
    std::cout << "  progress: " << jobInfo.Progress() << "%" << std::endl;
    if (jobInfo.State() == milvus::RefreshExternalCollectionStateCode::COMPLETED) {
        std::cout << "  Completed in " << (jobInfo.EndTime() - jobInfo.StartTime()) << "ms" << std::endl;
        break;
    } else if (jobInfo.State() == milvus::RefreshExternalCollectionStateCode::FAILED) {
        std::cout << "  Failed: " << jobInfo.Reason() << std::endl;
        break;
    }
    std::this_thread::sleep_for(std::chrono::seconds(2));
}
```

```javascript
const job = await client.refreshExternalCollection({
    db_name: "my_database",
    collection_name: "test_collection",
});
while (true) {
    const progress = await client.getRefreshExternalCollectionProgress({ job_id: job.job_id });
    console.log(`${progress.job_info.state}: ${progress.job_info.progress}%`);
    if (progress.job_info.state === "RefreshCompleted" || progress.job_info.state === "RefreshFailed") break;
    await new Promise((resolve) => setTimeout(resolve, 2000));
}
```

```bash
curl --request POST \
--url "${PROJECT_ENDPOINT}/v2/vectordb/jobs/external_collection/refresh" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d "{
    \"dbName\": \"my_database\",
    \"collectionName\": \"test_collection\",
    \"externalSource\": \"volume://my_volume/path/to/a/folder\",
    \"externalSpec\": \"{\\\"format\\\": \\\"parquet\\\"}\"
}"
```

The refresh operation is asynchronous, so you need to set up an iteration to monitor its progress.

<div class="alert note">

- The refresh operation scans the metadata of the data files and generates the manifest files accordingly. It usually takes 150-250 ms.

- The manifest files record the mapping between the metadata in Milvus and the rows in external files.

- If there is an update to your source data, you need to manually call refresh again to keep Milvus up to date.

- A refresh that requires removing all active metadata without any insertions results in a denial.

</div>


## Next steps

Once you have refreshed the external collection, you can load and release the collection and perform similarity searches and queries in the external collection as you would in any managed collection, except that collections in a database for on-demand computing must be attached to an on-demand cluster for searches and queries.

Before conducting DQL operations, such as search, query, get, and hybrid search, you need to create a session to attach the compute resources of an on-demand cluster.

If the external data source later contains another field that you want to expose in Milvus, add a field to the external collection schema and refresh the external collection again. For details, refer to [Alter External Collection Schema](alter-external-collection-schema.md).

