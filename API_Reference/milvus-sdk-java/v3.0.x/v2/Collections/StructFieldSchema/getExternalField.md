# getExternalField()

This operation returns the external field name that this struct-array field maps to.

```java
public String getExternalField()
```

## Request Syntax

```java
getExternalField()
```

**RETURN TYPE:**

*String*

**RETURNS:**

The external source field name that this struct-array field maps to, or an empty string when no external mapping is set.

## Example

```java
import io.milvus.v2.service.collection.request.CreateCollectionReq;

// Build a StructFieldSchema instance that represents an Array of Struct field
CreateCollectionReq.StructFieldSchema structFieldSchema = CreateCollectionReq.StructFieldSchema.builder()
    .name("struct_field")
    .externalField("source_struct_column")
    .build();

String externalField = structFieldSchema.getExternalField();
```
