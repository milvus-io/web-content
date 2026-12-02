# setExternalField()

This operation sets the external field name that this struct-array field maps to.

```java
public void setExternalField(String externalField)
```

## Request Syntax

```java
setExternalField(String externalField)
```

**PARAMETERS:**

- **externalField** (*String*) -

    The external source field name this struct-array field maps to. On an external collection, this maps the struct-array field to a source struct column of the collection's external source, and the server matches the struct child names within that mapped column. It only applies when the collection declares an external source.

**RETURNS:**

*void*

## Example

```java
import io.milvus.v2.service.collection.request.CreateCollectionReq;

CreateCollectionReq.StructFieldSchema structFieldSchema = CreateCollectionReq.StructFieldSchema.builder()
    .name("metadata")
    .build();

structFieldSchema.setExternalField("source_struct_column");
```
