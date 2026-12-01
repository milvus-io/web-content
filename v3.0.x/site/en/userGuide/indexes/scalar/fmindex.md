---
id: fmindex.md
title: "FMINDEX"
summary: "Use FMINDEX for exact anchored LIKE matching and accelerated regex filtering on VARCHAR fields."
---

# FMINDEX

`FMINDEX` is an exact byte-level substring index for `VARCHAR` fields, available in Milvus 3.0.7 or later. It answers anchored `LIKE` queries (prefix, suffix, and infix) directly from the index without candidate rechecking, and generates candidate rows to accelerate general `LIKE` and eligible RE2 regex filters.

Use `FMINDEX` for substring and regex filters on `VARCHAR` fields, such as `title LIKE "vector%"`, `title LIKE "%database"`, `title LIKE "%vector database%"`, or `message =~ "error.*timeout"`. For syntax, see [Pattern Matching](pattern-matching.md).

## Overview

### Supported data types

Only [VARCHAR fields](string.md). `FMINDEX` does not support `JSON` fields or JSON paths, `ARRAY` fields, `TEXT` fields, or StructArray subfields.

Creating an `FMINDEX` index requires Milvus 3.0.7 or later (scalar index engine version 5). During a rolling upgrade from an earlier release, `FMINDEX` creation is rejected until all QueryNodes support scalar index engine version 5.

<a id="Queries-accelerated-by-FMINDEX"></a>

<a id="Supported-filters"></a>

### Filter acceleration

The query must target the indexed `VARCHAR` field. The examples illustrate each pattern; acceleration depends on the conditions in the last column:

| Pattern | Example expression | Acceleration conditions and behavior |
| --- | --- | --- |
| Prefix literal | `text LIKE "vector%"` | Returns exact matches directly from the index with no candidate recheck, subject to the cost guard. |
| Suffix literal | `text LIKE "%database"` | Returns exact matches directly from the index with no candidate recheck, subject to the cost guard. |
| Substring / infix literal | `text LIKE "%vector database%"` | Returns exact matches directly from the index with no candidate recheck, subject to the cost guard. |
| General LIKE | `text LIKE "req-%error%"` or `text LIKE "req-_-error-_"` | Generates candidate rows from selective literal fragments on sealed segments, then verifies original values. |
| Regex | `text =~ "error.*timeout"` | Extracts mandatory case-sensitive literal atoms (2–64 bytes) from the RE2 pattern, generates candidate rows on sealed segments, and verifies every candidate with RE2. |

