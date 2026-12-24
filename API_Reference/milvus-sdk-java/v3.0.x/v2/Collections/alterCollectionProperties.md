# alterCollectionProperties()

This operation modifies the properties of a specified collection.

```java
public Void alterCollectionProperties(AlterCollectionPropertiesReq request)
```

## Request Syntax

```java
alterCollectionProperties(AlterCollectionPropertiesReq.builder()
    .databaseName(String databaseName)
    .collectionName(String collectionName)
    .properties(Map<String, String> properties)
    .build()
)
```

**BUILDER METHODS:**

- `databaseName(String databaseName)`

    The name of the database that holds the target collection.

- `collectionName(String collectionName)`

    The name of the target collection.

- `properties(Map<String, String> properties)`

    The properties to modify and their expected values. Note that the property values should be strings. Available collection properties are as follows:

    - **collection.ttl.seconds**

        The time-to-live (TTL) of a collection in seconds.

    - **mmap.enabled**

        Whether to enable mmap for the raw data and indexes of all fields in the collection.

    - **collection.replica.number**

        The number of replicas of the collection. Milvus uses this value as the default replica count when you load the collection, and altering it on a loaded collection resizes the replicas in place, without releasing and reloading the collection. The SDK also provides this key as the constant `Constant.COLLECTION_REPLICA_NUMBER`.

    - **collection.resource_groups**

        The resource groups that host the replicas of the collection, formatted as a comma-separated string without spaces (for example, **rg1,rg2**). Milvus loads the replicas into these resource groups, and altering this property on a loaded collection redistributes the replicas across the specified resource groups in place. For details, refer to [Manage Resource Groups](https://milvus.io/docs/resource_group.md). The SDK also provides this key as the constant `Constant.COLLECTION_RESOURCE_GROUPS`.

- `property(String key, String value)`

    Adds a single property to the collection.

**RETURNS:**

*void*

**EXCEPTIONS:**

- **[MilvusClientException](../Client/MilvusClientException.md)**

    This exception will be raised when any error occurs during this operation.

## Example

```java
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.common.DataType;
import io.milvus.v2.common.IndexParam;
import io.milvus.v2.service.collection.request.AddFieldReq;
import io.milvus.v2.service.collection.request.AlterCollectionPropertiesReq;
import io.milvus.v2.service.collection.request.CreateCollectionReq;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

// 1. Set up a client
ConnectConfig connectConfig = ConnectConfig.builder()
        .uri("http://localhost:19530")
        .token("root:Milvus")
        .build();

MilvusClientV2 client = new MilvusClientV2(connectConfig);

// 2. Create a collection with an "id" field and a "vector" field
CreateCollectionReq.CollectionSchema collectionSchema = MilvusClientV2.CreateSchema();
collectionSchema.addField(AddFieldReq.builder().fieldName("id").dataType(DataType.Int64).isPrimaryKey(Boolean.TRUE).autoID(Boolean.FALSE).build());
collectionSchema.addField(AddFieldReq.builder().fieldName("vector").dataType(DataType.FloatVector).dimension(2).build());
IndexParam indexParam = IndexParam.builder()
        .fieldName("vector")
        .metricType(IndexParam.MetricType.COSINE)
        .build();
client.createCollection(CreateCollectionReq.builder()
        .collectionName("test")
        .collectionSchema(collectionSchema)
        .indexParams(Collections.singletonList(indexParam))
        .build());

// 3. Alter the `collection.ttl.seconds` property
Map<String, String> properties = new HashMap<>();
properties.put("collection.ttl.seconds", "86400");

AlterCollectionPropertiesReq alterCollectionFieldReq = AlterCollectionPropertiesReq.builder()
        .collectionName("test")
        .properties(properties)
        .build();
client.alterCollectionProperties(alterCollectionFieldReq);

// 4. Scale a loaded collection to two replicas across rg1 and rg2
// without releasing and reloading it
Map<String, String> loadProperties = new HashMap<>();
loadProperties.put("collection.replica.number", "2");
loadProperties.put("collection.resource_groups", "rg1,rg2");

client.alterCollectionProperties(AlterCollectionPropertiesReq.builder()
        .collectionName("test")
        .properties(loadProperties)
        .build());
```
