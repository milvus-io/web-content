# StructFieldSchema

A **StructFieldSchema** instance represents the schema of the Struct elements in an Array of Structs field. A schema sketches the structure of its Struct elements.

```java
io.milvus.v2.service.collection.request.CreateCollectionReq.StructFieldSchema
```

<div class="alert note">

This class cannot be explicitly instantiated. You need to describe a collection with an Array of Structs field to view its instances.

</div>

## Constructor

Constructs the schema of a struct field by defining its name, fields, and other parameters.

```java
CreateCollectionReq.StructFieldSchema.builder()
    .name(String name)
    .description(String description)
    .fields(List<CreateCollectionReq.FieldSchema> fields)
    .maxCapacity(Integer maxCapacity)
    .nullable(Boolean nullable)
    .typeParams(Map<String, String> typeParams)
    .externalField(String externalField)
    .build();
```

**BUILDER METHODS:**

- `name(String name)` -

    The name of the struct field.

- `description(String description)` -

    The description of the struct field.

- `fields(List<CreateCollectionReq.FieldSchema> fields)` -

    The scalar or vector fields contained in each struct element. See [FieldSchema](../FieldSchema.md).

- `maxCapacity(Integer maxCapacity)` -

    The maximum number of struct elements allowed in each row.

- `nullable(Boolean nullable)` -

    Whether the struct field can be null.

- `typeParams(Map<String, String> typeParams)` -

    Additional type parameters passed to the server for the struct field.

- `typeParam(String key, String value)` -

    Adds a single type parameter to the struct field.

- `externalField(String externalField)` -

    The external source field that maps to this struct-array field when the collection is backed by an external source. Only applies when the collection declares an external source.

## Example

The following example illustrates how to create an Array of Structs field and add fields to its Struct elements.

```java
import io.milvus.v2.common.DataType;
import io.milvus.v2.service.collection.request.AddFieldReq;
import io.milvus.v2.service.collection.request.CreateCollectionReq;

// Define a Collection Schema that contains an Array of Struct field
String STRUCT_FIELD = "struct_field";
String FRAME_FIELD = "frame_field";
String CLIP_VECTOR_FIELD = "clip_vector_field";
String DESC_FIELD = "desc_field";
String DESC_VECTOR_FIELD = "desc_vector_field";
int VECTOR_DIM = 4;

CreateCollectionReq.CollectionSchema collectionSchema = CreateCollectionReq.CollectionSchema.builder()
        .build();

collectionSchema.addField(AddFieldReq.builder()
        .fieldName(STRUCT_FIELD)
        .description("clips of a film")
        .dataType(DataType.Array)
        .elementType(DataType.Struct)
        .maxCapacity(100)
        .addStructField(AddFieldReq.builder()
                .fieldName(FRAME_FIELD)
                .description("from which frame this clip begin")
                .dataType(DataType.Int32)
                .build())
        .addStructField(AddFieldReq.builder()
                .fieldName(CLIP_VECTOR_FIELD)
                .description("embedding of a clip")
                .dataType(DataType.FloatVector)
                .dimension(VECTOR_DIM)
                .build())
        .addStructField(AddFieldReq.builder()
                .fieldName(DESC_FIELD)
                .description("description of a clip")
                .dataType(DataType.VarChar)
                .maxLength(1024)
                .build())
        .addStructField(AddFieldReq.builder()
                .fieldName(DESC_VECTOR_FIELD)
                .description("embedding of description")
                .dataType(DataType.FloatVector)
                .dimension(VECTOR_DIM)
                .build())
        .build());
```

## Methods

The following are the methods of the `StructFieldSchema` class:
