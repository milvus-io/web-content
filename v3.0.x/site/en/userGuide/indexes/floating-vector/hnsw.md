---
id: hnsw.md
title: "HNSW"
summary: "The HNSW index is a graph-based indexing algorithm that can improve performance when searching for high-dimensional floating vectors. It offers excellent search accuracy and low latency, while it requires high memory overhead to maintain its hierarchical graph structure."
---

# HNSW

The **HNSW** index is a **graph-based** indexing algorithm that can improve performance when searching for high-dimensional floating vectors. It offers **excellent** search accuracy and **low** latency, while it requires **high** memory overhead to maintain its hierarchical graph structure.

## Overview

The Hierarchical Navigable Small World (HNSW) algorithm builds a multi-layered graph, kind of like a map with different zoom levels. The **bottom layer** contains all the data points, while the **upper layers** consist of a subset of data points sampled from the lower layer.

In this hierarchy, each layer contains nodes representing data points, connected by edges that indicate their proximity. The higher layers provide long-distance jumps to quickly get close to the target, while the lower layers enable a fine-grained search for the most accurate results. 

Here's how it works:

1. **Entry point**: The search starts at a fixed entry point at the top layer, which is a pre-determined node in the graph.

1. **Greedy search**: The algorithm greedily moves to the closest neighbor at the current layer until it cannot get any closer to the query vector. The upper layers serve a navigational purpose, acting as a coarse filter to locate potential entry points for the finer search at the lower levels.

1. **Layer descend**: Once a **local minimum** is reached at the current layer, the algorithm jumps down to the lower layer, using a pre-established connection, and repeats the greedy search.

1. **Final** **refinement**: This process continues until the bottom layer is reached, where a final refinement step identifies the nearest neighbors.

