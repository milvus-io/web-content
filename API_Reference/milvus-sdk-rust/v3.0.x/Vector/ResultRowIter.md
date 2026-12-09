# ResultRowIter

A borrowing iterator over the rows of a search, hybrid-search, query, or get result. It is returned by `rows()` on the corresponding response and yields `ResultRow` values, reading field values directly from the column-oriented result data.

```rust
pub struct ResultRowIter<'a>
```

The iterator implements `Iterator` with `Item = ResultRow<'a>`, and also implements `ExactSizeIterator` and `FusedIterator`.

**METHODS:**

- `next()`

    Returns the next `ResultRow` in the result, or `None` when the rows are exhausted.

- `size_hint()`

    Returns the number of rows remaining in the iterator.

### ResultRow

Each element yielded by the iterator is a borrowed, type-preserving view of one row. It exposes the following accessors:

- `index()` (*usize*)

    The row's zero-based position within its query result.

- `element_offset()` (*Option<i64>*)

    The matched element's offset within its parent struct-array, `ArrayOfVector`, or array field, when present.

- `to_entity_row()` (*Result<EntityRow>*)

    Materializes the row as an owned JSON object. See [EntityRow](EntityRow.md).

- `get(name)` (*Result<ResultValue<'a>>*)

    A borrowed, type-preserving value for the named field, useful when the field type is not known at compile time.

- `is_null(name)` (*Result<bool>*)

    Whether the named field is null in this row.

- `get_bool(name)` / `get_i8(name)` / `get_i16(name)` / `get_i32(name)` / `get_i64(name)` / `get_f32(name)` / `get_f64(name)` / `get_str(name)`

    Typed scalar getters for the named field.

- `get_array_bool(name)` / `get_array_i8(name)` / `get_array_i16(name)` / `get_array_i32(name)` / `get_array_i64(name)` / `get_array_f32(name)` / `get_array_f64(name)` / `get_array_varchar(name)`

    Typed array getters for the named field.

- `get_struct(name)`

    Returns a struct (nested) field.

- `get_float_vector(name)` / `get_binary_vector(name)` / `get_float16_vector(name)` / `get_bfloat16_vector(name)` / `get_sparse_float_vector(name)` / `get_int8_vector(name)`

    Typed vector getters for the named field.

- `get_geometry(name)`

    Returns a geometry field.

- `get_timestamptz(name)`

    Returns a timestamptz field.

- `get_json(name)`

    Returns a JSON field.

## Example

```rust
let resp = client.search(request).await?;
for row in resp.rows()? {
    println!("hit #{}", row.index());
}
```