`FMINDEX` is a pattern index and does not accelerate equality (`==`, `!=`), membership (`in`, `not in`), or range (`<`, `<=`, `>`, `>=`) filters. Those expressions fall back to scanning or another index. These rules apply after [query-planning simplifications](pattern-matching.md#Accelerate-pattern-matching-with-indexes).

<div class="alert note">

> These are index capabilities, not limits on valid filter expressions. See [Scalar Index](scalar_index.md#Filter-execution) for shared lookup constraints. For `AND`, `OR`, `NOT`, and NULL tests (`IS NULL`, `IS NOT NULL`), see [Basic Operators](basic-operators.md).

</div>


### Usage notes

- **Cost-based fallback:** Before enumerating matches, Milvus counts occurrences in the index and checks the cost guard (`queryNode.fmindexCostRatio`, default `0.001`). For high-hit patterns where enumerating occurrences would cost more than scanning raw bytes, Milvus automatically falls back to scanning while returning the same exact results.
- **Regex eligibility:** Regex candidate acceleration requires mandatory case-sensitive literal atoms of 2 to 64 bytes. Patterns without usable literals — such as `[a-z]+`, case-insensitive `(?i)`, patterns that match empty strings, or `OR` alternations where any branch lacks a 2-byte literal — fall back to scanning. Candidate verification uses the full RE2 pattern, preserving exact RE2 semantics.
- **Byte-level matching:** `FMINDEX` operates on raw UTF-8 bytes and preserves case.
- **Memory mapping:** `FMINDEX` supports [mmap](mmap.md) to reduce resident heap usage when loading large indexes.
- **Immutability:** `fm_sa_sample_rate` and `fm_block_bytes` cannot be changed in place; rebuild the index to adjust them.
- **Choosing between FMINDEX and NGRAM:** Use `FMINDEX` for `VARCHAR` substring and regex workloads where exact anchored `LIKE` without rechecking or variable-length literal extraction matters; use [NGRAM](ngram.md) when you need to index JSON string paths.
- **SDK support:** Supported in Python (`pymilvus`), Java (v3.0.13 or later), Go (`client/v3.0.1` or later), C++ (v3.0.5 or later), Node.js (v3.0.11 or later), and the RESTful API.

<a id="How-it-works"></a>

### How FMINDEX works

<details>
<summary><strong>View the build and query process</strong></summary>

`FMINDEX` is a compressed full-text index built from the Burrows-Wheeler Transform (BWT) of concatenated field values, paired with a sampled suffix array and a rank directory. This layout supports *backward search*: given a byte pattern, Milvus walks the pattern from its last byte to its first to count occurrences in `O(|pattern|)` time before deciding whether to enumerate matches.

At query time, Milvus uses the index as follows:

1. **Anchored `LIKE` (prefix, suffix, infix):** Counts occurrences first. If the pattern passes the cost guard, Milvus locates the matching entity IDs directly from the index with no candidate recheck.
2. **General `LIKE` and RE2 regex (`=~`):** Extracts mandatory literal atoms from the pattern, estimates locate cost per segment, enumerates candidate entity IDs from the index when selective, and verifies each candidate against the original `VARCHAR` value.

</details>

## Create an FMINDEX index

Create an `FMINDEX` index on a `VARCHAR` field. Both build parameters are optional; omit them to use the server defaults:

| Parameter | Description | Allowed values | Default |
| --- | --- | --- | --- |
| `fm_sa_sample_rate` | Suffix-array sampling rate. Lower values improve locate latency at the cost of a larger index; higher values reduce index size. Does not affect count-only checks. | Integer from 4 through 256 | `8` |
| `fm_block_bytes` | Rank-directory block granularity in bytes. Larger blocks shrink the resident directory. | Power of two from 8 through 128 (`8`, `16`, `32`, `64`, or `128`) | `64` |

The example below creates an `FMINDEX` index on a `VARCHAR` field:

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#bash">cURL</a>
</div>

```python
from pymilvus import MilvusClient

client = MilvusClient(uri="http://localhost:19530")

# Assume you have defined a VARCHAR field named "text" in your collection schema

# Prepare index parameters
index_params = client.prepare_index_params()

# Add FMINDEX index on the "text" field
# highlight-start
index_params.add_index(
    field_name="text",           # Target VARCHAR field
    index_type="FMINDEX",        # Index type is FMINDEX
    index_name="fmindex_index",  # Custom name for the index
    fm_sa_sample_rate=8,         # Optional: suffix-array sampling rate (4-256, default 8)
    fm_block_bytes=64            # Optional: block granularity in bytes (8/16/32/64/128, default 64)
)
# highlight-end

# Create the index on the collection
client.create_index(
    collection_name="log_catalog",
    index_params=index_params
)
```

```java
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.common.IndexParam;
import io.milvus.v2.service.index.request.CreateIndexReq;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

MilvusClientV2 client = new MilvusClientV2(ConnectConfig.builder()
        .uri("http://localhost:19530")
        .build());

Map<String, Object> params = new HashMap<>();
params.put("fm_sa_sample_rate", "8");
params.put("fm_block_bytes", "64");

client.createIndex(CreateIndexReq.builder()
        .collectionName("log_catalog")
        .indexParams(Arrays.asList(
                IndexParam.builder().fieldName("text").indexType(IndexParam.IndexType.FMINDEX)
                        .indexName("fmindex_index")
                        .extraParams(params)
                        .build()))
        .build());
```

```go
import (
    "context"
    "log"

    "github.com/milvus-io/milvus/client/v3/index"
    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

ctx := context.Background()

cli, err := milvusclient.New(ctx, &milvusclient.ClientConfig{
    Address: "http://localhost:19530",
})

if err != nil {
    log.Fatal("failed to connect to milvus server: ", err.Error())
}

idx := index.NewFMIndex().WithSaSampleRate(8).WithBlockBytes(64)

_, err = cli.CreateIndex(ctx, milvusclient.NewCreateIndexOption("log_catalog", "text", idx).WithIndexName("fmindex_index"))

if err != nil {
    log.Fatal("failed to create index: ", err.Error())
}
```

```cpp
#include <iostream>
#include "milvus/MilvusClientV2.h"

auto client = milvus::MilvusClientV2::Create();

auto status = client->Connect(milvus::ConnectParam("http://localhost:19530"));

if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

milvus::IndexDesc fmindex_index("text", "fmindex_index", milvus::IndexType::FMINDEX);
fmindex_index.AddExtraParam("fm_sa_sample_rate", "8");
fmindex_index.AddExtraParam("fm_block_bytes", "64");

status = client->CreateIndex(milvus::CreateIndexRequest().WithCollectionName("log_catalog")
        .AddIndex(fmindex_index));

if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
import { MilvusClient } from "@zilliz/milvus2-sdk-node";

const client = new MilvusClient({ address: "http://localhost:19530" });

await client.createIndex({
    collection_name: "log_catalog",
    field_name: "text",
    index_type: "FMINDEX",
    index_name: "fmindex_index",
    params: { fm_sa_sample_rate: 8, fm_block_bytes: 64 },
});
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/indexes/create" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "log_catalog",
    "indexParams": [
        {
            "fieldName": "text",
            "indexName": "fmindex_index",
            "indexType": "FMINDEX",
            "params": {
                "fm_sa_sample_rate": 8,
                "fm_block_bytes": 64
            }
        }
    ]
}'

# {
#     "code": 0,
#     "data": {}
# }
```

## Drop an index

Use the `drop_index()` method to remove an existing index from a collection.

<div class="alert note">

> For release requirements when dropping a scalar index, see [Scalar Index](scalar_index.md#Drop-index-compatibility).

</div>


<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#bash">cURL</a>
</div>

```python
client.drop_index(
    collection_name="log_catalog",   # Name of the collection
    index_name="fmindex_index"       # Name of the index to drop
)
```

```java
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.service.index.request.DropIndexReq;

MilvusClientV2 client = new MilvusClientV2(ConnectConfig.builder()
        .uri("http://localhost:19530")
        .build());

client.dropIndex(DropIndexReq.builder()
        .collectionName("log_catalog")
        .indexName("fmindex_index")
        .build());
```

```go
import (
    "context"
    "log"

    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

ctx := context.Background()

cli, err := milvusclient.New(ctx, &milvusclient.ClientConfig{
    Address: "http://localhost:19530",
})

if err != nil {
    log.Fatal("failed to connect to milvus server: ", err.Error())
}

err = cli.DropIndex(ctx, milvusclient.NewDropIndexOption("log_catalog", "fmindex_index"))

if err != nil {
    log.Fatal("failed to drop index: ", err.Error())
}
```

```cpp
#include <iostream>
#include "milvus/MilvusClientV2.h"

auto client = milvus::MilvusClientV2::Create();

auto status = client->Connect(milvus::ConnectParam("http://localhost:19530"));

if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

status = client->DropIndex(milvus::DropIndexRequest()
        .WithCollectionName("log_catalog")
        .WithIndexName("fmindex_index"));

if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
import { MilvusClient } from "@zilliz/milvus2-sdk-node";

const client = new MilvusClient({ address: "http://localhost:19530" });

await client.dropIndex({
    collection_name: "log_catalog",
    index_name: "fmindex_index",
});
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/indexes/drop" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "log_catalog",
    "indexName": "fmindex_index"
}'

# {
#     "code": 0,
#     "data": {}
# }
```