![HNSW](https://milvus-docs.s3.us-west-2.amazonaws.com/assets/hnsw.png)

The performance of HNSW depends on several key parameters that control both the structure of the graph and the search behavior. These include:

- `M`: The maximum number of edges or connections each node can have in the graph at each level of the hierarchy. A higher `M` results in a denser graph and increases recall and accuracy as the search has more pathways to explore, which also consumes more memory and slows down insertion time due to additional connections. As shown in the image above, **M = 5** indicates that each node in the HNSW graph is directly connected to a maximum of 5 other nodes. This creates a moderately dense graph structure where nodes have multiple pathways to reach other nodes.

- `efConstruction`: The number of candidates considered during index construction. A higher `efConstruction` generally results in a better quality graph but requires more time to build.

- `ef`: The number of neighbors evaluated during a search. Increasing `ef` improves the likelihood of finding the nearest neighbors but slows down the search process.

For details on how to adjust these settings to suit your needs, refer to [Index params](hnsw.md#Index-params).

## Build index

This example uses a connected `MilvusClient` named `client` and an existing collection named `your_collection_name`. The collection has a five-dimensional `FLOAT_VECTOR` field named `your_vector_field_name`. See [Install Milvus Python SDK](install-pymilvus.md) for SDK compatibility and [Create Collection](create-collection.md) for the schema and connection setup. Replace the field name and query dimension together when adapting the example to your embeddings.

Define the index parameters with `add_index()`, then build the index with `create_index()`.

```python
from pymilvus import MilvusClient

# Prepare index building params
index_params = client.prepare_index_params()

index_params.add_index(
    field_name="your_vector_field_name", # Name of the vector field to be indexed
    index_type="HNSW", # Type of the index to create
    index_name="vector_index", # Name of the index to create
    metric_type="L2", # Metric type used to measure similarity
    params={
        "M": 64, # Maximum number of neighbors each node can connect to in the graph
        "efConstruction": 100 # Number of candidate neighbors considered for connection during index construction
    } # Index building params
)

client.create_index(
    collection_name="your_collection_name",
    index_params=index_params
)
```

In this configuration:

- `index_type`: The type of index to be built. In this example, set the value to `HNSW`.

- `metric_type`: The method used to calculate the distance between vectors. Supported values include `COSINE`, `L2`, and `IP`. For details, refer to [Metric Types](metric.md).

- `params`: Additional configuration options for building the index.

    - `M`: Maximum number of neighbors each node can connect to.

    - `efConstruction`: Number of candidate neighbors considered for connection during index construction.

    The example sets `M=64` and `efConstruction=100` as tuning overrides. For defaults and accepted ranges, see [Index building params](hnsw.md#Index-building-params).

To create a collection and its index together, pass the index parameters to `create_collection()`. For details, see [Create Collection](create-collection.md).

## Search on index

After building the index and inserting entities, load the collection and search its vector field. For ordinary kNN searches, set `ef` to at least `limit`.

```python
search_params = {
    "params": {
        "ef": 10, # Number of neighbors to consider during the search
    }
}

client.load_collection(collection_name="your_collection_name")

res = client.search(
    collection_name="your_collection_name", # Collection name
    anns_field="your_vector_field_name", # Vector field name
    data=[[0.1, 0.2, 0.3, 0.4, 0.5]],  # Query vector
    limit=10,  # TopK results to return
    search_params=search_params
)
```

In this configuration:

- `params`: Additional configuration options for searching on the index.

    - `ef`: Number of neighbors to consider during a search.

    To learn more search parameters available for the `HNSW` index, refer to [Index-specific search params](hnsw.md#Index-specific-search-params).

## Index params

The tables below list the parameters for index building and search. Server settings can override the defaults for parameters you omit.

### Index building params

The following table lists the parameters that can be configured in `params` when [building an index](hnsw.md#Build-index).

<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Description</p></th>
     <th><p>Value Range</p></th>
     <th><p>Tuning Suggestion</p></th>
   </tr>
   <tr>
     <td><p><code>M</code></p></td>
     <td><p>Maximum number of connections （or edges) each node can have in the graph, including both outgoing and incoming edges. This parameter directly affects both index construction and search.</p></td>
     <td><p><strong>Type</strong>: Integer <strong>Range</strong>: [2, 2048]</p><p><strong>Default value</strong>: <code>30</code> (up to 30 outgoing and 30 incoming edges per node)</p></td>
     <td><p>A larger <code>M</code> generally leads to <strong>higher accuracy</strong> but <strong>increases memory overhead</strong> and <strong>slows down both index building and search</strong>. Consider increasing <code>M</code> for datasets with high dimensionality or when high recall is crucial.</p><p>Consider decreasing <code>M</code> when memory usage and search speed are primary concerns.</p><p>In most cases, we recommend you set a value within this range: [5, 100].</p></td>
   </tr>
   <tr>
     <td><p><code>efConstruction</code></p></td>
     <td><p>Number of candidate neighbors considered for connection during index construction. A larger pool of candidates is evaluated for each new element, but the maximum number of connections actually established is still limited by <code>M</code>.</p></td>
     <td><p><strong>Type</strong>: Integer <strong>Range</strong>: [1, <em>int_max</em>]</p><p><strong>Default value</strong>: <code>360</code></p></td>
     <td><p>A higher <code>efConstruction</code> typically results in a <strong>more accurate index</strong>, as more potential connections are explored. However, this also leads to <strong>longer indexing time and increased memory usage</strong> during construction. Consider increasing <code>efConstruction</code> for improved accuracy, especially in scenarios where indexing time is less critical.</p><p>Consider decreasing <code>efConstruction</code> to speed up index construction when resource constraints are a concern.</p><p>In most cases, we recommend you set a value within this range: [50, 500].</p></td>
   </tr>
</table>

### Index-specific search params

The following table lists the parameters that can be configured in `search_params.params` when [searching on the index](hnsw.md#Search-on-index).

<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Description</p></th>
     <th><p>Value Range</p></th>
     <th><p>Tuning Suggestion</p></th>
   </tr>
   <tr>
     <td><p><code>ef</code></p></td>
     <td><p>Controls the breadth of search during nearest neighbor retrieval. It determines how many nodes are visited and evaluated as potential nearest neighbors.  This parameter affects only the search process and applies exclusively to the bottom layer of the graph.</p></td>
     <td><p><strong>Type</strong>: Integer <strong>Range</strong>: [1, <em>int_max</em>]</p><p><strong>Default value</strong>: <code>max(limit, 16)</code> for ordinary kNN search; <code>512</code> for range search.</p><p>For ordinary kNN search, an explicit <code>ef</code> must be greater than or equal to <code>limit</code> (the number of nearest neighbors to return).</p></td>
     <td><p>A larger <code>ef</code> generally leads to <strong>higher search accuracy</strong> as more potential neighbors are considered. However, this also <strong>increases search time</strong>. Consider increasing <code>ef</code> when achieving high recall is critical and search speed is less of a concern.</p><p>Consider decreasing <code>ef</code> to prioritize faster searches, especially in scenarios where a slight reduction in accuracy is acceptable.</p><p>In most cases, we recommend you set a value within this range: [K, 10K].</p></td>
   </tr>
   <tr>
     <td><p><code>seed_ef</code></p></td>
     <td><p>Size of the candidate list used when a [search iterator](with-iterators.md) seeds its traversal of the HNSW graph. This applies only to search-iterator usage; ordinary kNN searches ignore it.</p></td>
     <td><p><strong>Type</strong>: Integer <strong>Range</strong>: [1, <em>int_max</em>]</p><p><strong>Default value</strong>: <code>40</code></p></td>
     <td><p>A larger <code>seed_ef</code> improves the quality of the iterator's initial candidate set, which helps recall when results are drained in small batches. Increase it when iterator-based searches return lower-recall results than an equivalent ordinary search. Higher values increase the latency of the iterator's first batch.</p></td>
   </tr>
</table>

## Evaluate the trade-offs

Use representative data and queries to choose parameters rather than treating the example values as production defaults:

1. Fix the embedding model, metric, `limit`, and any [filter conditions](filtered-search.md). Compute exact nearest neighbors for the same queries and eligible entities, for example with a [FLAT](flat.md) index, to measure recall.
1. Sweep the search-time `ef` at your target concurrency. Record recall, throughput, and tail latency together. Increasing `ef` does not require rebuilding the index.
1. If search-time tuning cannot meet the target, compare rebuilt indexes with different `M` and `efConstruction`. Record index build time and memory use as well as query performance.
1. Include the loading strategy and cache state in the test. When using [Tiered Storage](tiered-storage-overview.md), measure queries that fetch uncached data separately from warm-cache queries.

For memory constraints or a different recall and latency target, compare the alternatives in [Index Explained](index-explained.md).

## HNSW_RABITQ

**HNSW_RABITQ** is an HNSW variant that quantizes database vectors with RaBitQ and uses the compressed codes to estimate distances during graph traversal. The quantization is used only to rank candidates while navigating the graph; the distances of the final results are computed from the original vectors. This reduces memory usage while keeping final scoring accuracy, at the cost of a recall loss you can tune. It is available since Milvus v3.0.3 and supports `FLOAT_VECTOR`, `FLOAT16_VECTOR`, and `BFLOAT16_VECTOR` fields.

Database vectors are encoded with a configurable bit width (`rbq_bits`, 1 to 9 bits per dimension, `1` by default). During a search, the query vector is quantized with `rbq_bits_query` (0 to 8 bits, `4` by default) to accelerate the coarse estimates; setting `rbq_bits_query` to `0` processes the query without quantization.

### Build index

Define the index parameters with `add_index()`, then build the index with `create_index()`.

```python
from pymilvus import MilvusClient

# Prepare index building params
index_params = client.prepare_index_params()

index_params.add_index(
    field_name="your_vector_field_name", # Name of the vector field to be indexed
    index_type="HNSW_RABITQ", # Type of the index to create
    index_name="vector_index", # Name of the index to create
    metric_type="L2", # Metric type used to measure similarity
    params={
        "M": 64, # Maximum number of neighbors each node can connect to in the graph
        "efConstruction": 100, # Number of candidate neighbors considered for connection during index construction
        "rbq_bits": 1 # Bits per dimension for database vector encoding
    } # Index building params
)

client.create_index(
    collection_name="your_collection_name",
    index_params=index_params
)
```

In this configuration:

- `index_type`: The type of index to be built. In this example, set the value to `HNSW_RABITQ`.

- `metric_type`: The method used to calculate the distance between vectors. HNSW_RABITQ supports `COSINE`, `L2`, and `IP`. For details, refer to [Metric Types](metric.md).

- `params`: Additional configuration options for building the index.

    - `M` and `efConstruction`: Same as for [HNSW](hnsw.md#Index-building-params).

    - `rbq_bits`: Number of bits each dimension of the database vectors is encoded with. Range: [1, 9]. Default value: `1`.

    To trade more storage for higher recall, raise `rbq_bits` (for example, `"rbq_bits": 4`). Index size grows roughly linearly with this value.

### Search on index

```python
search_params = {
    "params": {
        "ef": 10, # Number of neighbors to consider during the search
        "rbq_bits_query": 4, # Bits used to quantize the query during graph traversal
    }
}

client.load_collection(collection_name="your_collection_name")

res = client.search(
    collection_name="your_collection_name", # Collection name
    anns_field="your_vector_field_name", # Vector field name
    data=[[0.1, 0.2, 0.3, 0.4, 0.5]],  # Query vector
    limit=10,  # TopK results to return
    search_params=search_params
)
```

In this configuration:

- `params`: Additional configuration options for searching on the index.

    - `ef`: Same as for [HNSW](hnsw.md#Index-specific-search-params).

    - `rbq_bits_query`: Number of bits used to quantize the query vector during the coarse distance estimates. Range: [0, 8]. Default value: `4`. Setting it to `0` uses the unquantized (FP32) query, which increases accuracy at the cost of slower graph traversal.

### Limits

- HNSW_RABITQ supports only the `L2`, `IP`, and `COSINE` metric types.

- HNSW_RABITQ does not support loading with mmap. If mmap loading is enabled for indexes in your cluster configuration, building or loading an HNSW_RABITQ index fails.
