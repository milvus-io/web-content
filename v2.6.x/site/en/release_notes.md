---
id: release_notes.md
summary: Milvus Release Notes
title: Release Notes
---

# Release Notes

Find out what’s new in Milvus! This page summarizes new features, improvements, known issues, and bug fixes in each release. You can find the release notes for each released version after v2.6.0 in this section. We suggest that you regularly visit this page to learn about updates.

## v2.6.28

Release date: December 9, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.28         | 2.6.19             | 2.6.17              | 2.6.28           | 2.6.5          |

We are excited to announce the release of Milvus v2.6.28! This release improves search performance under heavy workloads, accelerates recovery, and reduces downtime after node failures. It also addresses critical issues in WAL replay, query correctness, and collection loading.

### Improvements

- Improved recovery performance for collections using BM25 full-text search by merging IDF statistics across segments in parallel ([#54274](https://github.com/milvus-io/milvus/pull/54274))
- Improved schema consistency during collection creation and WAL replay by preserving the original schema version recorded in the WAL ([#55321](https://github.com/milvus-io/milvus/pull/55321))
- Reduced read and write downtime after a StreamingNode crash by promptly removing its session and enabling earlier WAL channel reassignment in subprocess mode ([#55346](https://github.com/milvus-io/milvus/pull/55346), [#55352](https://github.com/milvus-io/milvus/pull/55352), [#55355](https://github.com/milvus-io/milvus/pull/55355))
- Improved filtering performance on nullable fields by short-circuiting `AND` expressions for rows that cannot match ([#55508](https://github.com/milvus-io/milvus/pull/55508))
- Optimized `IN` and `NOT IN` filtering on `STL_SORT` scalar indexes by eliminating duplicate lookups and reusing search progress ([#55653](https://github.com/milvus-io/milvus/pull/55653))
- Upgraded Woodpecker to v0.1.49 to reduce write stalls during embedded WAL segment rollover, accelerate recovery, and improve replay reliability during compaction ([#55723](https://github.com/milvus-io/milvus/pull/55723))
- Improved gRPC tokenizer security by restricting access to TLS credential files under `tls.allowedPath` and preventing file contents from appearing in error messages ([#55973](https://github.com/milvus-io/milvus/pull/55973))
- Reduced tail latency and excessive queueing under load by enabling latency-weighted replica selection, hedged reads, and QueryNode queue-wait limits by default ([#56182](https://github.com/milvus-io/milvus/pull/56182))
- Improved cancellation handling for permission policy refreshes and compaction planning to preserve existing caches and release resources after failed task submissions ([#56194](https://github.com/milvus-io/milvus/pull/56194))
- Improved QueryNode restart recovery by promptly removing stale nodes from resource groups when newly registered nodes share the same address ([#56199](https://github.com/milvus-io/milvus/pull/56199))
- Added configurable thresholds for average memory usage across QueryNodes serving each collection to provide more flexible write protection ([#56278](https://github.com/milvus-io/milvus/pull/56278))

### Bug fixes

- Fixed an issue where transient etcd errors during restarts or leader elections could cause MixCoord to crash and interrupt service ([#55077](https://github.com/milvus-io/milvus/pull/55077))
- Fixed an issue where Milvus could crash during startup while recovering segments stored with manifests ([#55264](https://github.com/milvus-io/milvus/pull/55264))
- Fixed an issue where the reported size of streamed index files could be understated or incorrectly shown as zero ([#55280](https://github.com/milvus-io/milvus/pull/55280))
- Fixed an issue where subsequent loads of an already loaded collection could omit newly added fields ([#55397](https://github.com/milvus-io/milvus/pull/55397))
- Fixed an issue where canceling one search request could cause other searches in the same batch to fail ([#55402](https://github.com/milvus-io/milvus/pull/55402), [#55413](https://github.com/milvus-io/milvus/pull/55413), [#55482](https://github.com/milvus-io/milvus/pull/55482), [#55576](https://github.com/milvus-io/milvus/pull/55576), [#55579](https://github.com/milvus-io/milvus/pull/55579), [#55580](https://github.com/milvus-io/milvus/pull/55580), [#55600](https://github.com/milvus-io/milvus/pull/55600), [#55623](https://github.com/milvus-io/milvus/pull/55623))
- Fixed an issue where REST v2 and gRPC searches that omitted `nq` could bypass search rate limits and read restrictions and underreport query vector counts ([#55787](https://github.com/milvus-io/milvus/pull/55787))
- Fixed an issue where WAL consumers could skip writes or committed transactions after reconnecting ([#55825](https://github.com/milvus-io/milvus/pull/55825))
- Fixed an issue where ready replicas could remain unavailable for queries while replicas in other resource groups were still loading ([#55841](https://github.com/milvus-io/milvus/pull/55841), [#55845](https://github.com/milvus-io/milvus/pull/55845))
- Fixed excessive memory retention when parsing large or invalid filter expressions and added configurable memory limits for the expression parse cache ([#55848](https://github.com/milvus-io/milvus/pull/55848))
- Fixed an issue where Milvus could write data in an incorrect storage format when recovering segments after a downgrade ([#55889](https://github.com/milvus-io/milvus/pull/55889))
- Fixed a compatibility issue that could cause filters on indexed `StructArray` subfields to miss matching rows after upgrading from Milvus 2.6 to 3.0 ([#55913](https://github.com/milvus-io/milvus/pull/55913))
- Fixed an issue where Milvus incorrectly rejected memory mapping for `STL_SORT` and `TRIE` scalar indexes ([#56047](https://github.com/milvus-io/milvus/pull/56047))
- Fixed an issue where writes could remain unavailable when all StreamingNodes in the preferred resource group were unreachable despite healthy nodes in other groups ([#56175](https://github.com/milvus-io/milvus/pull/56175))
- Fixed an issue where replayed replication messages could trigger duplicate primary promotions or leave replication state inconsistent after a failed switchover ([#56177](https://github.com/milvus-io/milvus/pull/56177))
- Fixed an issue where Milvus could exit with a success code after a startup failure and obscure the underlying error ([#56192](https://github.com/milvus-io/milvus/pull/56192), [#56221](https://github.com/milvus-io/milvus/pull/56221))
- Fixed an issue where some collections failed to recover after a restart when another collection reached its recovery retry limit ([#56211](https://github.com/milvus-io/milvus/pull/56211))
- Fixed an issue where searches requiring result retrieval or keyword highlighting could stall or fail under heavy query loads ([#56241](https://github.com/milvus-io/milvus/pull/56241), [#56318](https://github.com/milvus-io/milvus/pull/56318))
- Fixed an issue where subsequent file operations after a disk write failure could cause Milvus to crash or incorrectly report success ([#56281](https://github.com/milvus-io/milvus/pull/56281))
- Fixed an issue where continuous search traffic could delay index updates for several minutes, preventing searches from using newly built indexes ([#56283](https://github.com/milvus-io/milvus/pull/56283), [#56285](https://github.com/milvus-io/milvus/pull/56285))
- Fixed an issue where searches on a newly added vector field could incorrectly report that the field was not loaded after indexing completed if all existing rows contained null values for that field ([#56319](https://github.com/milvus-io/milvus/pull/56319))
- Fixed an issue where full and partial upserts accepted arrays exceeding the field's declared `max_capacity` ([#56368](https://github.com/milvus-io/milvus/pull/56368))
- Fixed an issue where segment loading could repeatedly fail because recovery tasks were reassigned to QueryNodes with insufficient resources ([#56402](https://github.com/milvus-io/milvus/pull/56402), [#56415](https://github.com/milvus-io/milvus/pull/56415))
- Fixed an issue where sealed or dropped segments could reappear as growing segments during data recovery, potentially causing incorrect query results ([#56419](https://github.com/milvus-io/milvus/pull/56419))
- Fixed an issue where `VARCHAR` `STL_SORT` indexes with at least 2 GiB of string data could fail to load or return incorrect query results ([#56428](https://github.com/milvus-io/milvus/pull/56428))
- Fixed an issue where changes to `cipherPlugin.updatePeriodInMinutes` did not take effect and standby MixCoord instances initialized encryption prematurely ([#56470](https://github.com/milvus-io/milvus/pull/56470))
- Fixed an issue where checking collection load progress during concurrent loading could cause QueryCoord to crash ([#56471](https://github.com/milvus-io/milvus/pull/56471))
- Fixed an issue where loading collections with BM25 enabled could skip required raw data for segments without a BM25 index ([#56483](https://github.com/milvus-io/milvus/pull/56483))
- Fixed issues that could cause dropped functions to reappear after a RootCoord restart, CDC replication to stop when resuming from an older checkpoint, or Milvus to crash during shutdown ([#56557](https://github.com/milvus-io/milvus/pull/56557))

## v2.6.27

Release date: November 10, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.27         | 2.6.18             | 2.6.17              | 2.6.28           | 2.6.5          |

Milvus 2.6.27 fixes several issues that returned wrong query results: search results whose primary keys and output fields did not match their scores, primary-key filters that missed rows on sorted segments, and incorrect results from some `ST_DWITHIN` and `IS NULL` filters. It also fixes a BM25 statistics update that could stall all searches on a shard, and reopen failures on 2.6 QueryNodes during rolling upgrades to 3.0. Two new options are off by default: strict REST value validation and a two-tier mix compaction planner.

### Improvements

- Added an opt-in two-tier planner for mix compaction to reduce write amplification, controlled by `dataCoord.compaction.twoTierCompaction` (default `false`) ([#54591](https://github.com/milvus-io/milvus/pull/54591))
- Restricted AWS credential sources in the C++ storage layer to environment credentials and IRSA, so an IRSA failure no longer falls back to the EC2 node role; deployments that rely on EC2 instance-profile credentials must now set `AWS_EC2_METADATA_ENABLE=true` ([#55156](https://github.com/milvus-io/milvus/pull/55156))

### Bug fixes

- Fixed an issue where REST API requests could silently alter written values: narrow integers wrapped on overflow, large integers lost precision, JSON strings lost their quotes, and partial updates rounded untouched dynamic-field values. The fix is opt-in via the new startup-only `proxy.http.strictValidation` option (default `false`) ([#54369](https://github.com/milvus-io/milvus/pull/54369))
- Fixed an issue where `ST_DWITHIN` filters returned fewer rows on segments with an RTREE index than on unindexed segments. Empty geometries no longer match `ST_DWITHIN` on either path, consistent with PostGIS ([#54612](https://github.com/milvus-io/milvus/pull/54612))
- Fixed an issue where vector data in sealed segments without a vector index followed the vector-field warmup policy instead of the vector-index policy, so searches on these segments could read cold data ([#50854](https://github.com/milvus-io/milvus/pull/50854))
- Fixed an issue where hybrid search accepted a Boost ranker or an empty FunctionScore and passed an invalid ranker into reranking; such requests are now rejected with an error, while Boost scoring in regular search is unchanged ([#54643](https://github.com/milvus-io/milvus/pull/54643))
- Fixed an issue where malformed request parameters, such as an invalid `dim`, `field.skipLoad`, schema bytes or search placeholders, returned generic errors instead of non-retriable parameter errors (code 1100) with the original parse cause ([#54695](https://github.com/milvus-io/milvus/pull/54695))
- Fixed an issue where search results could return primary keys and output fields misaligned with their scores, or select the wrong top candidate across segments, when scores differed by very small amounts ([#54773](https://github.com/milvus-io/milvus/pull/54773))
- Fixed an issue where quota limits, such as denying writes to collections with lagging WAL, could miss collections that had not reported node metrics ([#54906](https://github.com/milvus-io/milvus/pull/54906))
- Fixed an issue where REST v2 requests were not counted in the `milvus_proxy_req_count` metric, by upgrading gin to v1.11.0 ([#54948](https://github.com/milvus-io/milvus/pull/54948))
- Fixed an issue where primary key filters could miss rows and search could fail with `ErrInconsistentRequery` (2200) when rows sharing a primary key spanned a chunk boundary in a sorted segment ([#55005](https://github.com/milvus-io/milvus/pull/55005))
- Fixed an issue where disk index builds on nullable vector or vector-array fields could report success after failing to upload auxiliary files, leaving an incomplete index that was never rebuilt ([#55023](https://github.com/milvus-io/milvus/pull/55023))
- Fixed an issue where Search and Query could be slowed down because the lazy loads they triggered waited behind lower-priority background loads ([#55027](https://github.com/milvus-io/milvus/pull/55027))
- Fixed an issue where filters that combine `IS NULL`/`IS NOT NULL` on a non-nullable field with nested AND/OR conditions could produce a result of the wrong length for the last batch of a segment, and stopped nested logical and GIS filters from re-evaluating rows already excluded by an enclosing condition ([#55058](https://github.com/milvus-io/milvus/pull/55058))
- Fixed an issue where, during a rolling upgrade from 2.6 to 3.0, QueryNodes still on 2.6 repeatedly failed to reopen storage v2 segments with misleading "Path does not exist" errors, so the reopen never took effect and was retried indefinitely ([#55093](https://github.com/milvus-io/milvus/pull/55093))
- Fixed an issue where updating BM25 statistics after a flush or compaction could stall data consumption and all searches on the affected shard for collections with a BM25 function ([#55126](https://github.com/milvus-io/milvus/pull/55126))
- Fixed an issue where the `milvus_proxy_req_count` metric counted some requests twice, for example reporting a failed REST DescribeCollection as both a success and a failure ([#55142](https://github.com/milvus-io/milvus/pull/55142))

## v2.6.26

Release date: October 26, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.26         | 2.6.17             | 2.6.17              | 2.6.27           | 2.6.5          |

We are excited to announce the release of Milvus v2.6.26! This release speeds up RPC message decoding, cuts Proxy memory usage for large search and query requests, and fixes QueryNode crashes in nullable and NGRAM filtering, hangs during collection loading and import jobs, and timestamps that could go backward after coordinator startup.

### Improvements

- Sped up decoding of search, query, insert, and upsert RPC messages with a faster protobuf decoder, enabled by default and switchable via `common.enableFastPB` ([#53994](https://github.com/milvus-io/milvus/pull/53994), [#54002](https://github.com/milvus-io/milvus/pull/54002))
- Pinned the text analyzer stemmer independently of Tantivy so that Tantivy upgrades do not change stemming results or cause missed matches on existing text indexes and BM25 data ([#54029](https://github.com/milvus-io/milvus/pull/54029), [#54098](https://github.com/milvus-io/milvus/pull/54098))
- Reduced the delay between an async segcore operation completing and its caller receiving the result under heavy load, so completed results no longer wait behind queued work while holding memory ([#54128](https://github.com/milvus-io/milvus/pull/54128))
- Reduced Proxy memory usage for large search and query requests by sharing request payloads across shards instead of deep-copying them per shard; live heap dropped from 8.7 GB to 5.85 GB in a test with 50 concurrent nq=10000 searches ([#54224](https://github.com/milvus-io/milvus/pull/54224))
- Merged same-column array_contains conditions in OR/AND chains into array_contains_any/array_contains_all during plan compilation, reducing compilation overhead for filters with thousands of conditions ([#54435](https://github.com/milvus-io/milvus/pull/54435))
- Improved null-check filtering on JSON path indexes in sealed segments by caching the validity bitmap instead of rescanning the index for every query ([#54422](https://github.com/milvus-io/milvus/pull/54422))
- Added the `queryNode.segcore.interimIndex.sparseIPIndexAlgo` and `sparseBM25IndexAlgo` settings to choose the interim index algorithm (TAAT_NAIVE, DAAT_WAND, or DAAT_MAXSCORE) for sparse IP and BM25 search on growing and unindexed sealed segments ([#54443](https://github.com/milvus-io/milvus/pull/54443))
- Reduced repeated Parquet footer reads and parsing when loading StorageV2 segments in multiple batches, and picked up a milvus-storage fix for the endpoint URL format on Azure sovereign clouds ([#54488](https://github.com/milvus-io/milvus/pull/54488))

### Bug fixes

- Fixed an issue where grouping search with strict group size could return groups with fewer than `group_size` results even when enough matching entities existed; added `queryNode.groupBy.strictGroupStrategy` and related settings to tune this behavior ([#53451](https://github.com/milvus-io/milvus/pull/53451))
- Fixed an issue where filtering on a nullable field while inserts or upserts were running could crash the QueryNode or misread null values in growing segments ([#53870](https://github.com/milvus-io/milvus/pull/53870))
- Fixed an issue where filters that combine AND/OR with out-of-range integer comparisons on nullable integer fields could crash the QueryNode or return incorrect results ([#53897](https://github.com/milvus-io/milvus/pull/53897))
- Fixed an issue where LIKE queries on fields with an NGRAM index could crash the QueryNode or return non-matching rows when the pattern contained NUL characters ([#53710](https://github.com/milvus-io/milvus/pull/53710))
- Fixed an issue where a failed read of the persisted TSO window during coordinator startup could cause newly allocated timestamps and IDs to go backward ([#51795](https://github.com/milvus-io/milvus/pull/51795))
- Fixed an issue where canceled or timed-out search and query requests stayed in the Proxy queue and were still executed, delaying other requests under load ([#52938](https://github.com/milvus-io/milvus/pull/52938))
- Reduced peak memory of clustering compaction, which could OOM-kill DataNodes on large partitions ([#54078](https://github.com/milvus-io/milvus/pull/54078))
- Fixed an issue where import jobs could hang indefinitely when a single request needed more memory than the DataNode import memory limit, and where dropped import jobs kept waiting for memory instead of exiting ([#54112](https://github.com/milvus-io/milvus/pull/54112))
- Fixed an issue where filters on JSON fields that mix integer and floating-point literals (e.g. `p == 1 OR p == 2.0`) returned incomplete results when JSON stats were loaded ([#54157](https://github.com/milvus-io/milvus/pull/54157))
- Fixed an issue where collection loading and balancing could stall indefinitely when a QueryNode load or watch RPC hung; QueryCoord task timeouts are now enforced, with defaults raised to 2 minutes for channel tasks and 5 minutes for segment and leader tasks ([#54218](https://github.com/milvus-io/milvus/pull/54218))
- Fixed an issue where segment loading on QueryNode could hang indefinitely because concurrent waiters missed load-completion or cancellation notifications ([#54455](https://github.com/milvus-io/milvus/pull/54455))
- Fixed an issue where low-priority segment loads, such as those triggered by balancing or index updates, loaded raw field data at high priority and competed with urgent loads for resources ([#54336](https://github.com/milvus-io/milvus/pull/54336))
- Fixed an issue where paginated queries returning an empty page failed with "FieldData type not matched" in the Go SDK when the output included vector array or StructArray vector fields ([#54360](https://github.com/milvus-io/milvus/pull/54360))
- Fixed an issue where dropping an import job did not stop its import tasks already running on DataNodes ([#54433](https://github.com/milvus-io/milvus/pull/54433))
- Fixed an issue where partitions created after LoadCollection stayed unloaded on CDC standby clusters, so their data could not be queried until the collection was released and reloaded ([#54567](https://github.com/milvus-io/milvus/pull/54567))
- Fixed an issue where the `milvus_proxy_report_value` metric counted successful upserts twice, overstating the reported value ([#54606](https://github.com/milvus-io/milvus/pull/54606))

## v2.6.25

Release date: September 29, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.25         | 2.6.17             | 2.6.17              | 2.6.25           | 2.6.5          |

We are excited to announce the release of Milvus v2.6.25! This release tightens security with stricter RBAC checks, a new `ImportBinlog` privilege, and masking of sensitive configuration values. It also adds snappy and s2 gRPC compression, and fixes stability issues around shard leader movement, scalar index replacement, and Pulsar channel takeover.

### Improvements

- Added per-resource-group load config convergence reporting to the management API, covering replica distribution, serviceability, query visibility, and residual resources ([#53518](https://github.com/milvus-io/milvus/pull/53518))
- Added snappy and s2 gRPC compression, made the zstd codec configurable (`grpc.client.compressionAlgorithm`, `compressionLevel`, `compressionCRC`, `compressionConcurrency`), and hardened zstd decompression against oversized messages ([#53599](https://github.com/milvus-io/milvus/pull/53599))
- Masked sensitive values and omitted undeclared keys in configuration views and diagnostic logs, so credentials and unrelated environment variables are no longer exposed ([#53613](https://github.com/milvus-io/milvus/pull/53613))
- Required the new cluster-level `ImportBinlog` privilege for binlog (`backup=true`) and L0 imports, and rejected regular imports whose file paths point into Milvus's internal storage directories ([#53681](https://github.com/milvus-io/milvus/pull/53681))
- Sped up writing Tantivy index results into bitsets, up to 7x faster per doc ID for contiguous IDs in microbenchmarks ([#53701](https://github.com/milvus-io/milvus/pull/53701))
- Hardened RBAC enforcement by disabling the Dummy RPC's query mode, which bypassed authorization and rate limiting, and by requiring Search privilege on the collection for RunAnalyzer requests that specify one ([#53812](https://github.com/milvus-io/milvus/pull/53812))
- Reduced redundant DescribeCollection RPCs from Proxy to the coordinator during insert, delete, and upsert by resolving collection channels from the Proxy metadata cache ([#53793](https://github.com/milvus-io/milvus/pull/53793))

### Bug fixes

- Fixed a DataNode memory leak where a fully built index or analyze result was never released if its task was canceled during the build ([#53349](https://github.com/milvus-io/milvus/pull/53349))
- Fixed an issue where loading segments with FLAT or BIN_FLAT indexes could fail during incremental index loading, especially under restrictive resource limits ([#53383](https://github.com/milvus-io/milvus/pull/53383))
- Fixed an issue where index builds on segments containing malformed JSON retried indefinitely; such tasks now fail fast with a permanent error instead of looping across workers ([#53429](https://github.com/milvus-io/milvus/pull/53429))
- Fixed an issue where replacing a scalar index on a loaded collection could leave the old index loaded indefinitely and cause repeated reloads; both QueryCoord and QueryNode must be upgraded for the complete fix ([#53537](https://github.com/milvus-io/milvus/pull/53537))
- Fixed an issue where a StreamingNode could keep writing to a Pulsar-backed channel after another node took it over; `pulsar.producerAccessMode` now defaults to `exclusive` (enforcement requires Pulsar 2.8.0+; set it to `shared` to keep the previous behavior) ([#53540](https://github.com/milvus-io/milvus/pull/53540))
- Fixed an issue where sustained GIS query load could stall inserts into growing segments when the geometry cache (`enableGeometryCache`) was enabled ([#53610](https://github.com/milvus-io/milvus/pull/53610))
- Fixed an issue where Milvus components could hang during shutdown or block on logging when the async log output was stuck ([#53626](https://github.com/milvus-io/milvus/pull/53626))
- Fixed a QueryNode crash when a LIKE filter on an NGRAM-indexed field contained a literal with fewer than `min_gram` multi-byte characters, such as a single full-width punctuation mark ([#53668](https://github.com/milvus-io/milvus/pull/53668))
- Fixed an issue where search, query, and statistics requests kept failing with "collection not loaded" for an extended period after QueryCoord moved a shard leader to another QueryNode ([#53810](https://github.com/milvus-io/milvus/pull/53810))
- Fixed a crash that could occur when Arrow data passed through the C Data interface contained zero-length buffers, such as all-null string columns, by upgrading the Arrow Go dependency to v17.0.2 ([#53738](https://github.com/milvus-io/milvus/pull/53738))
- Fixed an issue where a restarting node reported ready on `/healthz` before all of its components had registered, causing requests routed to it during startup to fail with connection refused ([#53736](https://github.com/milvus-io/milvus/pull/53736))
- Fixed an issue where Parquet import stored NULL instead of the default value for null rows in Timestamptz fields that define a default value ([#53809](https://github.com/milvus-io/milvus/pull/53809))

## v2.6.24

Release date: September 16, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.24         | 2.6.17             | 2.6.17              | 2.6.25           | 2.6.24         |

We are excited to announce the release of Milvus v2.6.24! This release focuses on resource efficiency — lower peak memory during segment loading, smarter force-merge compaction planning, and faster filtered search — along with important fixes for strong-consistency queries, replica channel balancing, and binlog import.

### Improvements

- Reworked force-merge compaction planning with multi-round knapsack packing so merged segments track the configured target size more closely and ID preallocation no longer over-reserves ([#52243](https://github.com/milvus-io/milvus/pull/52243))
- Refined segment loading resource control with batch-level memory estimation, bounded column-group temporary memory, and streaming V3 index loading, substantially lowering peak memory during segment load ([#52670](https://github.com/milvus-io/milvus/pull/52670), [#52787](https://github.com/milvus-io/milvus/pull/52787))
- Enabled delayed S3 file open by bumping milvus-storage, avoiding unnecessary object storage connections ([#52788](https://github.com/milvus-io/milvus/pull/52788))
- Reduced log noise during group chunk creation by emitting a single summary line per chunk instead of one per field ([#52900](https://github.com/milvus-io/milvus/pull/52900))
- Added optional per-request weights for RRF reranking in hybrid search, available through `FunctionScore`, legacy rank params, the RESTful API, and the Go client's `WithWeights` helper ([#52910](https://github.com/milvus-io/milvus/pull/52910))
- Improved filtered search performance by eliminating an atomic refcount hotspot in the scalar filter evaluation path that accounted for roughly 48% of leaf CPU time ([#53070](https://github.com/milvus-io/milvus/pull/53070))
- Added admission control that rejects RESTful DQL requests with HTTP 429 before body decoding when the proxy DQL queue is full, reducing proxy CPU usage under request floods ([#53112](https://github.com/milvus-io/milvus/pull/53112))
- Reduced write amplification during Tantivy-based text and NGRAM index building, lowering disk I/O and index build cost ([#53063](https://github.com/milvus-io/milvus/pull/53063))
- Added the configurable `queryNode.segcore.interimIndex.growingBuildThreadRate` parameter to allow multi-threaded interim index building on growing segments ([#53034](https://github.com/milvus-io/milvus/pull/53034))
- Added idempotent broadcast support so that retried bulk import requests resolve to the existing task instead of creating duplicate imports ([#53236](https://github.com/milvus-io/milvus/pull/53236))
- Reduced lock contention on the search path by caching per-chunk row counts during filter expression evaluation ([#53240](https://github.com/milvus-io/milvus/pull/53240), [#53248](https://github.com/milvus-io/milvus/pull/53248))
- Added a cluster-version gate that automatically enables write-before function materialization only after the whole cluster has been upgraded, keeping behavior consistent during rolling upgrades ([#53262](https://github.com/milvus-io/milvus/pull/53262))

### Bug fixes

- Fixed Woodpecker WAL ignoring the configured `woodpecker.meta.prefix` and writing metadata under the wrong etcd path, and added client-side append batching for higher small-batch concurrent write throughput ([#50201](https://github.com/milvus-io/milvus/pull/50201))
- Fixed a deadlock during the switch to the streaming service that could leave DML requests hanging ([#52293](https://github.com/milvus-io/milvus/pull/52293))
- Fixed SASL/SCRAM-SHA-256 authentication failures against Apache Kafka 4.x brokers by upgrading librdkafka to 2.6.1 ([#52666](https://github.com/milvus-io/milvus/pull/52666))
- Fixed flush hanging forever when `common.storage.useLoonFFI` is enabled and `minio.ssl.tlsMinVersion` is left at its default value ([#52731](https://github.com/milvus-io/milvus/pull/52731))
- Fixed an issue where all channels of a replica were loaded onto a single query node after scaling out, causing repeated out-of-memory kills and leaving the replica unserviceable ([#53090](https://github.com/milvus-io/milvus/pull/53090))
- Fixed strong-consistency queries failing with `channel tsafe stalled` (error code 505) under heavy upsert workloads by isolating online write execution from segment loading on QueryNode ([#53139](https://github.com/milvus-io/milvus/pull/53139))
- Fixed an issue where a frozen streaming node outside the primary resource group could be unfrozen and reassigned channels unexpectedly ([#53230](https://github.com/milvus-io/milvus/pull/53230))
- Fixed an issue where C++ log files were written to the `/tmp` directory and could fill up disk space ([#53292](https://github.com/milvus-io/milvus/pull/53292))
- Fixed binlog import failing when a nullable vector field had no binlog in the source segment ([#53357](https://github.com/milvus-io/milvus/pull/53357), [#53364](https://github.com/milvus-io/milvus/pull/53364))
- Fixed incorrect search results on embedding-list (vector array) fields when trailing empty lists were present, and upgraded Knowhere to v2.6.21 ([#53496](https://github.com/milvus-io/milvus/pull/53496))
- Bumped Woodpecker to v0.1.44, fixing a duplicate-symbol link failure that broke GPU builds on the 2.6 branch ([#53495](https://github.com/milvus-io/milvus/pull/53495))

## v2.6.23

Release date: August 28, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.23         | 2.6.17             | 2.6.17              | 2.6.25           | 2.6.23         |

We are excited to announce the release of Milvus v2.6.23! This release strengthens security and reliability, reduces query and compaction overhead, and improves streaming operations.

### Improvements

- Hardened geometry RTree indexes and caches against double frees, invalid memory access, and out-of-bounds writes ([#51103](https://github.com/milvus-io/milvus/pull/51103))
- Improved Tantivy build portability by discovering Cargo through CMake and tracking actual library artifacts in build dependencies ([#51585](https://github.com/milvus-io/milvus/pull/51585))
- Batched QueryCoord metadata updates for streaming QueryNode replica recovery and cleanup to reduce transaction overhead while preserving consistency ([#52110](https://github.com/milvus-io/milvus/pull/52110))
- Pinned the Linux OpenBLAS pthread recipe and enabled runtime CPU dispatch to avoid generic ARMv8 kernels on AWS Graviton4 and Neoverse-V2 ([#52129](https://github.com/milvus-io/milvus/pull/52129))
- Strengthened newly generated password hashes by increasing bcrypt cost from 4 to 10, with credential rotation required to replace existing legacy hashes ([#52146](https://github.com/milvus-io/milvus/pull/52146))
- Upgraded cgosymbolizer to prevent processes running as PID 1 from hanging after native faults ([#52300](https://github.com/milvus-io/milvus/pull/52300))
- Preserved original message-pack boundaries for insert and upsert processing while retaining bounded batching for delete-only packs ([#52364](https://github.com/milvus-io/milvus/pull/52364))
- Strengthened access control by enforcing the GetStatistics privilege for partition statistics requests ([#52466](https://github.com/milvus-io/milvus/pull/52466))
- Prevented sensitive credentials and values from appearing in logs and error messages ([#52488](https://github.com/milvus-io/milvus/pull/52488))
- Aligned interim index creation with the target index version ([#52492](https://github.com/milvus-io/milvus/pull/52492))
- Reduced memory allocations and comparison overhead during compaction with a k-way merge implementation ([#52496](https://github.com/milvus-io/milvus/pull/52496))
- Reduced memory overhead for nullable fields by preserving packed validity bitmaps during data access and query execution ([#52576](https://github.com/milvus-io/milvus/pull/52576), [#52627](https://github.com/milvus-io/milvus/pull/52627))
- Improved storage thread pool scaling during task bursts while avoiding unnecessary worker creation when idle capacity was sufficient ([#52718](https://github.com/milvus-io/milvus/pull/52718))
- Moved BM25 function execution before WAL append and improved function runner lifecycle handling while preserving legacy-message compatibility ([#52753](https://github.com/milvus-io/milvus/pull/52753))
- Accelerated recall calculation by approximately 166× in the reported topk=100,000 benchmark by replacing nested loops with a hash set ([#52761](https://github.com/milvus-io/milvus/pull/52761))
- Optimized nullable-field query hot paths with shared validity bitmaps and improved index memory accounting ([#52824](https://github.com/milvus-io/milvus/pull/52824))
- Reduced redundant vector copies in string and JSON query paths and preserved pinned string-view lifetimes ([#52826](https://github.com/milvus-io/milvus/pull/52826))
- Added the X-Milvus-Trace-Id header to REST v1 and v2 responses to correlate requests with server logs ([#52850](https://github.com/milvus-io/milvus/pull/52850))
- Removed the `/expr` runtime introspection endpoint, its web executor, and the associated configuration and expression library dependency to reduce security exposure ([#52912](https://github.com/milvus-io/milvus/pull/52912))
- Improved synchronization between Sonic JIT registration and Go plugin loading and adjusted linker flags for Go 1.26 compatibility in CPU and GPU builds ([#52919](https://github.com/milvus-io/milvus/pull/52919))

### Bug fixes

- Fixed an issue where a standby MixCoord could exit after promotion because of an invalid etcd authentication token ([#51926](https://github.com/milvus-io/milvus/pull/51926))
- Fixed an issue where standalone shutdown could hang while waiting for data migration, with a configurable migration timeout defaulting to 10 seconds ([#52026](https://github.com/milvus-io/milvus/pull/52026))
- Fixed an issue where sealed segment balancing stopped progressing with Streaming Service enabled ([#52148](https://github.com/milvus-io/milvus/pull/52148), [#52168](https://github.com/milvus-io/milvus/pull/52168))
- Fixed an issue where REST v2 hybrid searches ignored partitionNames and searched the entire collection ([#52183](https://github.com/milvus-io/milvus/pull/52183))
- Fixed an issue where searches, queries, and statistics requests could be routed to the previous collection after an alias was repointed ([#52334](https://github.com/milvus-io/milvus/pull/52334))
- Fixed issues with ArrayOfVector and timezone-aware searches, optimized struct-array Parquet imports, and improved garbage collection and segment release reliability ([#52455](https://github.com/milvus-io/milvus/pull/52455))
- Fixed out-of-range errors when highlighting nullable or dynamic text fields and added configurable backoff for import write retries ([#52456](https://github.com/milvus-io/milvus/pull/52456))
- Fixed an issue where Milvus 2.6 accepted the unsupported Text data type ([#52485](https://github.com/milvus-io/milvus/pull/52485))
- Fixed an issue where newly built encrypted V3 packed scalar and text-match indexes could not be decrypted or loaded ([#52508](https://github.com/milvus-io/milvus/pull/52508), [#52516](https://github.com/milvus-io/milvus/pull/52516), [#52560](https://github.com/milvus-io/milvus/pull/52560))
- Fixed missing results in grouped vector searches after deletions and reinserts left leading chunks empty ([#52663](https://github.com/milvus-io/milvus/pull/52663))
- Fixed an issue where streaming gRPC requests could bypass authentication on the external proxy port ([#52858](https://github.com/milvus-io/milvus/pull/52858))

## v2.6.22

Release date: August 4, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.22         | 2.6.17             | 2.6.17              | 2.6.22           | 2.6.22         |

We are excited to announce the release of Milvus v2.6.22! This release improves QueryNode efficiency, coordinator reliability, storage compaction, and GIS query performance. It also fixes GIS and JSON query accuracy issues, encrypted-storage access failures, and monitoring compatibility regressions.

### Improvements

- Reduced redundant bulk-delete replay and timestamp-column pinning during delete application in QueryNode ([#51754](https://github.com/milvus-io/milvus/pull/51754))
- Improved MixCoord shutdown ordering by retaining its shared etcd session until all child coordinators stopped ([#51771](https://github.com/milvus-io/milvus/pull/51771))
- Reduced QueryNode distribution report payloads by sending incremental segment and channel updates to QueryCoord ([#51881](https://github.com/milvus-io/milvus/pull/51881))
- Improved DataNode and QueryNode efficiency by reusing precomputed BM25 function outputs while preserving BM25 statistics collection ([#51927](https://github.com/milvus-io/milvus/pull/51927))
- Improved DataCoord compaction by enabling storage-version compaction by default ([#51946](https://github.com/milvus-io/milvus/pull/51946))
- Optimized GIS queries by enabling split and fusion optimization by default, reducing query latency by up to 9.31x in measured cases ([#52009](https://github.com/milvus-io/milvus/pull/52009))

### Bug fixes

- Fixed incorrect GIS filtering and boost rescore results for queries using offset input, large segments, or growing segments ([#50751](https://github.com/milvus-io/milvus/pull/50751), [#51487](https://github.com/milvus-io/milvus/pull/51487))
- Fixed incorrect JSON query results and integer precision loss in mixed-type IN, NOT IN, and combined filter expressions ([#51556](https://github.com/milvus-io/milvus/pull/51556), [#51627](https://github.com/milvus-io/milvus/pull/51627))
- Fixed RESTful v2 Function DDL requests continuing to execute after parameter validation failed ([#51699](https://github.com/milvus-io/milvus/pull/51699))
- Fixed stats and compaction text-index builds failing to access encrypted storage because worker tasks lacked cipher context ([#51759](https://github.com/milvus-io/milvus/pull/51759))
- Fixed geometry queries on growing segments failing when visible rows spanned multiple chunks ([#51882](https://github.com/milvus-io/milvus/pull/51882))
- Fixed changed Proxy metric status labels causing existing dashboards and alerts to stop matching failed or rejected requests ([#51909](https://github.com/milvus-io/milvus/pull/51909))

## v2.6.21

Release date: July 28, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.21         | 2.6.17             | 2.6.17              | 2.6.22           | 2.6.21         |

We are excited to announce the release of Milvus v2.6.21! This release improves task scheduling, concurrent future registration, and policy listing efficiency. It also strengthens query readiness, WAL switching, index reconstruction, compaction resilience, and GPU CAGRA search correctness.

### Improvements

- Improved concurrent future registration scalability by sharding the active future manager and increasing its registration buffer ([#50900](https://github.com/milvus-io/milvus/pull/50900))
- Improved load balancing for import, compaction, index, and statistics tasks across DataNodes by selecting the least-loaded node during scheduling ([#51101](https://github.com/milvus-io/milvus/pull/51101))
- Reduced redundant grantee scans when listing policies containing legacy grants ([#51422](https://github.com/milvus-io/milvus/pull/51422))

### Bug fixes

- Fixed an issue where single-field `group_by_fields` search parameters were silently ignored, allowing unsupported BinaryVector group-by searches to return ordinary top-k results ([#51159](https://github.com/milvus-io/milvus/pull/51159))
- Fixed an issue where collections could be reported as load-ready before their delegators were able to serve queries ([#51298](https://github.com/milvus-io/milvus/pull/51298))
- Fixed an issue where Milvus could continue using a stale message queue type after switching WAL backends ([#51552](https://github.com/milvus-io/milvus/pull/51552))
- Fixed text index reconstruction failures for nullable VARCHAR fields when rebuilding from scalar index data ([#51630](https://github.com/milvus-io/milvus/pull/51630))
- Fixed an issue where DataNode could crash and enter CrashLoopBackOff when sort compaction encountered a missing binlog object ([#51685](https://github.com/milvus-io/milvus/pull/51685))
- Fixed an issue where QueryNode could crash while releasing segments if the target worker was unavailable ([#51701](https://github.com/milvus-io/milvus/pull/51701))
- Fixed incorrect cosine normalization for INT8 vectors in GPU CAGRA searches by upgrading Knowhere to v2.6.18 ([#51766](https://github.com/milvus-io/milvus/pull/51766))

## v2.6.20

Release date: July 14, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.20         | 2.6.16             | 2.6.17              | 2.6.22           | 2.6.20         |

We are excited to announce the release of Milvus v2.6.20! This release improves query scheduling and batching, index loading, filtering performance, streaming rebalancing, and observability. It also resolves correctness and reliability issues across JSON filtering, streaming recovery, text indexing, analyzer configuration, and GPU_CAGRA operations.

### Improvements

- Added named C++ thread-pool activity metrics and Grafana monitoring ([#50299](https://github.com/milvus-io/milvus/pull/50299))
- Improved QueryCoord scheduling by decoupling task dispatch from distribution polling to allow independent scheduling intervals ([#50774](https://github.com/milvus-io/milvus/pull/50774), [#50777](https://github.com/milvus-io/milvus/pull/50777))
- Improved QueryNode query batching by increasing the default NQ grouping limits for larger merged query batches ([#50859](https://github.com/milvus-io/milvus/pull/50859), [#50898](https://github.com/milvus-io/milvus/pull/50898))
- Improved index-loading resilience by safely completing pending range reads after partial failures ([#50937](https://github.com/milvus-io/milvus/pull/50937))
- Optimized VARCHAR primary-key population when loading sealed segments ([#51063](https://github.com/milvus-io/milvus/pull/51063))
- Improved filter execution performance by skipping null-bitmap processing for all-valid results ([#51067](https://github.com/milvus-io/milvus/pull/51067))
- Improved channel balancing by enabling the channel-level score balancer by default and introducing a safer default threshold for channel-exclusive mode ([#51132](https://github.com/milvus-io/milvus/pull/51132))
- Improved streaming rebalancing to trigger immediately when the primary resource group configuration changed ([#51147](https://github.com/milvus-io/milvus/pull/51147))
- Upgraded Knowhere to v2.6.17 to prevent GPU_CAGRA operations from failing with bad_optional_access under the default ef configuration ([#51209](https://github.com/milvus-io/milvus/pull/51209))

### Bug fixes

- Fixed incorrect JSON path filter results for missing, null, or type-mismatched values ([#50722](https://github.com/milvus-io/milvus/pull/50722), [#50723](https://github.com/milvus-io/milvus/pull/50723))
- Fixed an issue where Marisa string indexes could fail to upload or load when the local temporary directory was missing ([#50772](https://github.com/milvus-io/milvus/pull/50772))
- Fixed an issue where stale streaming writes could retry indefinitely after their target collection or partition was dropped ([#50849](https://github.com/milvus-io/milvus/pull/50849), [#50895](https://github.com/milvus-io/milvus/pull/50895))
- Fixed an issue where cluster-level load configuration could override user-specified collection replica settings without force override enabled ([#50860](https://github.com/milvus-io/milvus/pull/50860))
- Fixed an issue where analyzer runtime settings and YAML updates were not applied to the Rust analyzer layer ([#50998](https://github.com/milvus-io/milvus/pull/50998))
- Fixed an issue where StorageV2 text index builds could use incorrect paths for existing segment insert logs ([#51002](https://github.com/milvus-io/milvus/pull/51002))
- Fixed an issue where DumpMessages omitted transaction data messages and produced incomplete exports ([#51102](https://github.com/milvus-io/milvus/pull/51102))
- Fixed an issue where ARRAY containment expressions could return incorrect results for float literals ([#51130](https://github.com/milvus-io/milvus/pull/51130))
- Fixed an issue where filters on missing nested JSON values, failed JSON casts, or out-of-range array elements could return incorrect results instead of UNKNOWN ([#51135](https://github.com/milvus-io/milvus/pull/51135))
- Fixed an issue where streaming recovery could omit physical channels recorded in collection metadata and leave required WAL topics unavailable after startup ([#51144](https://github.com/milvus-io/milvus/pull/51144))

## v2.6.19

Release date: July 1, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.19         | 2.6.16             | 2.6.17              | 2.6.22           | 2.6.19         |

We are excited to announce the release of Milvus v2.6.19! This release improves text indexing, JSON handling, GPU runtime compatibility, RBAC metadata, and search result serialization. It also fixes correctness and stability issues across WAL recovery, scalar expressions, nullable fields, ArrayOfVector, group-by search, and DataCoord GC.

### Improvements

- Added configurable concurrency for function runner text tokenization ([#50115](https://github.com/milvus-io/milvus/pull/50115))
- Improved mix compaction by building text indexes inline to avoid slow QueryNode fallback index creation ([#50160](https://github.com/milvus-io/milvus/pull/50160))
- Upgraded GPU Docker images to CUDA 12.9.1 for Ubuntu 22.04 builds and runtime ([#50250](https://github.com/milvus-io/milvus/pull/50250))
- Added a configuration option for maximum array capacity ([#50265](https://github.com/milvus-io/milvus/pull/50265))
- Improved S3 PutObject compatibility with OpenSSL FIPS mode by forcing CRC32C checksums ([#50360](https://github.com/milvus-io/milvus/pull/50360), [#50477](https://github.com/milvus-io/milvus/pull/50477))
- Added RBAC role description support across clients, APIs, and role metadata ([#50526](https://github.com/milvus-io/milvus/pull/50526), [#50535](https://github.com/milvus-io/milvus/pull/50535))
- Improved error handling by standardizing on merr with system and input error classification across Milvus ([#50545](https://github.com/milvus-io/milvus/pull/50545))
- Optimized null predicate evaluation for sealed chunked fields ([#50586](https://github.com/milvus-io/milvus/pull/50586))
- Improved JSON field handling by enabling JSON shredding by default ([#50706](https://github.com/milvus-io/milvus/pull/50706))
- Reduced search result serialization overhead by adding an optional zero-copy path for passing search results ([#50713](https://github.com/milvus-io/milvus/pull/50713), [#50756](https://github.com/milvus-io/milvus/pull/50756))

### Bug fixes

- Fixed an issue where RBAC grantee identifiers could collide due to truncated ID hashes ([#50236](https://github.com/milvus-io/milvus/pull/50236))
- Fixed an issue where Kafka and RMQ WAL recovery could fail to restore checkpoints with negative sentinel message IDs ([#50242](https://github.com/milvus-io/milvus/pull/50242))
- Fixed an issue where scalar-index-backed expression queries could return incorrect results due to cursor misalignment ([#50266](https://github.com/milvus-io/milvus/pull/50266))
- Fixed an issue where CPU-adapted GPU CAGRA indexes could still require GPU resources during loading ([#50385](https://github.com/milvus-io/milvus/pull/50385))
- Fixed an issue where ST_WITHIN queries on nullable GEOMETRY fields could crash standalone during concurrent schema evolution ([#50437](https://github.com/milvus-io/milvus/pull/50437))
- Fixed an issue where AlterCollection could reject requests due to unchanged collection descriptions ([#50502](https://github.com/milvus-io/milvus/pull/50502), [#50539](https://github.com/milvus-io/milvus/pull/50539))
- Fixed an issue where describe_user could return empty ghost role names after repeated grant and revoke operations ([#50544](https://github.com/milvus-io/milvus/pull/50544))
- Fixed an issue where DataCoord garbage collection could incorrectly delete text stats files that already stored full paths ([#50599](https://github.com/milvus-io/milvus/pull/50599), [#50629](https://github.com/milvus-io/milvus/pull/50629))
- Fixed an issue where invalid StructArray vector dimensions or element counts could be accepted ([#50601](https://github.com/milvus-io/milvus/pull/50601))
- Fixed an issue where group-by search could return duplicate or mismatched group values when results had tied scores ([#50621](https://github.com/milvus-io/milvus/pull/50621))
- Fixed an issue where queries using nullable fields could return incorrect results after expression rewriting ([#50627](https://github.com/milvus-io/milvus/pull/50627))
- Fixed an issue where importing ArrayOfVector float64 data from Parquet could fail or parse vector values incorrectly ([#50635](https://github.com/milvus-io/milvus/pull/50635))
- Fixed an issue where highlighted search results could become misaligned for nullable or empty string fields ([#50637](https://github.com/milvus-io/milvus/pull/50637))
- Fixed an issue where ArrayOfVector EmbList indexes could be built with insufficient rows or vectors ([#50727](https://github.com/milvus-io/milvus/pull/50727), [#50765](https://github.com/milvus-io/milvus/pull/50765))

## v2.6.18

Release date: June 5, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.18         | 2.6.15             | 2.6.17              | 2.6.20           | 2.6.18         |

We are excited to announce the release of Milvus v2.6.18! This release adds element-level search on Struct fields and nullable vector support, improves QueryNode and QueryCoord scheduling and stability under heavy load, and brings HTTP/2 to the Proxy REST server. It also fixes numerous correctness and stability issues across import, schema evolution, indexing, compaction, and metadata handling.

### Features

#### Nullable vector

Vector fields can now be declared nullable, so you can insert entities whose embedding is missing or not yet generated without filling in a placeholder. NULL vectors take no extra storage and are skipped automatically during search. For more information, refer to [Nullable Fields](nullable-and-default.md).

#### Element-level search on Struct fields

You can now run vector search on Struct Array fields at the granularity of individual elements instead of the whole row, with each result reporting the matched element's offset within the array. This lets a query retrieve the specific element that best matches rather than scoring the row as a whole. For more information, refer to [Vector search in a StructArray field](array-of-structs.md#Vector-search-in-a-StructArray-field).

### Improvements

- Added support for importing Arrow FixedSizeList data from Parquet into non-nullable array and dense vector fields ([#49870](https://github.com/milvus-io/milvus/pull/49870))
- Improved QueryNode read-task scheduling and recovery behavior under heavy load with deadline-aware admission, cleanup, grouping, and metrics ([#49900](https://github.com/milvus-io/milvus/pull/49900), [#49926](https://github.com/milvus-io/milvus/pull/49926))
- Added HTTP/2 support for the proxy REST server, including h2c and ALPN-based TLS listeners ([#49964](https://github.com/milvus-io/milvus/pull/49964))
- Extended Arrow IO thread pool configuration to DataNode to improve compaction and import throughput ([#50100](https://github.com/milvus-io/milvus/pull/50100))
- Limited QueryNode delegator post-load concurrency to reduce CPU spikes during segment loading ([#49769](https://github.com/milvus-io/milvus/pull/49769))
- Optimized QueryCoord collection filtering in ChannelDistManager and reduced temporary allocations in distribution lookups ([#49927](https://github.com/milvus-io/milvus/pull/49927))
- Upgraded the Pulsar Go client to v0.19.0 and replaced pulsarctl admin usage with pulsaradmin ([#49948](https://github.com/milvus-io/milvus/pull/49948))
- Optimized ReplicaManager locking to reduce cross-collection contention in QueryCoord ([#49950](https://github.com/milvus-io/milvus/pull/49950), [#49956](https://github.com/milvus-io/milvus/pull/49956))
- Improved REST timeout handling to safely discard late handler writes after request timeouts ([#50006](https://github.com/milvus-io/milvus/pull/50006))
- Optimized garbage collection for dropped segment index files and metadata ([#50172](https://github.com/milvus-io/milvus/pull/50172))

### Bug fixes

- Fixed an issue where using unsupported field types as clustering keys could cause node panics ([#48263](https://github.com/milvus-io/milvus/pull/48263))
- Fixed an issue where the stored_index_files_size metric included inactive index files ([#49380](https://github.com/milvus-io/milvus/pull/49380))
- Fixed an issue where preempted writers could skip segment IDs by upgrading Woodpecker to v0.1.13-hotfix ([#49670](https://github.com/milvus-io/milvus/pull/49670))
- Fixed an issue where requery requests were not pinned to the preferred replica ([#49830](https://github.com/milvus-io/milvus/pull/49830))
- Fixed an issue where bulk imports could fail when file readers encountered a premature EOF ([#49867](https://github.com/milvus-io/milvus/pull/49867))
- Fixed an issue where partial updates could drop dynamic field data after schema evolution ([#49913](https://github.com/milvus-io/milvus/pull/49913))
- Fixed an issue where sealed segments could load incorrectly when non-nullable vector field data was missing ([#49918](https://github.com/milvus-io/milvus/pull/49918))
- Fixed an issue where schema reopen could leave stale indexing references and cause indexing failures or crashes ([#49935](https://github.com/milvus-io/milvus/pull/49935), [#49937](https://github.com/milvus-io/milvus/pull/49937))
- Fixed an issue where dropping a collection in streaming mode could follow an incorrect cleanup order ([#49962](https://github.com/milvus-io/milvus/pull/49962))
- Fixed an issue where BM25 sparse vector function outputs were incorrectly treated as loadable raw field data ([#49975](https://github.com/milvus-io/milvus/pull/49975))
- Fixed an issue where QueryCoord could build query targets from dropped channel checkpoints ([#50026](https://github.com/milvus-io/milvus/pull/50026))
- Fixed an issue where transient object storage failures could cause delta log writes in sync tasks to fail without retrying ([#50030](https://github.com/milvus-io/milvus/pull/50030))
- Fixed an issue where retried import tasks could leave stale row counts and cause sort compaction failures ([#50070](https://github.com/milvus-io/milvus/pull/50070))
- Fixed an issue where forced segment assignment could be incorrectly limited by the balance batch size ([#50152](https://github.com/milvus-io/milvus/pull/50152))
- Fixed an issue where target-size manual compaction could select ineligible segments ([#50159](https://github.com/milvus-io/milvus/pull/50159))
- Fixed an issue where replicated AlterLoadConfig operations could keep retrying after a channel was dropped and block metadata cleanup ([#50162](https://github.com/milvus-io/milvus/pull/50162))
- Fixed an issue where sliced indexes could load incorrect sidecar files and affect indexed query behavior ([#50167](https://github.com/milvus-io/milvus/pull/50167))
- Fixed an issue where ST_DWITHIN could panic when validating non-POINT WKT input ([#50205](https://github.com/milvus-io/milvus/pull/50205))

## v2.6.17

Release date: May 22, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.17         | 2.6.14             | 2.6.14              | 2.6.20           | 2.6.4          |

We are excited to announce the release of Milvus v2.6.17! This release introduces Array field partial update operators, improves load/search isolation, and resolves several stability and query routing issues.

### Improvements

- Added [`ARRAY_APPEND` and `ARRAY_REMOVE` partial update operators](upsert-entities.md#Upsert-ARRAY-fields-with-partial-update-operators) for Array fields, exposed through both gRPC and REST upsert APIs ([#49328](https://github.com/milvus-io/milvus/pull/49328), [#49724](https://github.com/milvus-io/milvus/pull/49724))
- Improved load/search isolation by using separate C++ executor pools and converting SegmentLoad and ReopenSegment to async futures with proper context cancellation ([#49764](https://github.com/milvus-io/milvus/pull/49764))

### Bug fixes

- Fixed an issue where filter expression templates could not be used with string field predicates ([#49703](https://github.com/milvus-io/milvus/pull/49703))
- Fixed an issue where stale segment distribution updates after delegator close could corrupt query routing ([#49727](https://github.com/milvus-io/milvus/pull/49727))
- Fixed an issue where releasing a collection could leave stale replica state due to premature metadata cleanup in QueryCoord ([#49730](https://github.com/milvus-io/milvus/pull/49730))
- Fixed an issue where transient shard errors caused replicas to be blacklisted, leading to unnecessary query failures and degraded availability ([#49740](https://github.com/milvus-io/milvus/pull/49740), [#49776](https://github.com/milvus-io/milvus/pull/49776))
- Fixed missing GetReplicateConfiguration RPC forwarding in the proxy service ([#49810](https://github.com/milvus-io/milvus/pull/49810))
- Fixed a potential use-after-free crash when closing the packed writer multiple times or during compaction cleanup paths ([#49816](https://github.com/milvus-io/milvus/pull/49816))

## v2.6.16

Release date: May 14, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.16         | 2.6.13             | 2.6.14              | 2.6.19           | 2.6.4          |

We are excited to announce the release of Milvus v2.6.16! This release delivers major stability and performance improvements across L0 compaction, streaming node resource isolation, and proxy query failover, along with critical fixes for delete consistency, replica scaling, and rolling upgrade scenarios.

### Improvements

- Increased the default L0 compaction deltalog max count from 30 to 1000 to reduce compaction backlog under high-delete workloads ([#47214](https://github.com/milvus-io/milvus/pull/47214), [#49122](https://github.com/milvus-io/milvus/pull/49122))
- Introduced streaming node resource group isolation, allowing replicas to be assigned strictly within their configured resource groups, plus a new RESTful config inspection endpoint ([#48632](https://github.com/milvus-io/milvus/pull/48632))
- Rewrote sync manager's key lock dispatcher with per-key FIFO queues and semaphore backpressure for non-blocking submission and graceful shutdown ([#49101](https://github.com/milvus-io/milvus/pull/49101))
- Added fast-fail retry capping and delegator stall detection so proxy queries failover to a healthy QueryNode immediately instead of burning the full backoff budget on a dead node ([#49103](https://github.com/milvus-io/milvus/pull/49103))
- Allowed simultaneous pchannel increase and cluster/topology changes in replication config validation ([#49214](https://github.com/milvus-io/milvus/pull/49214))
- Reduced proxy tail latency and memory pressure during traffic storms by fast-failing Enqueue before TSO/ID allocation and using a non-blocking edge-triggered task notifier ([#49259](https://github.com/milvus-io/milvus/pull/49259))
- Added a `$partial_update` field to the proxy access log for Upsert requests, exposing both explicit and implicitly promoted partial-update flags ([#49361](https://github.com/milvus-io/milvus/pull/49361))
- Accelerated `TermExpr IN` evaluation with a SIMD (AVX2/AVX512) batch filter, significantly improving query performance for `IN` predicates ([#49427](https://github.com/milvus-io/milvus/pull/49427))
- Bumped Go SDK to v2.6.4 with full struct-array support (vector sub-fields, EmbeddingList search, schema validation), gRPC authority configuration, and preserved default gRPC dial options when custom DialOptions are provided ([#49443](https://github.com/milvus-io/milvus/pull/49443))
- Upgraded lz4_flex to 0.11.6 in the Tantivy binding to remediate CVE-2026-32829 ([#49507](https://github.com/milvus-io/milvus/pull/49507))
- Bypassed Knowhere search-pool scheduling for vector iterators to reduce per-Next overhead in iterator-heavy group-by search paths ([#49547](https://github.com/milvus-io/milvus/pull/49547))
- Added a cuVS-backed GPU path for building DiskANN indexes in Knowhere ([#1617](https://github.com/zilliztech/knowhere/pull/1617))
- Exposed Arrow IO thread pool capacity as a refreshable paramtable knob to relieve HIGH-pool stalls under heavy storage v2 read load ([#49554](https://github.com/milvus-io/milvus/pull/49554), [#49561](https://github.com/milvus-io/milvus/pull/49561))
- Parallelized text match index loading on QueryNode to speed up segment load for collections with text indexes ([#49608](https://github.com/milvus-io/milvus/pull/49608))
- Bumped milvus-storage to fix non-contiguous I/O issues when reading row groups ([#49613](https://github.com/milvus-io/milvus/pull/49613))
- Sealed growing segments under L0 compaction pressure to avoid prolonged write blocking ([#49688](https://github.com/milvus-io/milvus/pull/49688))

### Bug fixes

- Fixed silent delete loss caused by L0 compaction missing target segments due to inherited incorrect positions from imported data, and corrected DmlPosition aggregation in mix/clustering compaction ([#47154](https://github.com/milvus-io/milvus/pull/47154), [#47187](https://github.com/milvus-io/milvus/pull/47187), [#48910](https://github.com/milvus-io/milvus/pull/48910))
- Fixed an issue where collections with inverted indexes failed to load due to incorrect handling of sliced index files ([#48542](https://github.com/milvus-io/milvus/pull/48542))
- Fixed an issue where queries on nullable array fields with bitmap indexes could return incorrect results due to missing null value persistence ([#49073](https://github.com/milvus-io/milvus/pull/49073))
- Fixed an issue where queries using NOT over templated expressions (e.g. `not (field in {vals})`) returned wrong results or triggered QueryNode assertion failures ([#49184](https://github.com/milvus-io/milvus/pull/49184))
- Made config writes synchronously visible in the same process and ensured QueryCoord compliance reports Ready only after leaked segments/channels are released, preventing premature node termination during scale-down ([#49212](https://github.com/milvus-io/milvus/pull/49212))
- Fixed an issue where L0 deltas could be incorrectly skipped, causing stale or incorrect query results ([#49228](https://github.com/milvus-io/milvus/pull/49228))
- Fixed an internal error when using IS NULL / IS NOT NULL with ARRAY element access; the expression is now rejected at parse time with a clear validation error ([#49244](https://github.com/milvus-io/milvus/pull/49244))
- Fixed built-in RBAC privilege groups drifting from defaults by no longer shipping them in milvus.yaml; runtime now falls through to in-code constants when not explicitly overridden ([#49276](https://github.com/milvus-io/milvus/pull/49276))
- Fixed a collection-wide query outage triggered by replica-count changes; QueryCoord now honors withUnserviceableShards so the proxy can route through serviceable leaders while the new replica is loading ([#49305](https://github.com/milvus-io/milvus/pull/49305), [#49311](https://github.com/milvus-io/milvus/pull/49311))
- Fixed insert starvation that could occur when sync futures were blocked during write buffer eviction ([#49331](https://github.com/milvus-io/milvus/pull/49331))
- Fixed an issue where schema fields like EnableNamespace were silently dropped during DDL broadcasts from rootcoord, causing downstream components to see zero values after any DDL operation ([#49364](https://github.com/milvus-io/milvus/pull/49364))
- Improved L0 compaction to fast-finish when no matching L1/L2 segments are found ([#49376](https://github.com/milvus-io/milvus/pull/49376))
- Fixed expression rewriter to honor the disabled expression optimization config ([#49430](https://github.com/milvus-io/milvus/pull/49430))
- Fixed an issue where segment reopen tasks could stall in QueryCoord by routing them through the existing load segment dispatch path ([#49466](https://github.com/milvus-io/milvus/pull/49466))
- Fixed an issue where collection alias lookups missed the proxy meta cache, causing unnecessary metadata fetches ([#49513](https://github.com/milvus-io/milvus/pull/49513), [#49548](https://github.com/milvus-io/milvus/pull/49548))
- Fixed streaming node resource group handling during rolling upgrades so replicas remain correctly assigned when old and new nodes coexist ([#49552](https://github.com/milvus-io/milvus/pull/49552))
- Fixed a memory leak that occurred when search requests failed validation after placeholder parsing succeeded ([#49612](https://github.com/milvus-io/milvus/pull/49612))
- Fixed an issue where node shutdown could hang indefinitely when WAL release was blocked ([#49625](https://github.com/milvus-io/milvus/pull/49625))
- Fixed query visibility issues during rolling upgrades for streaming resource groups ([#49629](https://github.com/milvus-io/milvus/pull/49629))
- Improved WAL recovery to fail fast on timetick append errors instead of hanging ([#49636](https://github.com/milvus-io/milvus/pull/49636))
- Fixed JSON stats index build failure when binlogs were missing ([#49673](https://github.com/milvus-io/milvus/pull/49673))
- Fixed vector index version resolution during rolling upgrades when QueryNodes did not report MaximumIndexVersion ([#49675](https://github.com/milvus-io/milvus/pull/49675))

## v2.6.15

Release date: April 24, 2026

| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.15         | 2.6.12             | 2.6.13              | 2.6.18           | 2.6.1          |

We are excited to announce the release of Milvus v2.6.15! This release delivers meaningful performance and observability improvements across search, query, and storage paths, along with critical fixes for index correctness, RBAC backup/restore, and cross-version upgrade compatibility.

### Improvements

- Removed the unused SuffixSnapshot time-travel layer from RootCoord metadata storage, simplifying the catalog and eliminating orphaned snapshot keys ([#48638](https://github.com/milvus-io/milvus/pull/48638))
- Improved latency metrics precision by switching from milliseconds to microseconds, preserving sub-millisecond resolution for insert, delete, query, search, and upsert paths ([#48653](https://github.com/milvus-io/milvus/pull/48653))
- Separated metrics for internal upsert/delete requery operations from user-initiated queries, enabling more accurate monitoring of user-facing query performance ([#48708](https://github.com/milvus-io/milvus/pull/48708))
- Upgraded go-jose/v4 to v4.1.4 and gnupg in GPU image to fix CVE-2026-34986 and CVE-2025-68973 ([#48806](https://github.com/milvus-io/milvus/pull/48806))
- Reduced remote IO syscalls during BM25 IDF preload by buffering the storage reader in streamOneFile ([#48845](https://github.com/milvus-io/milvus/pull/48845), [#48846](https://github.com/milvus-io/milvus/pull/48846))
- Added a querycoord configuration to force-override segment load task priority ([#48861](https://github.com/milvus-io/milvus/pull/48861))
- Reduced unnecessary FillEntryData calls during search result refresh to lower reduce-stage overhead ([#49017](https://github.com/milvus-io/milvus/pull/49017))
- Added common.searchRequeryPolicy parameter to control the requery stage in regular search ([#49022](https://github.com/milvus-io/milvus/pull/49022))
- Added delegator-side segment pruning via PK predicate hints and removed expensive proto String() calls in PK filter building ([#49040](https://github.com/milvus-io/milvus/pull/49040))

### Bug fixes

- Fixed binlog import reliability by adding denylist-based retry to WalkWithPrefix, improving resilience against transient object storage failures ([#48673](https://github.com/milvus-io/milvus/pull/48673))
- Fixed a severe LIKE prefix-match performance regression on Marisa trie string indexes, which had been falling back to O(n) brute-force scan instead of using efficient predictive search ([#48688](https://github.com/milvus-io/milvus/pull/48688))
- Fixed duplicate invocation and missing retry in streaming coordinator's force promote broadcast fix path, ensuring reliable recovery of incomplete broadcasts ([#48712](https://github.com/milvus-io/milvus/pull/48712))
- Fixed a race in QueryCoord task scheduling that could cancel in-flight LoadSegments RPCs with a misleading context-canceled error when the QueryNode reported the segment via heartbeat before the RPC returned ([#48723](https://github.com/milvus-io/milvus/pull/48723))
- Fixed an issue where mistyped query_mode property keys and values (e.g. LARGE_TOPK, QUERY_MODE) were silently accepted instead of returning a clear error ([#48826](https://github.com/milvus-io/milvus/pull/48826))
- Fixed offset corruption between Milvus and Knowhere that could cause incorrect query results on disk indexes ([#48837](https://github.com/milvus-io/milvus/pull/48837))
- Fixed potential crashes when cancelling background segment loads, and corrected tieredStorage.loadingTimeoutMs default that caused tiered storage loads to fail immediately ([#48880](https://github.com/milvus-io/milvus/pull/48880))
- Fixed insert/upsert failures on collections created in 2.5 with dynamic field enabled after upgrading to 2.6 ([#48977](https://github.com/milvus-io/milvus/pull/48977))
- Fixed wildcard privileges being lost or rejected during RBAC backup and restore ([#49010](https://github.com/milvus-io/milvus/pull/49010))
- Fixed inaccurate field data size estimation for ArrayOfVector fields during index building ([#49018](https://github.com/milvus-io/milvus/pull/49018))

## v2.6.14

Release date: April 7, 2026


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.14         | 2.6.11             | 2.6.13              | 2.6.17           | 2.6.1          |


We are excited to announce the release of Milvus v2.6.14! This release focuses on stability and performance, delivering faster MixCoord recovery, optimized search and query filter performance, and over 20 bug fixes addressing crashes, OOM issues, and data correctness problems.

### Improvements

- Reduced MixCoord recovery time by parallelizing startup phases including sub-meta loading, index reload, and batch etcd operations ([47849](https://github.com/milvus-io/milvus/pull/47849))
- Replaced proto.Clone with shallow copy for query request fanout to reduce memory allocations and improve query performance ([48083](https://github.com/milvus-io/milvus/pull/48083))
- Upgraded Go to 1.25.8 to address CVE-2025-68121 (CRITICAL), CVE-2026-27142 (HIGH), and CVE-2026-25679 (HIGH) ([48287](https://github.com/milvus-io/milvus/pull/48287))
- Switched import retry strategy from allowlist to denylist, improving resilience against transient errors during data import ([48319](https://github.com/milvus-io/milvus/pull/48319))
- Made thread pool max threads size configurable via `common.threadCoreCoefficient.maxThreadsSize` with dynamic update support ([48385](https://github.com/milvus-io/milvus/pull/48385))
- Refactored import workflow to align with DDL/DCL pattern by routing through DataCoord RPC instead of cross-service broadcast ([48438](https://github.com/milvus-io/milvus/pull/48438))
- Added force promote support for primary-secondary disaster recovery failover via `UpdateReplicateConfiguration` API ([48452](https://github.com/milvus-io/milvus/pull/48452))
- Added data salvage capability for force failover to recover unpersisted data from failed streaming nodes ([48527](https://github.com/milvus-io/milvus/pull/48527))
- Improved query filter performance with type-aware bidirectional rewriting between `in` and `==` expressions ([48545](https://github.com/milvus-io/milvus/pull/48545))
- Optimized bool IN/NOT IN expressions with proper nullable field handling ([48621](https://github.com/milvus-io/milvus/pull/48621))
- Aligned error mapping across all cloud storage providers (Azure, GCP, MinIO) for consistent retry and error handling behavior ([48693](https://github.com/milvus-io/milvus/pull/48693))
- Optimized unfiltered search on sealed segments with MVCC fast path, hardware popcnt, and redundant bitset operation elimination ([48699](https://github.com/milvus-io/milvus/pull/48699))

### Bug fixes

- Fixed an issue where the task scheduler could only assign one task per node per scheduling cycle, potentially slowing down index building and compaction ([48262](https://github.com/milvus-io/milvus/pull/48262))
- Fixed potential server crash during JSON index cleanup caused by a race condition between background threads and file deletion ([48369](https://github.com/milvus-io/milvus/pull/48369), [48409](https://github.com/milvus-io/milvus/pull/48409))
- Fixed server panic caused by concurrent map access in HTTP proxy when processing requests with timeout middleware enabled ([48394](https://github.com/milvus-io/milvus/pull/48394))
- Fixed OOM on QueryNodes when loading large segments with variable-size fields (ARRAY, JSON, large VARCHAR) by switching to memory-aware batch splitting ([48404](https://github.com/milvus-io/milvus/pull/48404), [48435](https://github.com/milvus-io/milvus/pull/48435))
- Fixed incorrect version string reported by Milvus when both root and Go submodule git tags exist on the same commit ([48421](https://github.com/milvus-io/milvus/pull/48421))
- Fixed an issue where transient storage errors during data flush and binlog import were not retried, causing unnecessary operation failures ([48436](https://github.com/milvus-io/milvus/pull/48436))
- Fixed a crash when using unsupported field types (JSON, Bool, Array, etc.) as clustering keys via the AddCollectionField API ([48437](https://github.com/milvus-io/milvus/pull/48437))
- Fixed potential crashes during index building when encountering IO errors in the Tantivy text index engine ([48454](https://github.com/milvus-io/milvus/pull/48454))
- Fixed an issue where QueryNodes failed to load indexes during rolling upgrades due to target vector index version exceeding the node's supported maximum ([48478](https://github.com/milvus-io/milvus/pull/48478))
- Fixed a potential crash caused by dangling pointers in index loading during async warmup or cache re-population ([48496](https://github.com/milvus-io/milvus/pull/48496))
- Fixed streaming node listing to correctly include frozen nodes in REST API while excluding them from scheduling decisions ([48514](https://github.com/milvus-io/milvus/pull/48514))
- Fixed an issue where data import failed or produced incorrect results when collections contained function output fields ([48516](https://github.com/milvus-io/milvus/pull/48516))
- Fixed loading failure for segments with default-valued GEOMETRY fields ([48556](https://github.com/milvus-io/milvus/pull/48556), [48575](https://github.com/milvus-io/milvus/pull/48575))
- Fixed an issue where all segments appeared unindexed after dropping and recreating indexes, causing stale pre-compaction segments to be loaded ([48559](https://github.com/milvus-io/milvus/pull/48559))
- Fixed streaming balancer hanging indefinitely due to stale session entries persisting after etcd watch reconnection ([48568](https://github.com/milvus-io/milvus/pull/48568))
- Fixed compaction unexpectedly producing v2 format segments when compaction parameters were missing from the request ([48571](https://github.com/milvus-io/milvus/pull/48571), [48596](https://github.com/milvus-io/milvus/pull/48596))
- Fixed GROUP BY queries returning more results than the specified `group_size` when used with nullable fields ([48585](https://github.com/milvus-io/milvus/pull/48585))
- Fixed an issue where range queries on INVERTED indexes returned incorrect results when values involved negative zero (-0.0) ([48625](https://github.com/milvus-io/milvus/pull/48625))
- Fixed potential heap corruption caused by dual jemalloc instances from Arrow's built-in allocator conflicting with the system allocator ([48657](https://github.com/milvus-io/milvus/pull/48657))
- Fixed an issue where LoadBalance could produce misleading errors when streaming node IDs collided with the specified query node IDs ([48664](https://github.com/milvus-io/milvus/pull/48664), [48679](https://github.com/milvus-io/milvus/pull/48679))
- Fixed an issue where search could still fail due to unavailable segments when `partialResultRequiredDataRatio` was set to 0.0 ([48702](https://github.com/milvus-io/milvus/pull/48702))

## v2.6.13

Release date: March 23, 2026


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.13         | 2.6.10             | 2.6.11              | 2.6.16           | 2.6.1          |


### Features

#### Gemini embedding model support ([#48223](https://github.com/milvus-io/milvus/pull/48223))

Added Google Gemini as a built-in text embedding function. Users can now use Gemini embedding models directly in Milvus by configuring a Gemini API key, including the recently released [Gemini Embedding 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-embedding-2/).

For detailed usage, refer to [Google Gemini](google-gemini.md).

### Improvements

- Unified KV path/key conventions across etcd, tikv, and catalog layers with consistent path joining ([#48133](https://github.com/milvus-io/milvus/pull/48133))
- Added query metrics for JSON-related filter expressions to improve observability of JSON field query performance ([#48147](https://github.com/milvus-io/milvus/pull/48147))
- Reduced transient memory allocations in BM25Stats deserialization by eliminating temporary slices ([#48178](https://github.com/milvus-io/milvus/pull/48178))
- Added TruncateCollection method to the Go SDK client for clearing all data in a collection without dropping it ([#48361](https://github.com/milvus-io/milvus/pull/48361))

### Bug fixes

- Fixed an issue where search/query requests with strong consistency timed out during compaction due to tsafe advancement being blocked ([#47987](https://github.com/milvus-io/milvus/pull/47987))
- Fixed an issue where partial upsert with dynamic fields failed with `the length of valid_data of field($meta) is wrong` when the batch contained both existing and new rows ([#48085](https://github.com/milvus-io/milvus/pull/48085))
- Fixed TLS connection failures during internal proxy-to-proxy request forwarding ([#48226](https://github.com/milvus-io/milvus/pull/48226))
- Fixed query failures when using IN combined with != filter expressions that form tautologies ([#48261](https://github.com/milvus-io/milvus/pull/48261))
- Fixed high system load caused by mass concurrent client disconnections during HTTP request handling ([#48270](https://github.com/milvus-io/milvus/pull/48270))
- Fixed an issue where queries could become unavailable during replica scale-up/down due to non-deterministic node-to-replica assignment ([#48277](https://github.com/milvus-io/milvus/pull/48277))
- Fixed HTTP proxy crashes caused by concurrent write race condition in timeout middleware ([#48296](https://github.com/milvus-io/milvus/pull/48296), [#48317](https://github.com/milvus-io/milvus/pull/48317), [#48356](https://github.com/milvus-io/milvus/pull/48356))
- Fixed potential query node crash caused by assertion failure in delete record snapshot handling ([#48302](https://github.com/milvus-io/milvus/pull/48302))
- Fixed storage operation failures when using AK/SK authentication on Aliyun OSS ([#48311](https://github.com/milvus-io/milvus/pull/48311))
- Fixed degraded search performance caused by permanent parameter cache failure leading to goroutine contention on proxy hot paths ([#48313](https://github.com/milvus-io/milvus/pull/48313), [#48326](https://github.com/milvus-io/milvus/pull/48326))
- Fixed QueryCoord deadlock during upgrades when hundreds of channels needed rebalancing by splitting the executor into separate channel and non-channel task pools ([#48351](https://github.com/milvus-io/milvus/pull/48351))
- Fixed an issue where search requests could timeout for 14+ minutes after WAL ownership changes due to unbounded message replay during scanner catchup ([#48391](https://github.com/milvus-io/milvus/pull/48391))

## v2.6.12

Release date: March 17, 2026


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.12         | 2.6.10             | 2.6.11              | 2.6.15           | 2.6.1          |


We are pleased to announce the release of Milvus v2.6.12! This release introduces replication topology inspection and configurable TLS minimum version for object storage. It also delivers significant memory optimizations in segment loading and compaction, along with numerous bug fixes addressing memory leaks, RBAC alias resolution, collection-level rate limiting, and streaming node stability.

### Features

- Added `GetReplicateConfiguration` API for viewing replication topology with redacted tokens ([#47543](https://github.com/milvus-io/milvus/pull/47543))
- Added configurable TLS minimum version (`minio.ssl.tlsMinVersion`) for object storage connections across all supported backends ([#48000](https://github.com/milvus-io/milvus/pull/48000), [#48030](https://github.com/milvus-io/milvus/pull/48030))
- Supported configuring different replica numbers on secondary CDC cluster independently from the primary ([#47914](https://github.com/milvus-io/milvus/pull/47914))
- Allowed pchannel count increase in CDC ReplicateConfiguration to support heterogeneous cluster topologies ([#47917](https://github.com/milvus-io/milvus/pull/47917))
- Added automatic warmup for large tenant collections to reduce cold-start query latency ([#47631](https://github.com/milvus-io/milvus/pull/47631))
- Added user-specified warmup support for RESTful API ([#47825](https://github.com/milvus-io/milvus/pull/47825))

### Improvements

- Added caching layer resource management for streaming node with automatic memory/disk accounting during segment operations ([#47165](https://github.com/milvus-io/milvus/pull/47165))
- Optimized query node segment load speed ([#47424](https://github.com/milvus-io/milvus/pull/47424))
- Optimized MixCoord CPU usage to reduce coordinator overhead ([#47619](https://github.com/milvus-io/milvus/pull/47619))
- Added phase-level timing logs and metrics for sort compaction ([#47674](https://github.com/milvus-io/milvus/pull/47674))
- Refactored cluster-level broadcast mechanism to decouple message package from channel registration lifecycle ([#47807](https://github.com/milvus-io/milvus/pull/47807))
- Added configurable skip list for replicate message types in CDC ([#47910](https://github.com/milvus-io/milvus/pull/47910))
- Included text index memory cost in segment loading memory estimation ([#47963](https://github.com/milvus-io/milvus/pull/47963))
- Added per-cluster TLS configuration support for CDC outbound mTLS connections ([#48023](https://github.com/milvus-io/milvus/pull/48023))
- Bypassed broadcaster for resource group DDL operations on non-primary clusters in streaming replication ([#48034](https://github.com/milvus-io/milvus/pull/48034))
- Bumped OpenTelemetry to v1.40.0 to address CWE-426 untrusted search path vulnerability ([#48059](https://github.com/milvus-io/milvus/pull/48059))

### Bug fixes

- Fixed an issue where collection-level rate limits were not delivered to proxies when set via collection properties ([#46714](https://github.com/milvus-io/milvus/pull/46714), [#48018](https://github.com/milvus-io/milvus/pull/48018))
- Fixed memory accumulation during segment loading by switching to streaming cell-based loading ([#47859](https://github.com/milvus-io/milvus/pull/47859))
- Fixed streaming node crash-loop during WAL replay for dropped collections ([#47887](https://github.com/milvus-io/milvus/pull/47887))
- Fixed memory accumulation in compaction by streaming row groups one at a time ([#47904](https://github.com/milvus-io/milvus/pull/47904))
- Fixed memory leak in broadcaster caused by uncanceled context ([#47912](https://github.com/milvus-io/milvus/pull/47912))
- Fixed an issue where CreateCollection could cause schema loss on crash ([#47972](https://github.com/milvus-io/milvus/pull/47972))
- Fixed crash when inserting non-nullable fields with default values ([#48016](https://github.com/milvus-io/milvus/pull/48016))
- Fixed deadlock when loading V1 segments with more than 16 system field binlog files ([#48037](https://github.com/milvus-io/milvus/pull/48037))
- Fixed partial update failure when dynamic field is enabled but upsert data contains only static fields ([#48044](https://github.com/milvus-io/milvus/pull/48044))
- Fixed RBAC permission checks to resolve collection aliases and added automatic grant cleanup on collection drop/rename ([#48052](https://github.com/milvus-io/milvus/pull/48052), [#48151](https://github.com/milvus-io/milvus/pull/48151))
- Fixed BulkInsert failure by removing interactive coordination between import and L0 compaction ([#48114](https://github.com/milvus-io/milvus/pull/48114))
- Fixed Azure buffered output stream issue ([#48041](https://github.com/milvus-io/milvus/pull/48041))

## v2.6.11

Release date: February 12, 2026


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.11         | 2.6.9              | 2.6.9               | 2.6.13           | 2.6.1          |


We are pleased to announce the release of Milvus 2.6.11! This update continues to enhance query performance and system stability with improvements to filtering execution, segment loading, and Storage V2 I/O pipelining. It also refines geo indexing, reduces memory usage in default-value chunks, and improves developer and build tooling through dependency and test-suite cleanups. This release further fixes several correctness issues across control-channel handling, index building, nullable-expression semantics, and WAL recovery workflows. We recommend all users on the 2.6 branch upgrade to this version for improved reliability and performance.

### Features

- Added a truncate API to remove collection data more efficiently ([#47308](https://github.com/milvus-io/milvus/pull/47308))

### Improvements

- Used `PreparedGeometry` to improve geo index refinement performance ([#47389](https://github.com/milvus-io/milvus/pull/47389))
- Switched the OpenSSL dependency to shared linking ([#47664](https://github.com/milvus-io/milvus/pull/47664))
- Differentiated load priorities by scenario to improve scheduling behavior ([#47594](https://github.com/milvus-io/milvus/pull/47594))
- Upgraded Go to 1.24.12 and updated `gpgv` to address CVEs ([#47562](https://github.com/milvus-io/milvus/pull/47562))
- Reduced memory usage by enabling multi-cell `DefaultValueChunk` layout ([#47166](https://github.com/milvus-io/milvus/pull/47166))
- load-diff based segment loading patches to improve load efficiency ([#47545](https://github.com/milvus-io/milvus/pull/47545))
- Removed redundant bitset count operations during filter execution to reduce CPU overhead ([#47546](https://github.com/milvus-io/milvus/pull/47546))
- Added semantic highlighting support for dynamic fields ([#47464](https://github.com/milvus-io/milvus/pull/47464))
- Reduced unnecessary `PinWrapper` copies in `searchPksWith` to improve query performance ([#47531](https://github.com/milvus-io/milvus/pull/47531))
- Normalized constant-folded boolean expressions to `AlwaysTrueExpr`/`AlwaysFalseExpr` during rewriting for simpler plans ([#47493](https://github.com/milvus-io/milvus/pull/47493))
- Added RESTful `search_by_pk` support ([#47318](https://github.com/milvus-io/milvus/pull/47318))
- Optimized “latest delete snapshot” handling to reduce overhead ([#47409](https://github.com/milvus-io/milvus/pull/47409))
- Added support for user-specified warmup settings ([#47343](https://github.com/milvus-io/milvus/pull/47343))
- Added `LoadWithStrategyAsync` to enable true I/O pipelining in Storage V2 ([#47427](https://github.com/milvus-io/milvus/pull/47427))
- Optimized MixCoord's CPU and memory usage by avoiding redundant calculations in the balance checker ([#47190](https://github.com/milvus-io/milvus/pull/47190))
- Added sparse filtering support in search ([#47447](https://github.com/milvus-io/milvus/pull/47447))
- Reduced memory allocations and copies during data loading ([#47088](https://github.com/milvus-io/milvus/pull/47088))

### Bug fixes

- Fixed an issue where collection metadata could contain an invalid database name ([#47721](https://github.com/milvus-io/milvus/pull/47721))
- Ensured exclusive control-channel messages acquire a global lock in the lock interceptor ([#47678](https://github.com/milvus-io/milvus/pull/47678))
- Fixed channel exclusive mode state loss and vchannel list handling issues ([#47702](https://github.com/milvus-io/milvus/pull/47702))
- Fixed index building to use the correct global offset for `null_offset` in `BuildIndexFromFieldData` ([#47708](https://github.com/milvus-io/milvus/pull/47708))
- Improved v2.5/v2.6 compatibility handling in `SyncTargetVersion` (QueryNode) ([#47693](https://github.com/milvus-io/milvus/pull/47693))
- Handled `broadcastToAll` messages on the control channel in recovery storage ([#47640](https://github.com/milvus-io/milvus/pull/47640))
- Added `warmupKey` to the `CheckParams` filter to make `CreateIndex` idempotent ([#47607](https://github.com/milvus-io/milvus/pull/47607))
- Corrected the default `mmap` value in code ([#47490](https://github.com/milvus-io/milvus/pull/47490))
- Populated `LevelZeroSegmentIDs` in `GetDataVChanPositions` ([#47597](https://github.com/milvus-io/milvus/pull/47597))
- Corrected null handling on `NullExpr`, `ExistsExpr`, and logical operators ([#47519](https://github.com/milvus-io/milvus/pull/47519))
- Removed `segment_loader` pre-reserve logic for warmup fields/indexes to avoid incorrect reservations ([#47463](https://github.com/milvus-io/milvus/pull/47463))
- Updated `log_*` macros to use `{}` placeholders to avoid treating error messages as format strings ([#47485](https://github.com/milvus-io/milvus/pull/47485))
- Fixed bloom filter memory leak when a worker node crashes ([#47451](https://github.com/milvus-io/milvus/pull/47451))
- Used actual data timestamps for imported segment positions ([#47370](https://github.com/milvus-io/milvus/pull/47370))
- Rebuilt WAL messages on each append retry to avoid panics ([#47480](https://github.com/milvus-io/milvus/pull/47480))
- Filled in the log and memory size fields in `TextIndexStats` metadata ([#47476](https://github.com/milvus-io/milvus/pull/47476))
- Reduced the empty timetick filtering interval to improve timetick handling ([#47471](https://github.com/milvus-io/milvus/pull/47471))

## v2.6.10

Release date: February 5, 2026


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.10         | 2.6.8              | 2.6.9               | 2.6.13           | 2.6.1          |


We are pleased to announce the release of Milvus 2.6.10! This update strengthens security controls around KMS key revocation and improves search and storage performance through automatic FP32-to-FP16/BF16 conversion, optimized segment loading, and updated auto-index configurations. This release also fixes a number of stability issues across compaction, query pagination, and recovery workflows. We recommend all users on the 2.6 branch upgrade to this version for improved reliability and performance.

### Improvements

- Added support to stop WAL consumption when a KMS key is revoked ([#47018](https://github.com/milvus-io/milvus/pull/47018))
- Updated the default auto-index configuration for vector fields ([#47388](https://github.com/milvus-io/milvus/pull/47388))
- Disabled storage-version upgrade compaction by default ([#47383](https://github.com/milvus-io/milvus/pull/47383))
- Added automatic FP32-to-FP16/BF16 conversion in search ([#47241](https://github.com/milvus-io/milvus/pull/47241))
- Limited segment load concurrency by submitting loads to the load pool ([#47335](https://github.com/milvus-io/milvus/pull/47335))
- Added the `map_populate` flag for `mmap` to reduce page faults during access ([#47317](https://github.com/milvus-io/milvus/pull/47317))
- Persisted BM25 stats to disk during segment loading to reduce recomputation ([#47232](https://github.com/milvus-io/milvus/pull/47232))
- Added loading timeout and cancellation support for better control of long-running loads ([#47223](https://github.com/milvus-io/milvus/pull/47223))
- Allowed `alter_collection_field()` to update the field description ([#47058](https://github.com/milvus-io/milvus/pull/47058))
- Added a target manager to `ReplicaObserver` initialization ([#47093](https://github.com/milvus-io/milvus/pull/47093))
- Updated the Knowhere version for vector search improvements ([#47109](https://github.com/milvus-io/milvus/pull/47109))
- Added BM25 `search_by_pk` support ([#47012](https://github.com/milvus-io/milvus/pull/47012))
- Extracted assign policy from the balancer and added `StoppingBalancer` ([#47138](https://github.com/milvus-io/milvus/pull/47138))
- Prevented import jobs/tasks from rolling back state unexpectedly ([#47102](https://github.com/milvus-io/milvus/pull/47102))
- Improved slow logs by recording average cost per NQ ([#47086](https://github.com/milvus-io/milvus/pull/47086))

### Bug fixes

- Fixed incorrect group results during pagination of grouped queries ([#47248](https://github.com/milvus-io/milvus/pull/47248))
- Added boundary validation for threadpool resize operations ([#47367](https://github.com/milvus-io/milvus/pull/47367))
- Improved error message handling when the error type is missing ([#47369](https://github.com/milvus-io/milvus/pull/47369))
- Prevented coredumps and improved diagnostics for `PhyReScoresNode` ([#47341](https://github.com/milvus-io/milvus/pull/47341))
- Reverted a compaction change related to “fast finish” when L0 compaction hits zero (L1/L2) ([#47336](https://github.com/milvus-io/milvus/pull/47336))
- Prevented server crashes on division/modulo by zero in filter expressions ([#47306](https://github.com/milvus-io/milvus/pull/47306))
- [Go SDK] Aligned `timestamptz` field type and data format with the server ([#47328](https://github.com/milvus-io/milvus/pull/47328))
- Added authentication to the metrics endpoint when authorization is enabled ([#47278](https://github.com/milvus-io/milvus/pull/47278))
- Updated `milvus_proxy_req_count` metrics for RESTful APIs ([#47239](https://github.com/milvus-io/milvus/pull/47239))
- Submitted `TriggerTypeStorageVersionUpgrade` compaction tasks correctly ([#47234](https://github.com/milvus-io/milvus/pull/47234))
- Allowed empty compaction results ([#47153](https://github.com/milvus-io/milvus/pull/47153))
- Fixed Azure precheck to use a fixed bucket not owned by Milvus ([#47168](https://github.com/milvus-io/milvus/pull/47168))
- Ignored L0 compaction during `PreallocSegmentIDs` checks ([#47189](https://github.com/milvus-io/milvus/pull/47189))
- Fixed compaction fast-finish behavior when L0 compaction hits zero (L1/L2) ([#47187](https://github.com/milvus-io/milvus/pull/47187))
- Removed unnecessary batching to reduce OOM risk ([#47175](https://github.com/milvus-io/milvus/pull/47175))
- Fixed deserialization handling for empty vector arrays ([#47127](https://github.com/milvus-io/milvus/pull/47127))
- Fixed runtime config updates not triggering watchers ([#47161](https://github.com/milvus-io/milvus/pull/47161))
- Unified primary-key handling logic between `deletePreExecute` and `packDeleteMessage` ([#47147](https://github.com/milvus-io/milvus/pull/47147))
- Used user-provided target size in compaction-related logic ([#47115](https://github.com/milvus-io/milvus/pull/47115))

## v2.6.9

Release date: January 16, 2026


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.9          | 2.6.6              | 2.6.9               | 2.6.13           | 2.6.1          |


We are pleased to announce the release of Milvus 2.6.9! This update introduces highlight scores for search results, enhances segment management with support for reopening segments when data or schema changes occur, and improves storage version handling. Key improvements include better logging performance, enhanced security controls for expression endpoints, and optimizations for text analyzers and index building. This release also resolves critical issues including memory estimation accuracy, geometry data conversions, and various stability fixes. We recommend all users on the 2.6 branch upgrade to this version for improved system reliability and performance.

### Features

- Supported searching by primary keys ([#46528](https://github.com/milvus-io/milvus/pull/46528))

### Improvements

- Added a storage version label metric for better observability ([#47014](https://github.com/milvus-io/milvus/pull/47014))
- QueryCoord now supports segment reopen when manifest path changes ([#46921](https://github.com/milvus-io/milvus/pull/46921))
- Added support for reopening segments when data or schema changes occur ([#46412](https://github.com/milvus-io/milvus/pull/46412))
- Improved slow log performance and efficiency ([#47086](https://github.com/milvus-io/milvus/pull/47086))
- Added storage version upgrade compaction policy to facilitate version migrations ([#47011](https://github.com/milvus-io/milvus/pull/47011))
- Eliminated extra memory copy operations for C++ logging to improve performance ([#46992](https://github.com/milvus-io/milvus/pull/46992))
- Added security controls for the /expr endpoint to prevent unauthorized access ([#46978](https://github.com/milvus-io/milvus/pull/46978))
- Streaming service now remains enabled until the required streaming node count is reached ([#46982](https://github.com/milvus-io/milvus/pull/46982))
- Removed redundant etcd put operations when updating segment information ([#46794](https://github.com/milvus-io/milvus/pull/46794))
- Improved row count validation and reduced misleading warning logs for sort compaction ([#46824](https://github.com/milvus-io/milvus/pull/46824))
- Cleaned up and organized build index log messages ([#46769](https://github.com/milvus-io/milvus/pull/46769))
- Limited the number of concurrent vector index builds per worker to prevent resource exhaustion ([#46877](https://github.com/milvus-io/milvus/pull/46877))
- Optimized jieba and lindera analyzer cloning operations for better performance ([#46757](https://github.com/milvus-io/milvus/pull/46757))
- Added glog sink to transfer CGO logs into zap logger for unified logging ([#46741](https://github.com/milvus-io/milvus/pull/46741))
- Enforced storage V2 format usage and deprecated V1 writes ([#46889](https://github.com/milvus-io/milvus/pull/46889))
- Implemented batch processing for ngram operations to improve efficiency ([#46703](https://github.com/milvus-io/milvus/pull/46703))
- Added automatic retry mechanism for binlog write operations to improve reliability ([#46854](https://github.com/milvus-io/milvus/pull/46854))
- Filtered empty timetick messages from the consuming side to reduce unnecessary processing ([#46730](https://github.com/milvus-io/milvus/pull/46730))
- Improved search by primary key with duplicate checking and automatic anns_field inference ([#46745](https://github.com/milvus-io/milvus/pull/46745))
- Added dimension parameter support for siliconflow and cohere embedding providers ([#47081](https://github.com/milvus-io/milvus/pull/47081))

### Bug fixes

- Fixed double counting of index memory in segment loading estimation ([#47046](https://github.com/milvus-io/milvus/pull/47046))
- Fixed compilation issues on macOS 14 ([#47048](https://github.com/milvus-io/milvus/pull/47048))
- Used revision as streaming service discovery global version for better consistency ([#47023](https://github.com/milvus-io/milvus/pull/47023))
- Ensured all futures complete on exception to prevent use-after-free crashes ([#46960](https://github.com/milvus-io/milvus/pull/46960))
- Fixed shard interceptor incorrectly skipping `FlushAllMsg` operations ([#47004](https://github.com/milvus-io/milvus/pull/47004))
- Added valid range validation for collection TTL to prevent invalid configurations ([#47010](https://github.com/milvus-io/milvus/pull/47010))
- Fixed `GetCredentialInfo` not caching RPC responses ([#46945](https://github.com/milvus-io/milvus/pull/46945))
- Fixed issue where `AlterFunction` could not be invoked when multiple functions become invalid ([#46986](https://github.com/milvus-io/milvus/pull/46986))
- Fixed inverted index null offset file not being compacted ([#46950](https://github.com/milvus-io/milvus/pull/46950))
- Fixed crash when using is_null_expr on indexed JSON fields ([#46894](https://github.com/milvus-io/milvus/pull/46894))
- Added check for allow_insert_auto_id flag in RESTful v2 insert API ([#46931](https://github.com/milvus-io/milvus/pull/46931))
- Added field existence check in column groups before reading from loon manifest ([#46924](https://github.com/milvus-io/milvus/pull/46924))
- Fixed bug where the highlight parameter was not working correctly ([#46876](https://github.com/milvus-io/milvus/pull/46876))
- Quota center now ignores delegator when it is in recovering state ([#46858](https://github.com/milvus-io/milvus/pull/46858))
- Aligned WKT/WKB conversion options to ensure consistent behavior across operations ([#46874](https://github.com/milvus-io/milvus/pull/46874))
- Fixed voyageai model int8 bug ([#46821](https://github.com/milvus-io/milvus/pull/46821))
- Fixed missing handling of `FlushAllMsg` in recovery storage operations ([#46803](https://github.com/milvus-io/milvus/pull/46803))
- Fixed missing shardclientmgr field in querytask to prevent panic ([#46838](https://github.com/milvus-io/milvus/pull/46838))
- Used leaderid for leaderaction stale check in scheduler to improve accuracy ([#46788](https://github.com/milvus-io/milvus/pull/46788))
- Restored tenant/namespace support for Pulsar that was lost in 2.6 ([#46759](https://github.com/milvus-io/milvus/pull/46759))
- Added load config watcher to prevent load config modifications from being lost ([#46786](https://github.com/milvus-io/milvus/pull/46786))
- Fixed function edit interface bug ([#46782](https://github.com/milvus-io/milvus/pull/46782))
- Added collection TTL property validation to prevent compaction from getting stuck ([#46736](https://github.com/milvus-io/milvus/pull/46736))

## v2.6.8

Release date: January 4, 2026


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.8          | 2.6.6              | 2.6.9               | 2.6.11           | 2.6.1          |


We are excited to announce the release of Milvus 2.6.8! This version introduces search result highlighting, significantly enhancing the retrieval experience. Under the hood, we have optimized query processing, resource scheduling, and caching mechanisms to deliver superior performance and stability. Additionally, this release addresses critical bugs related to data security, storage handling, and concurrency. We highly recommend all users upgrade to this version for a more efficient and reliable production environment.

### Features

- Supported search with highlighter. For details, refer to [Text Highlighter](text-highlighter.md).  ([#46052](https://github.com/milvus-io/milvus/pull/46052))

### Improvements

- Moved query optimization logic to the Proxy to improve performance ([#46549](https://github.com/milvus-io/milvus/pull/46549))
- Optimized `LIKE` operator performance using STL sort ([#46535](https://github.com/milvus-io/milvus/pull/46535))
- Enabled concurrent execution of text index tasks for multiple fields ([#46306](https://github.com/milvus-io/milvus/pull/46306))
- Supported pausing GC at the collection level ([#46201](https://github.com/milvus-io/milvus/pull/46201))
- Implemented a penalty policy for QueryNodes to handle resource exhaustion ([#46086](https://github.com/milvus-io/milvus/pull/46086))
- Optimized data caching by mapping multiple row groups to a single cache cell ([#46542](https://github.com/milvus-io/milvus/pull/46542))
- Reduced CPU usage in QuotaCenter ([#46615](https://github.com/milvus-io/milvus/pull/46615))
- Improved `TIMESTAMPTZ` data comparison performance ([#46655](https://github.com/milvus-io/milvus/pull/46655))
- Supported nullable dynamic fields with an empty JSON object as the default value ([#46445](https://github.com/milvus-io/milvus/pull/46445))
- Prevented unnecessary segment sealing when only altering collection properties ([#46489](https://github.com/milvus-io/milvus/pull/46489))
- Supported DML and DQL forwarding in Proxy for RESTful v2 ([#46021](https://github.com/milvus-io/milvus/pull/46021), [#46037](https://github.com/milvus-io/milvus/pull/46037))
- Added retry mechanism for object storage reads on rate limit errors ([#46464](https://github.com/milvus-io/milvus/pull/46464))
- Enhanced logging for Proxy and RootCoord meta tables ([#46701](https://github.com/milvus-io/milvus/pull/46701))
- Added validation for embedding models and schema field types ([#46422](https://github.com/milvus-io/milvus/pull/46422))
- Introduced a tolerance duration to delay collection drop operations ([#46252](https://github.com/milvus-io/milvus/pull/46252))
- Improved index task scheduling by estimating slots based on field size and type ([#46276](https://github.com/milvus-io/milvus/pull/46276), [#45851](https://github.com/milvus-io/milvus/pull/45851))
- Added fallback mechanism for write paths when accessing object storage without condition write support ([#46022](https://github.com/milvus-io/milvus/pull/46022))
- Optimized IDF oracle synchronization logic ([#46079](https://github.com/milvus-io/milvus/pull/46079))
- Changed RootCoord default port to a non-ephemeral port ([#46268](https://github.com/milvus-io/milvus/pull/46268))
- Added metrics to monitor Jemalloc cached memory ([#45973](https://github.com/milvus-io/milvus/pull/45973))
- Improved disk quota metric accuracy when cluster quota changes ([#46304](https://github.com/milvus-io/milvus/pull/46304))
- Improved trace observability for scalar expressions ([#45823](https://github.com/milvus-io/milvus/pull/45823))
- Rejected duplicate primary keys in upsert batch requests ([#46035](https://github.com/milvus-io/milvus/pull/46035))

### Bug fixes

- Fixed RBAC ETCD prefix matching to prevent potential data leakage ([#46708](https://github.com/milvus-io/milvus/pull/46708))
- Fixed incorrect root path handling for local storage mode ([#46693](https://github.com/milvus-io/milvus/pull/46693))
- Fixed handling of mixed `int64`/`float` types in JSON fields ([#46682](https://github.com/milvus-io/milvus/pull/46682))
- Fixed text log loading failures during cluster upgrade ([#46698](https://github.com/milvus-io/milvus/pull/46698))
- Prevented deletion of other fields during raw data cleanup ([#46689](https://github.com/milvus-io/milvus/pull/46689))
- Fixed failure when using highlighting with multiple analyzers ([#46664](https://github.com/milvus-io/milvus/pull/46664))
- Ensured logs are flushed when the OS exits ([#46609](https://github.com/milvus-io/milvus/pull/46609))
- Fixed ETCD RPC size limit exceeded error when dropping collections ([#46645](https://github.com/milvus-io/milvus/pull/46645))
- Fixed replication lag issues when the server is idle ([#46612](https://github.com/milvus-io/milvus/pull/46612))
- Fixed validation for invalid `TIMESTAMPTZ` default values ([#46556](https://github.com/milvus-io/milvus/pull/46556))
- Fixed restoration of compaction tasks to ensure proper cleanup ([#46578](https://github.com/milvus-io/milvus/pull/46578))
- Unified read-only node handling to avoid stuck balance channel tasks ([#46513](https://github.com/milvus-io/milvus/pull/46513))
- Prevented field data drops for multi-field column groups ([#46425](https://github.com/milvus-io/milvus/pull/46425))
- Removed stale proxy clients when re-watching ETCD ([#46490](https://github.com/milvus-io/milvus/pull/46490))
- Fixed chunk iterator merge order ([#46462](https://github.com/milvus-io/milvus/pull/46462))
- Prevented creation of Kafka consumer groups by disabling auto-commit ([#46509](https://github.com/milvus-io/milvus/pull/46509))
- Prohibited hot-reloading of tiered storage parameters ([#46438](https://github.com/milvus-io/milvus/pull/46438))
- Enabled search iterator for binary vectors ([#46334](https://github.com/milvus-io/milvus/pull/46334))
- Fixed race condition in storage initialization ([#46338](https://github.com/milvus-io/milvus/pull/46338))
- Fixed highlight queries not working for non-BM25 searches ([#46295](https://github.com/milvus-io/milvus/pull/46295))
- Fixed stack overflow during JSON garbage collection ([#46318](https://github.com/milvus-io/milvus/pull/46318))
- Ensured retries when writing binlogs ([#46310](https://github.com/milvus-io/milvus/pull/46310))
- Fixed index usage check for JSON fields ([#46281](https://github.com/milvus-io/milvus/pull/46281))
- Prevented target update blocking when replicas lack nodes during scaling ([#46291](https://github.com/milvus-io/milvus/pull/46291))
- Restricted `char_group` tokenizer to support only one-byte delimiters ([#46196](https://github.com/milvus-io/milvus/pull/46196))
- Skipped JSON path index usage if the query path includes numbers ([#46247](https://github.com/milvus-io/milvus/pull/46247))
- Fixed path concatenation errors in MinIO when root path is "." ([#46221](https://github.com/milvus-io/milvus/pull/46221))
- Fixed false-positive health checks by correcting replicate lag metric calculation ([#46122](https://github.com/milvus-io/milvus/pull/46122))
- Fixed RESTful v2 parsing and schema defaults with `TIMESTAMPTZ` ([#46239](https://github.com/milvus-io/milvus/pull/46239))
- Fixed panic when searching empty results with output geometry fields ([#46231](https://github.com/milvus-io/milvus/pull/46231))
- Added field data alignment validation to prevent panics during partial updates ([#46180](https://github.com/milvus-io/milvus/pull/46180))
- Fixed database loss issue in RESTful v2 ([#46172](https://github.com/milvus-io/milvus/pull/46172))
- Fixed incorrect context usage in gRPC client sessions ([#46184](https://github.com/milvus-io/milvus/pull/46184))
- Fixed incorrect authorization forwarding in RESTful v2 during upgrades ([#46140](https://github.com/milvus-io/milvus/pull/46140))
- Fixed incorrect struct reduction logic ([#46151](https://github.com/milvus-io/milvus/pull/46151))
- Fixed error return from highlighter when search results are empty ([#46111](https://github.com/milvus-io/milvus/pull/46111))
- Corrected logic for loading raw data for fields ([#46155](https://github.com/milvus-io/milvus/pull/46155))
- Fixed cursor movement issue after skipping chunks in index ([#46055](https://github.com/milvus-io/milvus/pull/46055))
- Corrected loop logic for `TIMESTAMPTZ` scalar index output ([#46110](https://github.com/milvus-io/milvus/pull/46110))
- Fixed setting default values for geometry fields via RESTful API ([#46064](https://github.com/milvus-io/milvus/pull/46064))
- Implemented fast fail if any component is not ready on startup ([#46070](https://github.com/milvus-io/milvus/pull/46070))

## v2.6.7

Release date: December 4, 2025


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.7          | 2.6.4              | 2.6.5               | 2.6.10           | 2.6.1          |


Milvus 2.6.7 is a critical stabilization update for the 2.6.x series. This release focuses on hardening the system against distributed failures and optimizing resource utilization under high load. With significant improvements in I/O handling, memory management, and Kubernetes integration, we strongly recommend all production users upgrade to this version to ensure greater reliability and smoother operation at scale.

### Features

- Added `/livez` endpoint to support Kubernetes native liveness probes, improving container orchestration stability ([#45481](https://github.com/milvus-io/milvus/pull/45481)).
- Added support for **GroupBy** operations on `TIMESTAMPTZ` fields, enhancing time-series analytics capabilities ([#45763](https://github.com/milvus-io/milvus/pull/45763))
- Supported `mmap` for JSON shredding's shared key indices to reduce RAM footprint ([#45861](https://github.com/milvus-io/milvus/pull/45861))

### Improvements

- Supported DML request forwarding in the Proxy to improve write availability and routing resilience ([#45922](https://github.com/milvus-io/milvus/pull/45922)).
- Upgrade etcd to v3.5.23 to address consensus stability and performance regressions ([#45953](https://github.com/milvus-io/milvus/pull/45953)).
- Added robust error handling for Etcd server crashes to prevent cascading component failures ([#45633](https://github.com/milvus-io/milvus/pull/45633)).
- Reduced Etcd load by removing expensive watchers for simple session liveness checks ([#45974](https://github.com/milvus-io/milvus/pull/45974)).
- Enhanced the WAL retention strategy to better balance disk usage with data recovery safety ([#45784](https://github.com/milvus-io/milvus/pull/45784)).
- Supported asynchronous write syncing for logs to prevent disk I/O blocking from affecting the main execution path ([#45806](https://github.com/milvus-io/milvus/pull/45806)).
- Enforced Buffered I/O usage for high-priority load tasks to optimize OS page cache utilization and throughput ([#45958](https://github.com/milvus-io/milvus/pull/45958)).
- Optimized `mmap` strategy to map group chunks in a single system call, reducing kernel overhead during segment loading ([#45893](https://github.com/milvus-io/milvus/pull/45893)).
- Improved the accuracy of memory estimation for JSON shredding to prevent OOM kills or under-utilization ([#45876](https://github.com/milvus-io/milvus/pull/45876)).
- Refined segment load estimation to account for both eviction and warmup states ([#45891](https://github.com/milvus-io/milvus/pull/45891)).
- Added granular cancellation checks in query operators to allow faster termination of aborted or timed-out queries ([#45894](https://github.com/milvus-io/milvus/pull/45894)).
- Removed redundant resource type checks in file resource configuration ([#45727](https://github.com/milvus-io/milvus/pull/45727)).

### Bug fixes

- Interleaved Go and C++ logs into a unified stream to provide a correct chronological view for debugging ([#46005](https://github.com/milvus-io/milvus/pull/46005)).
- Resolved a race condition where `LastConfirmedMessageID` could be incorrect under high concurrency writes ([#45874](https://github.com/milvus-io/milvus/pull/45874)).
- Fixed a calculation error in aggregating `allsearchcount` from multiple search results ([#45904](https://github.com/milvus-io/milvus/pull/45904)).
- Fixed Term expressions to correctly handle string containment logic within JSON arrays ([#45956](https://github.com/milvus-io/milvus/pull/45956)).
- Replaced `json.doc()` with `json.dom_doc()` in `JSONContainsExpr` to fix parsing behaviors and improve performance ([#45786](https://github.com/milvus-io/milvus/pull/45786)).
- Fixed a panic in Standby MixCoord components during the shutdown sequence ([#45898](https://github.com/milvus-io/milvus/pull/45898)).
- Fixed the leader checker to ensure segment distribution is correctly synchronized to Read-Only nodes ([#45991](https://github.com/milvus-io/milvus/pull/45991)).
- Ensured `HandleNodeUp` is triggered during node re-watching to maintain correct load balancing topology ([#45963](https://github.com/milvus-io/milvus/pull/45963)).
- Implemented fallback to remote WAL storage if local WAL storage becomes unavailable ([#45754](https://github.com/milvus-io/milvus/pull/45754)).
- Added `EmptySessionWatcher` to prevent panics when running in IndexNode binding mode ([#45912](https://github.com/milvus-io/milvus/pull/45912)).
- Ensured memory state consistency when recovering broadcast tasks from protocol buffers ([#45788](https://github.com/milvus-io/milvus/pull/45788)).
- Addressed thread-safety issues in SegCore collection schema updates ([#45618](https://github.com/milvus-io/milvus/pull/45618)).
- Enforced Access Control (RBAC) checks for `ListImport` and `GetImportProgress` APIs ([#45862](https://github.com/milvus-io/milvus/pull/45862)).
- Fixed a bug where BulkImport would fail if the input contained an empty struct list ([#45692](https://github.com/milvus-io/milvus/pull/45692)).

## v2.6.6

Release date: November 21, 2025


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.6          | 2.6.3              | 2.6.4               | 2.6.8            | 2.6.1          |


We are excited to announce the release of Milvus 2.6.6, featuring a range of powerful new capabilities, performance enhancements, and essential bug fixes. This update introduces important features such as Geospatial and Timestampz data type, Boost ranker for rescoring, etc. This release also has many crucial scalar filtering performance improvements. Several critical bugs have also been addressed to ensure greater stability and reliability. With this release, Milvus continues to provide a more robust and efficient experience for all users. Below are the key highlights of this release.

- Geospatial Data Type: Milvus introduces support for the `Geometry` data type, representing OGC-compliant geometric objects such as `POINT`, `LINESTRING`, and `POLYGON`. This type supports multiple spatial relationship operators (st_contains, st_intersects, st_within, st_dwithin, …) and provides an `RTREE` spatial index to accelerate spatial filtering and query execution. This enables efficient storage and querying of geospatial shapes for LBS, mapping, and other spatial workloads.
- Timestamptz Data Type: Milvus introduces the TIMESTAMPTZ data type, providing timezone awareness for all temporal data. This feature enables consistent data management across global deployments by allowing users to define a default time context using the timezone property on Databases and Collections. Crucially, the field fully supports expression-based filtering for time range queries, and retrieval operations (query and search) support a timezone parameter for instant, on-the-fly conversion of timestamps into the required local format upon output.
- Boost Ranker: Instead of relying solely on semantic similarity calculated based on vector distances, Boost Ranker allows Milvus to use the optional filtering condition within the function to find matches among search result candidates and boosts the scores of those matches by applying the specified weight, helping promote or demote the rankings of the matched entities in the final result.
- STL_SORT index now supports VARCHAR and TIMESTAMPTZ datatype.
- You may now enable dynamic field of an existing collection by altering it.
- Fixed cve-2025-63811.

### Features

- Added new config and enabled dynamic update configs ([#45363](https://github.com/milvus-io/milvus/pull/45363))

### Improvements

- Fixed cve-2025-63811 ([#45658](https://github.com/milvus-io/milvus/pull/45658))
- Removed large segment id arrays from querynode logs ([#45720](https://github.com/milvus-io/milvus/pull/45720))
- Updated multiple places where the expr copied the input values in every loop ([#45712](https://github.com/milvus-io/milvus/pull/45712))
- Optimized term expr performance ([#45671](https://github.com/milvus-io/milvus/pull/45671))
- Prefetched vector chunks for sealed non-indexed segments ([#45666](https://github.com/milvus-io/milvus/pull/45666))
- Expr: only prefetched chunks once ([#45555](https://github.com/milvus-io/milvus/pull/45555))
- Added nullable support for geometry and timestamptz types ([#45522](https://github.com/milvus-io/milvus/pull/45522))
- Increased session ttl from 10s to 30s ([#45517](https://github.com/milvus-io/milvus/pull/45517))
- Added more metrics for ddl framework ([#45559](https://github.com/milvus-io/milvus/pull/45559))
- Updated maxconnections config version ([#45547](https://github.com/milvus-io/milvus/pull/45547))
- Skipped check source id ([#45519](https://github.com/milvus-io/milvus/pull/45519))
- Supported max_connection config for remote storage ([#45364](https://github.com/milvus-io/milvus/pull/45364))
- Prevented panic by adding null pointer check when clearing insertrecord pk2offset ([#45442](https://github.com/milvus-io/milvus/pull/45442))
- Performed some optimization of scalar field fetching in tiered storage scenarios ([#45361](https://github.com/milvus-io/milvus/pull/45361))
- Fixed typo of analyzer params ([#45434](https://github.com/milvus-io/milvus/pull/45434))
- Overrode index_type while creating segment index ([#45417](https://github.com/milvus-io/milvus/pull/45417))
- Added rbac support for updatereplicateconfiguration ([#45236](https://github.com/milvus-io/milvus/pull/45236))
- Bumped go version to 1.24.9 ([#45369](https://github.com/milvus-io/milvus/pull/45369))
- Disabled jsonshredding for default config ([#45349](https://github.com/milvus-io/milvus/pull/45349))
- Unified the aligned buffer for both buffered and direct i/o ([#45325](https://github.com/milvus-io/milvus/pull/45325))
- Renamed jsonstats related user config params ([#45252](https://github.com/milvus-io/milvus/pull/45252))
- Made knowhere thread pool config refreshable ([#45191](https://github.com/milvus-io/milvus/pull/45191))
- Cherry-picked patch of new ddl framework and cdc 3 ([#45280](https://github.com/milvus-io/milvus/pull/45280))
- Set schema version when creating new collection ([#45269](https://github.com/milvus-io/milvus/pull/45269))
- Supported jsonl/ndjson files for bulkinsert ([#44717](https://github.com/milvus-io/milvus/pull/44717))
- Waited for replicate stream client to finish ([#45260](https://github.com/milvus-io/milvus/pull/45260))
- Made geometrycache an optional configuration ([#45196](https://github.com/milvus-io/milvus/pull/45196))
- Cherry-picked patch of new ddl framework and cdc 2 ([#45241](https://github.com/milvus-io/milvus/pull/45241))
- Did not start cdc by default ([#45217](https://github.com/milvus-io/milvus/pull/45217))
- Cherry-picked patch of new ddl framework and cdc ([#45025](https://github.com/milvus-io/milvus/pull/45025))
- Removed max vector field number limit ([#45156](https://github.com/milvus-io/milvus/pull/45156))
- Showed create time for import job ([#45059](https://github.com/milvus-io/milvus/pull/45059))
- Optimized scalarindexsort bitmap initialization for range queries ([#45087](https://github.com/milvus-io/milvus/pull/45087))
- Enabled stl_sort to support varchar ([#45050](https://github.com/milvus-io/milvus/pull/45050))
- Extracted shard client logic into dedicated package ([#45031](https://github.com/milvus-io/milvus/pull/45031))
- Refactored privilege management by extracting privilege cache into separate package ([#45002](https://github.com/milvus-io/milvus/pull/45002))
- Supported json default values in fillfielddata ([#45470](https://github.com/milvus-io/milvus/pull/45470))
- Updated enabledynamicfield and schemaversion during collection modification ([#45616](https://github.com/milvus-io/milvus/pull/45616))

### Bug fixes

- Fixed partial update panic with timestamptz ([#45741](https://github.com/milvus-io/milvus/pull/45741))
- Used 2.6.6 for milvus ddl upgrading ([#45739](https://github.com/milvus-io/milvus/pull/45739))
- Used latest timetick to expire cache ([#45699](https://github.com/milvus-io/milvus/pull/45699))
- Made streamingnode exit when it failed initializing ([#45732](https://github.com/milvus-io/milvus/pull/45732))
- Protected tbb concurrent_map emplace to avoid race condition deadlock ([#45682](https://github.com/milvus-io/milvus/pull/45682))
- Prevented panic when streaming coord shutdown but query coord still worked ([#45696](https://github.com/milvus-io/milvus/pull/45696))
- Set task init when worker didn’t have task ([#45676](https://github.com/milvus-io/milvus/pull/45676))
- Prevented deadlock in runcomponent when prepare failed ([#45647](https://github.com/milvus-io/milvus/pull/45647))
- Prevented panic when double closing channel of ack broadcast ([#45662](https://github.com/milvus-io/milvus/pull/45662))
- Corrected default value backfill during addfield ([#45644](https://github.com/milvus-io/milvus/pull/45644))
- Compacted the assignment history of channel to decrease the size of assignment recovery info ([#45607](https://github.com/milvus-io/milvus/pull/45607))
- Handled default values correctly during compaction for added fields ([#45619](https://github.com/milvus-io/milvus/pull/45619))
- Removed validatefieldname in dropindex ([#45462](https://github.com/milvus-io/milvus/pull/45462))
- Ignored compaction task when from segment was not healthy ([#45535](https://github.com/milvus-io/milvus/pull/45535))
- Set schema properties before broadcasting alter collection ([#45529](https://github.com/milvus-io/milvus/pull/45529))
- Stored database event if the key was invalid ([#45530](https://github.com/milvus-io/milvus/pull/45530))
- Fixed bulkimport bug for struct field ([#45536](https://github.com/milvus-io/milvus/pull/45536))
- Failed to get raw data for hybrid index ([#45408](https://github.com/milvus-io/milvus/pull/45408))
- Retained collection early to prevent it from being released before query completion ([#45415](https://github.com/milvus-io/milvus/pull/45415))
- Used the right resource key lock for ddl and used new ddl in transfer replica ([#45509](https://github.com/milvus-io/milvus/pull/45509))
- Fixed index compatibility after upgrade ([#45374](https://github.com/milvus-io/milvus/pull/45374))
- Fixed channel not available error and released collection blocking ([#45429](https://github.com/milvus-io/milvus/pull/45429))
- Removed collection meta when dropping partition ([#45497](https://github.com/milvus-io/milvus/pull/45497))
- Fixed target segment marked dropped for save stats result twice ([#45479](https://github.com/milvus-io/milvus/pull/45479))
- Wrongly updated timetick of collection info ([#45471](https://github.com/milvus-io/milvus/pull/45471))
- Added tzdata dependency to enable iana time zone id recognition ([#45495](https://github.com/milvus-io/milvus/pull/45495))
- Corrected field data offset calculation in rerank functions for bulk search ([#45482](https://github.com/milvus-io/milvus/pull/45482))
- Fixed filter geometry for growing with mmap ([#45465](https://github.com/milvus-io/milvus/pull/45465))
- Nextfieldid did not consider struct ([#45438](https://github.com/milvus-io/milvus/pull/45438))
- Group value was nil ([#45419](https://github.com/milvus-io/milvus/pull/45419))
- Provided accurate size estimation for sliced arrow arrays in compaction ([#45352](https://github.com/milvus-io/milvus/pull/45352))
- Fixed data race in replicate stream client ([#45347](https://github.com/milvus-io/milvus/pull/45347))
- Skipped building text index for newly added columns ([#45317](https://github.com/milvus-io/milvus/pull/45317))
- Accidentally ignored sealed segments in l0 compaction ([#45341](https://github.com/milvus-io/milvus/pull/45341))
- Moved finishload before text index creation to ensure raw data availability ([#45335](https://github.com/milvus-io/milvus/pull/45335))
- Did not use json_shredding for json path is null ([#45311](https://github.com/milvus-io/milvus/pull/45311))
- Cherry-picked fixes related to timestamptz ([#45321](https://github.com/milvus-io/milvus/pull/45321))
- Fixed load segment failure due to get disk usage error ([#45300](https://github.com/milvus-io/milvus/pull/45300))
- Supported json default value in compaction ([#45331](https://github.com/milvus-io/milvus/pull/45331))
- Computed the correct batch size for the geometry index of the growing segment ([#45261](https://github.com/milvus-io/milvus/pull/45261))
- Applied ddl framework bug patch ([#45292](https://github.com/milvus-io/milvus/pull/45292))
- Fixed alter collection failure with mmap setting for struct ([#45240](https://github.com/milvus-io/milvus/pull/45240))
- Initialized timestamp range in composite binlog writer ([#45283](https://github.com/milvus-io/milvus/pull/45283))
- Skipped creating tmp dir for growing r-tree index ([#45257](https://github.com/milvus-io/milvus/pull/45257))
- Avoided potential race conditions when updating the executor ([#45232](https://github.com/milvus-io/milvus/pull/45232))
- Allowed "[" and "]" in index name ([#45194](https://github.com/milvus-io/milvus/pull/45194))
- Fixed bug for shredding json when empty but not null json ([#45214](https://github.com/milvus-io/milvus/pull/45214))
- Ensured append operation could only be canceled by the wal itself but not the rpc ([#45079](https://github.com/milvus-io/milvus/pull/45079))
- Resolved wp gcp cloud storage access issue with ak/sk ([#45144](https://github.com/milvus-io/milvus/pull/45144))
- Fixed import null geometry data ([#45162](https://github.com/milvus-io/milvus/pull/45162))
- Added null check for packed_writer_ in jsonstatsparquetwriter::close() ([#45176](https://github.com/milvus-io/milvus/pull/45176))
- Failed to mmap emb_list_meta in embedding list ([#45126](https://github.com/milvus-io/milvus/pull/45126))
- Updated querynode numentities metrics when collection had no segments ([#45160](https://github.com/milvus-io/milvus/pull/45160))
- Prevented retry when importing invalid utf-8 strings ([#45068](https://github.com/milvus-io/milvus/pull/45068))
- Handled empty fieldsdata in reduce/rerank for requery scenario ([#45137](https://github.com/milvus-io/milvus/pull/45137))
- Fixed panic when gracefully stopping cdc ([#45095](https://github.com/milvus-io/milvus/pull/45095))
- Fixed auth token contamination, oss/cos support, redundant sync err logs ([#45106](https://github.com/milvus-io/milvus/pull/45106))
- Handled all-null data in stringindexsort to prevent load timeout ([#45104](https://github.com/milvus-io/milvus/pull/45104))
- Disabled building old version jsonstats from request ([#45102](https://github.com/milvus-io/milvus/pull/45102))
- Fixed bug for importing geometry data ([#45090](https://github.com/milvus-io/milvus/pull/45090))
- Fixed parquet import bug in struct ([#45071](https://github.com/milvus-io/milvus/pull/45071))
- Added getmetrics back to indexnodeserver to ensure compatibility ([#45074](https://github.com/milvus-io/milvus/pull/45074))
- Fixed alter collection failure for struct sub-fields ([#45042](https://github.com/milvus-io/milvus/pull/45042))
- Fixed collection level mmap not taking effect for struct ([#44997](https://github.com/milvus-io/milvus/pull/44997))
- Prevented data race in querycoord collection notifier update ([#45051](https://github.com/milvus-io/milvus/pull/45051))
- Handled json field default values in storage layer ([#45009](https://github.com/milvus-io/milvus/pull/45009))
- Double-checked to avoid iter being erased by other thread ([#45015](https://github.com/milvus-io/milvus/pull/45015))
- Fixed bug for gis function to filter geometry ([#44967](https://github.com/milvus-io/milvus/pull/44967))

## v2.6.5

Release date: November 11, 2025


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.5          | 2.6.3              | 2.6.4               | 2.6.7            | 2.6.1          |


We are excited to announce the release of Milvus 2.6.5, which addresses a **critical security vulnerability** [CVE-2025-64513](https://github.com/milvus-io/milvus/security/advisories/GHSA-mhjq-8c7m-3f7p) and upgraded to Go 1.24.9. We strongly encourage **all Milvus 2.6.x users to upgrade to 2.6.5** as soon as possible. This update also includes several other improvements and bug fixes, and provides the users a more robust and efficient experience.

### Improvements

- Updated builder image tag upgrading go1.24.9 ([#45398](https://github.com/milvus-io/milvus/pull/45398))
- Skipped check source id ([#45379](https://github.com/milvus-io/milvus/pull/45379))

### Bug fixes

- Group value is nil ([#45421](https://github.com/milvus-io/milvus/pull/45421))
- Initialized timestamp range in composite binlog writer  ([#45402](https://github.com/milvus-io/milvus/pull/45402))
- Handled empty fieldsdata in reduce/rerank for requery scenario  ([#45389](https://github.com/milvus-io/milvus/pull/45389))
- Added null check for packed_writer_ in jsonstatsparquetwrite… ([#45376](https://github.com/milvus-io/milvus/pull/45376))
- Skipped building text index for newly added columns ([#45358](https://github.com/milvus-io/milvus/pull/45358))
- Accidentally ignored sealed segments in l0 compaction ([#45351](https://github.com/milvus-io/milvus/pull/45351))
- Moved finishload before text index creation to ensure raw data availability ([#45336](https://github.com/milvus-io/milvus/pull/45336))
- Supported json default value in compaction ([#45332](https://github.com/milvus-io/milvus/pull/45332))
- Updated milvus-storage to fix duplicate aws sdk initialization  ([#45075](https://github.com/milvus-io/milvus/pull/45075))

## v2.6.4

Release date: October 21, 2025


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.4          | 2.6.3              | 2.6.1               | 2.6.6            | 2.6.1          |


We are excited to announce the release of Milvus 2.6.4, featuring a range of powerful new capabilities, performance enhancements, and essential bug fixes. This update introduces important features such as Struct in ARRAY for advanced data modeling. Additionally, we have enabled JSON Shredding by default, further improving query performance and efficiency. Several critical bugs have also been addressed to ensure greater stability and reliability. With this release, Milvus continues to provide a more robust and efficient experience for all users. Below are the key highlights of this release.

### Features

- Struct in ARRAY:  Milvus introduced the new data type, Struct, allowing users to organize and manage multiple related fields within a single entity. Currently, Struct can only be used as an element under DataType.ARRAY, enabling features like Array of Vector, where each row contains multiple vectors, opening up new possibilities for complex data modeling and search. ([#42148](https://github.com/milvus-io/milvus/pull/42148))
- Supported Qwen GTE-rerank-v2 model in DashScope ([#44660](https://github.com/milvus-io/milvus/pull/44660))
- Supported AISAQ index - an all in storage index ([#1282](https://github.com/zilliztech/knowhere/pull/1282))

### Improvements

- **Upgraded Go version to 1.24.6** with image builder ([#44763](https://github.com/milvus-io/milvus/pull/44763))
- Enabled default JSON Shredding ([#44811](https://github.com/milvus-io/milvus/pull/44811))
- Added disk quota for loaded binlog size to prevent query node load failures ([#44932](https://github.com/milvus-io/milvus/pull/44932))
- Enabled mmap support for struct array in MemVectorIndex ([#44832](https://github.com/milvus-io/milvus/pull/44832))
- Added caching layer management for TextMatchIndex ([#44768](https://github.com/milvus-io/milvus/pull/44768))
- Optimized bitmap reverse lookup performance  ([#44838](https://github.com/milvus-io/milvus/pull/44838))
- Updated Knowhere version ([#44707](https://github.com/milvus-io/milvus/pull/44707) [#44765](https://github.com/milvus-io/milvus/pull/44765))
- Removed logical usage checks during segment loading ([#44770](https://github.com/milvus-io/milvus/pull/44770))
- Added access log field for template value length information ([#44783](https://github.com/milvus-io/milvus/pull/44783))
- Allowed overwriting current index type during index build ([#44754](https://github.com/milvus-io/milvus/pull/44754))
- Added load parameters for vector index ([#44749](https://github.com/milvus-io/milvus/pull/44749))
- Unified compaction executor task state management ([#44722](https://github.com/milvus-io/milvus/pull/44722))
- Added refined logs for task scheduler in QueryCoord ([#44725](https://github.com/milvus-io/milvus/pull/44725))
- Ensured accesslog.$consistency_level represents actual value used  ([#44711](https://github.com/milvus-io/milvus/pull/44711))
- Removed redundant channel manager from datacoord ([#44679](https://github.com/milvus-io/milvus/pull/44679))

### Bug fixes

- Removed GCC from build Dockerfile to fix CVE ([#44882](https://github.com/milvus-io/milvus/pull/44882))
- Ensured deterministic search result ordering when scores are equal ([#44884](https://github.com/milvus-io/milvus/pull/44884))
- Reranked before requery if reranker didn't use field data ([#44943](https://github.com/milvus-io/milvus/pull/44943))
- Ensured promise fulfillment when CreateArrowFileSystem throws an exception ([#44976](https://github.com/milvus-io/milvus/pull/44976))
- Fixed missing disk encryption config ([#44839](https://github.com/milvus-io/milvus/pull/44839))
- Fixed deactivate balance checker causing balance stop issue ([#44836](https://github.com/milvus-io/milvus/pull/44836))
- Fixed issue where "not equal" doesn't include "none"  ([#44960](https://github.com/milvus-io/milvus/pull/44960))
- Supported JSON default value in CreateArrowScalarFromDefaultValue ([#44952](https://github.com/milvus-io/milvus/pull/44952))
- Used short debug string to avoid newlines in debug logs ([#44929](https://github.com/milvus-io/milvus/pull/44929))
- Fixed exists expression for JSON flat index ([#44951](https://github.com/milvus-io/milvus/pull/44951))
- Unified JSON exists path semantics ([#44926](https://github.com/milvus-io/milvus/pull/44926))
- Fixed panic caused by empty internal insert message ([#44906](https://github.com/milvus-io/milvus/pull/44906))
- Updated AI/SAQ parameters ([#44862](https://github.com/milvus-io/milvus/pull/44862))
- Removed limit on deduplication when autoindex is disabled ([#44824](https://github.com/milvus-io/milvus/pull/44824))
- Avoided concurrent reset/add operations on DataCoord metrics ([#44815](https://github.com/milvus-io/milvus/pull/44815))
- Fixed bug in JSON_contains(path, int) ([#44818](https://github.com/milvus-io/milvus/pull/44818))
- Avoided eviction in caching layer during JSON handling ([#44813](https://github.com/milvus-io/milvus/pull/44813))
- Fixed wrong results from the exp filter when skipped ([#44779](https://github.com/milvus-io/milvus/pull/44779))
- Checked if query node is SQN with label and streaming node list ([#44793](https://github.com/milvus-io/milvus/pull/44793))
- Fixed BM25 with boost returning unordered results ([#44759](https://github.com/milvus-io/milvus/pull/44759))
- Fixed bulk import with auto ID ([#44694](https://github.com/milvus-io/milvus/pull/44694))
- Passed file system via FileManagerContext when loading index ([#44734](https://github.com/milvus-io/milvus/pull/44734))
- Used "eventually" and fixed task ID appearing in both executing and completed states ([#44715](https://github.com/milvus-io/milvus/pull/44715))
- Removed incorrect start time tick to avoid filtering DMLs with timeticks less than it ([#44692](https://github.com/milvus-io/milvus/pull/44692))
- Made AWS credential provider a singleton ([#44705](https://github.com/milvus-io/milvus/pull/44705))
- Disabled shredding for JSON path containing digits ([#44808](https://github.com/milvus-io/milvus/pull/44808))
- Fixed valid unit test for TestUnaryRangeJsonNullable ([#44990](https://github.com/milvus-io/milvus/pull/44990))
- Fixed unit tests and removed file system fallback logic ([#44686](https://github.com/milvus-io/milvus/pull/44686))

## v2.6.3

Release date: October 11, 2025


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.3          | 2.6.2              | 2.6.1               | 2.6.5            | 2.6.1          |


We are pleased to announce the release of Milvus 2.6.3, which introduces a variety of exciting new features, improvements, and critical bug fixes. This version enhances system performance, expands functionality, and fixes key issues, providing a more stable experience for all users. Below are the highlights of this release:

### New Features

- Primary Key with AutoID Enabled: Users can now write the primary key field when `autoid` is enabled. ([#44424](https://github.com/milvus-io/milvus/pull/44424) [#44530](https://github.com/milvus-io/milvus/pull/44530))
- Manual Compaction for L0 Segments: Added support for manually compacting L0 segments. ([#44440](https://github.com/milvus-io/milvus/pull/44440))
- Cluster ID Encoding in AutoID: Auto-generated IDs will now include the cluster ID. ([#44471](https://github.com/milvus-io/milvus/pull/44471))
- gRPC Tokenizer Support: Integration of gRPC tokenizer for enhanced query flexibility. ([#41994](https://github.com/milvus-io/milvus/pull/41994))

### Improvements

- Refined the balance checker by implementing a priority queue, improving task distribution. ([#43992](https://github.com/milvus-io/milvus/pull/43992))
- Preloaded BM25 stats for sealed segments and optimized serialization. ([#44279](https://github.com/milvus-io/milvus/pull/44279))
- Nullable fields can now be used as input for BM25 functions. ([#44586](https://github.com/milvus-io/milvus/pull/44586))
- Added support for Azure Blob Storage in Woodpecker. ([#44592](https://github.com/milvus-io/milvus/pull/44592))
- Purged small files right after Woodpecker segment compaction. ([#44473](https://github.com/milvus-io/milvus/pull/44473))
- Enabled random score functionality for boosting queries. ([#44214](https://github.com/milvus-io/milvus/pull/44214))
- New configuration options for the `int8` vector type in autoindexing. ([#44554](https://github.com/milvus-io/milvus/pull/44554))
- Added parameter items to control hybrid search requery policy. ([#44466](https://github.com/milvus-io/milvus/pull/44466))
- Added support for controlling the insertion of function output fields. ([#44162](https://github.com/milvus-io/milvus/pull/44162))
- The decay function now supports configurable score merging for better performance. ([#44066](https://github.com/milvus-io/milvus/pull/44066))
- Improved the performance of binary search on strings. ([#44469](https://github.com/milvus-io/milvus/pull/44469))
- Introduced support for sparse filters in queries.  ([#44347](https://github.com/milvus-io/milvus/pull/44347))
- Various updates to enhance tiered index functionality. ([#44433](https://github.com/milvus-io/milvus/pull/44433))
- Added storage resource usage tracking for scalar and vector searches. ([#44414](https://github.com/milvus-io/milvus/pull/44414) [#44308](https://github.com/milvus-io/milvus/pull/44308))
- Add storage usage for delete/upsert/restful ([#44512](https://github.com/milvus-io/milvus/pull/44512))
- Enabled granular flush targets for `flushall` operations. ([#44234](https://github.com/milvus-io/milvus/pull/44234))
- Datanodes will now use a non-singleton file system for better resource management. ([#44418](https://github.com/milvus-io/milvus/pull/44418))
- Added configuration options for batch processing in metadata.  ([#44645](https://github.com/milvus-io/milvus/pull/44645))
- Error messages now include the database name for better clarity. ([#44618](https://github.com/milvus-io/milvus/pull/44618))
- Moved tracer test to the `milvus-common` repository for better modularization. ([#44605](https://github.com/milvus-io/milvus/pull/44605))
- Moved C API unit test files aside to `src` directory for better organization. ([#44458](https://github.com/milvus-io/milvus/pull/44458))
- Go SDK now allows users to insert primary key data if `autoid` is enabled. ([#44561](https://github.com/milvus-io/milvus/pull/44561))

### Bug fixes

- Resolved CVE-2020-25576 and WS-2023-0223 vulnerabilities. ([#44163](https://github.com/milvus-io/milvus/pull/44163))
- Fixed an issue where logical resources were used for metrics in the quota center on streaming nodes. ([#44613](https://github.com/milvus-io/milvus/pull/44613))
- Set `mixcoord` in `activatefunc` when enabling standby. ([#44621](https://github.com/milvus-io/milvus/pull/44621))
- Removed redundant initialization of storage V2 components. [#44597](https://github.com/milvus-io/milvus/pull/44597))
- Fixed compaction task blocking due to executor loop exit. ([#44543](https://github.com/milvus-io/milvus/pull/44543))
- Refunded loaded resource usage in the `insert/deleterecord` destructor. ([#44555](https://github.com/milvus-io/milvus/pull/44555))
- Fixed an issue where the replicator could not stop and enhanced the replicate config validator. ([#44531](https://github.com/milvus-io/milvus/pull/44531))
- Set `mmap_file_raii`_ to `nullptr` when mmap is disabled. ([#44516](https://github.com/milvus-io/milvus/pull/44516))
- Made `diskfilemanager` use the file system from the context. ([#44535](https://github.com/milvus-io/milvus/pull/44535))
- Forced virtual host for OSS and COS in storage V2. ([#44484](https://github.com/milvus-io/milvus/pull/44484))
- Set `report_value` default value when `extrainfo` is not `nil` for compatibility. ([#44529](https://github.com/milvus-io/milvus/pull/44529))
- Cleaned up collection metrics after dropping collections in rootcoord. ([#44511](https://github.com/milvus-io/milvus/pull/44511))
- Fixed segment loading failure due to duplicate field `mmap.enable` properties. ([#44465](https://github.com/milvus-io/milvus/pull/44465))
- Fixed load config parsing errors for dynamic replicas. ([#44430](https://github.com/milvus-io/milvus/pull/44430))
- Handled row-to-column input for dynamic columns in Go SDK. ([#44626](https://github.com/milvus-io/milvus/pull/44626))

## v2.6.2

Release date: September 19, 2025


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.2          | 2.6.2              | 2.6.0               | 2.6.4            | 2.6.1          |


We’re excited to announce the release of Milvus 2.6.2! This update introduces powerful new features, significant performance enhancements, and critical fixes that make the system more stable and production-ready. Highlights include partial field updates with upsert, JSON Shredding to accelerate dynamic field filtering, NGram indexing for faster LIKE queries, and more flexible schema evolution on existing collections. Built on community feedback, this release delivers a stronger foundation for real-world deployments, and we encourage all users to upgrade to take advantage of these improvements.

### Features

- Added support for JSON Shredding to accelerate dynamic field filtering. For details, refer to [JSON Shredding](json-shredding.md).
- Added support for NGRAM Index to accelerate like operation. For details, refer to [NGRAM](ngram.md).
- Added support for partial field updates with upsert API. For details, refer to [Upsert Entities](upsert-entities.md).
- Added support for Boost Function. For details, refer to [Boost Ranker](boost-ranker.md).
- Added support for group by JSON fields and dynamic fields ([#43203](https://github.com/milvus-io/milvus/pull/43203))
- Added support for enabling dynamic schema on existing collections ([#44151](https://github.com/milvus-io/milvus/pull/44151))
- Added support for dropping indexes without releasing collections ([#42941](https://github.com/milvus-io/milvus/pull/42941))

### Improvements

- [StorageV2] Changed log file size to compressed size ([#44402](https://github.com/milvus-io/milvus/pull/44402))
- [StorageV2] Added child fields in load info ([#44384](https://github.com/milvus-io/milvus/pull/44384))
- [StorageV2] Added support for including partition and clustering keys in system group ([#44372](https://github.com/milvus-io/milvus/pull/44372))
- Removed timeout for compaction tasks ([#44277](https://github.com/milvus-io/milvus/pull/44277))
- [StorageV2] Enabled build with Azure ([#44177](https://github.com/milvus-io/milvus/pull/44177))
- [StorageV2] Utilized group info for estimating logic usage ([#44356](https://github.com/milvus-io/milvus/pull/44356))
- [StorageV2] Utilized group split info to estimate usage ([#44338](https://github.com/milvus-io/milvus/pull/44338))
- [StorageV2] Saved column group results in compaction ([#44327](https://github.com/milvus-io/milvus/pull/44327))
- [StorageV2] Added configurations for size-based split policy ([#44301](https://github.com/milvus-io/milvus/pull/44301))
- [StorageV2] Added support for schema-based and size-based split policy ([#44282](https://github.com/milvus-io/milvus/pull/44282))
- [StorageV2] Added configurable split policy ([#44258](https://github.com/milvus-io/milvus/pull/44258))
- [CachingLayer] Added more metrics and configurations ([#44276](https://github.com/milvus-io/milvus/pull/44276))
- Added support for waiting for all indices to be ready before loading segments ([#44313](https://github.com/milvus-io/milvus/pull/44313))
- Added internal core latency metric for rescore node ([#44010](https://github.com/milvus-io/milvus/pull/44010))
- Optimized access log format when printing KV params ([#43742](https://github.com/milvus-io/milvus/pull/43742))
- Added configuration to modify dump snapshot batch size ([#44215](https://github.com/milvus-io/milvus/pull/44215))
- Reduced compaction task cleanup interval ([#44207](https://github.com/milvus-io/milvus/pull/44207))
- Enhanced merge sort to support multiple fields ([#44191](https://github.com/milvus-io/milvus/pull/44191))([#43994](https://github.com/milvus-io/milvus/pull/43994))
- Added load resource estimation for tiered index ([#44171](https://github.com/milvus-io/milvus/pull/44171))
- Added autoindex config for deduplication case ([#44186](https://github.com/milvus-io/milvus/pull/44186))
- Added configuration to allow custom characters in names  ([#44063](https://github.com/milvus-io/milvus/pull/44063))
- Added support for cchannel for streaming service ([#44143](https://github.com/milvus-io/milvus/pull/44143))
- Added mutex and range check to guard concurrent deletions ([#44128](https://github.com/milvus-io/milvus/pull/44128))

### Bug fixes

- Aligned the behavior of exists expressions between brute force and index ([#44030](https://github.com/milvus-io/milvus/pull/44030))
- Fixed error on renaming to a dropped collection ([#44436](https://github.com/milvus-io/milvus/pull/44436))
- [StorageV2] Checked child fields length ([#44405](https://github.com/milvus-io/milvus/pull/44405))
- [StorageV2] Turned on Azure by default ([#44377](https://github.com/milvus-io/milvus/pull/44377))
- Corrected upload path of L0 compactions under pooling datanodes ([#44374](https://github.com/milvus-io/milvus/pull/44374))
- Disallowed renaming if database encryption is enabled ([#44225](https://github.com/milvus-io/milvus/pull/44225))
- Disallowed deletion of dynamicfield.enable property ([#44335](https://github.com/milvus-io/milvus/pull/44335))
- Marked tasks as failed when pre-allocated ID is invalid ([#44350](https://github.com/milvus-io/milvus/pull/44350))
- Skipped MVCC checks on PK compare expressions ([#44353](https://github.com/milvus-io/milvus/pull/44353))
- Fixed json_contains bug for stats ([#44325](https://github.com/milvus-io/milvus/pull/44325))
- Added initialization filesystem check for query node and streaming node ([#44360](https://github.com/milvus-io/milvus/pull/44360))
- Fixed empty compaction target when segment was garbage collected ([#44270](https://github.com/milvus-io/milvus/pull/44270))
- Fixed race condition when initializing timestamp index ([#44317](https://github.com/milvus-io/milvus/pull/44317))
- Checked if arraydata is nil to prevent panic ([#44332](https://github.com/milvus-io/milvus/pull/44332))
- Fixed build JSON stats bug for nested objects ([#44303](https://github.com/milvus-io/milvus/pull/44303))
- Avoided mmap rewrite by multiple JSON fields ([#44299](https://github.com/milvus-io/milvus/pull/44299))
- Unified valid data formats ([#44296](https://github.com/milvus-io/milvus/pull/44296))
- Hid credentials of embedding/reranking providers in web UI ([#44275](https://github.com/milvus-io/milvus/pull/44275))
- Corrected statslog path under pooling datanodes ([#44288](https://github.com/milvus-io/milvus/pull/44288))
- Corrected path of IDF oracle ([#44266](https://github.com/milvus-io/milvus/pull/44266))
- Used recovery snapshot checkpoint if no vchannel is recovering ([#44246](https://github.com/milvus-io/milvus/pull/44246))
- Limited column number in JSON stats ([#44233](https://github.com/milvus-io/milvus/pull/44233))
- Made load resource count n-gram index ([#44237](https://github.com/milvus-io/milvus/pull/44237))
- Deduced metric type from non-empty search results ([#44222](https://github.com/milvus-io/milvus/pull/44222))
- Fixed multi-segment write only writing one segment ([#44256](https://github.com/milvus-io/milvus/pull/44256))
- Fixed merge sort out of range ([#44230](https://github.com/milvus-io/milvus/pull/44230))
- Added UTF-8 check before executing BM25 function ([#44220](https://github.com/milvus-io/milvus/pull/44220))
- Retried old session if it exists ([#44208](https://github.com/milvus-io/milvus/pull/44208))
- Added Kafka buffer size limit to prevent datanode OOM ([#44106](https://github.com/milvus-io/milvus/pull/44106))
- Fixed panic by extending lock guarding range ([#44130](https://github.com/milvus-io/milvus/pull/44130))
- Fixed growing segments not being flushed on schema change ([#44412](https://github.com/milvus-io/milvus/pull/44412))
- [StorageV2] Handled IO errors ([#44255](https://github.com/milvus-io/milvus/pull/44255))
- Prevented panic if Tantivy index path does not exist ([#44135](https://github.com/milvus-io/milvus/pull/44135))

## v2.6.1

Release date: September 3, 2025


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.1          | 2.6.1              | 2.6.0               | 2.6.3            | 2.6.1          |


We are excited to announce the release of Milvus 2.6.1! This version builds upon the major architectural advancements of previous releases, delivering critical enhancements focused on production stability, performance, and operational robustness. This release addresses key community feedback and strengthens the system for large-scale deployments. We strongly encourage all users to upgrade to benefit from a more stable, performant, and reliable system.

### Improvements

- Supports POSIX-compatible file systems for remote storage ([#43944](https://github.com/milvus-io/milvus/pull/43944))
- Introduces model-based rerankers ([#43270](https://github.com/milvus-io/milvus/pull/43270))
- Optimizes the performance of comparison expressions on primary key fields ([#43154](https://github.com/milvus-io/milvus/pull/43154))
- Collects doc_id from posting list directly to accelerate text match ([#43899](https://github.com/milvus-io/milvus/pull/43899))
- Optimizes query performance by converting multiple != conditions into a single NOT IN clause ([#43690](https://github.com/milvus-io/milvus/pull/43690))
- Enhances resource management for the caching layer during segment loading ([#43846](https://github.com/milvus-io/milvus/pull/43846))
- Improves memory estimation for interim indexes during data loading ([#44104](https://github.com/milvus-io/milvus/pull/44104))
- Makes the build ratio for interim indexes configurable ([#43939](https://github.com/milvus-io/milvus/pull/43939))
- Adds a configurable write rate limit to the disk writer ([#43912](https://github.com/milvus-io/milvus/pull/43912))
- SegCore parameters can now be updated dynamically without restarting the Milvus service ([#43231](https://github.com/milvus-io/milvus/pull/43231))
- Adds unified gRPC latency metrics for better observability ([#44089](https://github.com/milvus-io/milvus/pull/44089))
- Includes client request timestamps in gRPC headers to simplify debugging ([#44059](https://github.com/milvus-io/milvus/pull/44059))
- Supports trace log level for segcore ([#44003](https://github.com/milvus-io/milvus/pull/44003))
- Adds a configurable switch to adjust consistency guarantees for higher availability ([#43874](https://github.com/milvus-io/milvus/pull/43874))
- Implements a robust rewatch mechanism to handle etcd connection failures ([#43829](https://github.com/milvus-io/milvus/pull/43829))
- Improves the internal node health check logic ([#43768](https://github.com/milvus-io/milvus/pull/43768))
- Optimizes metadata access when listing collections ([#43902](https://github.com/milvus-io/milvus/pull/43902))
- Upgrades the Pulsar client to v0.15.1 official version and adds more logging ([#43913](https://github.com/milvus-io/milvus/pull/43913))
- Upgrades aws-sdk from 1.9.234 to 1.11.352 ([#43916](https://github.com/milvus-io/milvus/pull/43916))
- Supports dynamic interval updates for ticker components ([#43865](https://github.com/milvus-io/milvus/pull/43865))
- Improves auto-detection of ARM SVE instruction sets for bitset operations ([#43833](https://github.com/milvus-io/milvus/pull/43833))
- Improves the error message when a text or phrase match fails ([#43366](https://github.com/milvus-io/milvus/pull/43366))
- Improves the error message for vector dimension mismatches ([#43835](https://github.com/milvus-io/milvus/pull/43835))
- Improves error reporting for append timeouts when the object store is unavailable ([#43926](https://github.com/milvus-io/milvus/pull/43926))

### Bug fixes

- Fixes a potential Out-Of-Memory (OOM) issue during Parquet file imports ([#43756](https://github.com/milvus-io/milvus/pull/43756))
- Fixes an issue where standby nodes could not recover if their lease expired ([#44112](https://github.com/milvus-io/milvus/pull/44112))
- Handles compaction retry state correctly ([#44119](https://github.com/milvus-io/milvus/pull/44119))
- Fixes a potential deadlock between continuous read requests and index loading that could prevent index loading ([#43937](https://github.com/milvus-io/milvus/pull/43937))
- Fixes a bug that could cause data deletions to fail in high-concurrency scenarios ([#43831](https://github.com/milvus-io/milvus/pull/43831))
- Fixes a potential race condition when loading text and JSON indexes ([#43811](https://github.com/milvus-io/milvus/pull/43811))
- Fixes a node status inconsistency that could occur after a QueryCoord restart ([#43941](https://github.com/milvus-io/milvus/pull/43941))
- Ensures that a "dirty" QueryNode is properly cleaned up after a restart ([#43909](https://github.com/milvus-io/milvus/pull/43909))
- Fixes an issue where the retry state was not handled correctly for requests with non-empty payloads ([#44068](https://github.com/milvus-io/milvus/pull/44068))
- Fixes an issue where the bulk writer v2 did not use the correct bucket name ([#44083](https://github.com/milvus-io/milvus/pull/44083))
- Enhances security by hiding sensitive items from the RESTful get_configs endpoint ([#44057](https://github.com/milvus-io/milvus/pull/44057))
- Ensures that object uploads for woodpecker are idempotent during timeout retries ([#43947](https://github.com/milvus-io/milvus/pull/43947))
- Disallows importing null elements in array fields from Parquet files ([#43964](https://github.com/milvus-io/milvus/pull/43964))
- Fixes a bug where the proxy cache was not invalidated after creating a collection alias ([#43854](https://github.com/milvus-io/milvus/pull/43854))
- Improves the internal service discovery mechanism for streaming nodes ([#44033](https://github.com/milvus-io/milvus/pull/44033))
- Fixes resource group logic to correctly filter streaming nodes ([#43984](https://github.com/milvus-io/milvus/pull/43984))
- Adds the databaseName label to metrics to prevent naming conflicts in multi-database environments ([#43808](https://github.com/milvus-io/milvus/pull/43808))
- Fixes a logic error in internal task state handling ([#43777](https://github.com/milvus-io/milvus/pull/43777))
- Optimizes the initialization timing of the internal metrics to avoid potential panic ([#43773](https://github.com/milvus-io/milvus/pull/43773))
- Fixes a rare potential crash in the internal HTTP server ([#43799](https://github.com/milvus-io/milvus/pull/43799))

## v2.6.0

Release date: August 6, 2025


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.0          | 2.6.0              | 2.6.0               | 2.6.1            | 2.6.0          |


Milvus 2.6.0 is officially released! Building upon the architectural foundation laid in [2.6.0-rc1](#v260-rc1), this production-ready version addresses numerous stability and performance issues while introducing powerful new capabilities including Storage Format V2, advanced JSON processing, and enhanced search features. With extensive bug fixes and optimizations based on community feedback during the RC phase, Milvus 2.6.0 is ready for you to explore and adopt.

Direct upgrade from pre-2.6.0 versions is not supported due to architectural changes. Please follow our [upgrade guide](upgrade_milvus_cluster-operator.md).

### What's new in 2.6.0 (since RC)

#### Optimized storage format v2

To address the challenges of mixed scalar and vector data storage, especially point lookups on unstructured data, Milvus 2.6 introduces Storage Format V2. This new adaptive columnar storage format adopts a "narrow column merging + wide column independence" layout strategy, fundamentally solving the performance bottlenecks when handling point lookups and small-batch retrievals in vector databases.

The new format now supports efficient random access without I/O amplification and achieves up to 100x performance gains compared to the vanilla Parquet format adopted previously, making it ideal for AI workloads requiring both analytical processing and precise vector retrieval. Additionally, it can reduce file count by up to 98% for typical workloads. Memory consumption for major compaction is reduced by 300%, and I/O operations are optimized by up to 80% for reads and more than 600% for writes.

#### JSON flat index (beta)

Milvus 2.6 introduces JSON Flat Index to handle highly dynamic JSON schemas. Unlike JSON Path Index which requires pre-declaring specific paths and their expected types, JSON Flat Index automatically discovers and indexes all nested structures under a given path. When indexing a JSON field, it recursively flattens the entire subtree, creating inverted index entries for every path-value pair it encounters, regardless of depth or type.
This automatic flattening makes JSON Flat Index ideal for evolving schemas where new fields appear without warning. For instance, if you index a "metadata" field, the system will automatically handle new nested fields like "metadata.version2.features.experimental" as they appear in incoming data, without requiring new index configuration.

### Core 2.6.0 features recall

For detailed information about architecture changes and features introduced in 2.6.0-RC, see [2.6.0-rc1 Release Note](#v260-rc1).

#### Architecture simplification

- Streaming Node (GA) - Centralized WAL management
- Native WAL with Woodpecker - Removed Kafka/Pulsar dependency
- Unified coordinators (MixCoord); Merged IndexNode and DataNode - Reduced component complexity

#### Search & analytics

- RaBitQ 1-bit quantization with high recall
- Phrase matching
- MinHash LSH for deduplication
- Time-aware ranking functions

#### Developer experience

- Embedding functions for "data-in, data-out" workflow
- Online schema evolution
- INT8 vector support
- Enhanced tokenizers for global language support
- Cache layer with lazy loading - Process datasets larger than memory

## v2.6.0-rc1

Release date: June 18, 2025


| Milvus Version | Python SDK Version | Node.js SDK Version | Java SDK Version | Go SDK Version |
| -------------- | ------------------ | ------------------- | ---------------- | -------------- |
| 2.6.0-rc1      | 2.6.0b0            | 2.6.0-rc1           | 2.6.0            | 2.6.0-rc.1     |


Milvus 2.6.0-rc1 introduces a simplified, cloud-native architecture designed to improve operational efficiency, resource utilization, and total cost of ownership by reducing deployment complexity. This release adds new functionalities focused on performance, search, and development. Key features include high-precision 1-bit quantization (RaBitQ) and a dynamic cache layer for performance gains, near-duplicate detection with MinHash and precise phrase matching for advanced search, and automated embedding functions with online schema modification to enhance the developer's experience.

This is a pre-release version of Milvus 2.6.0. To try out the latest features, install this version as a fresh deployment. Upgrading from Milvus v2.5.x or earlier to 2.6.0-rc1 is not supported.

### Architecture Changes

Since 2.6, Milvus introduces significant architectural changes aimed at improving performance, scalability, and ease of use. For more information, refer to [Milvus Architecture Overview](architecture_overview.md).

#### Streaming Node (GA)

In previous versions, streaming data was written to the WAL by the Proxy, and read by the QueryNode and DataNode. This architecture made it difficult to achieve consensus on the write side, requiring complex logic on the read side. Additionally, the query delegator was located in the QueryNode, which hindered scalability. Milvus 2.5.0 introduced the Streaming Node, which becomes GA in version 2.6.0. This component is now responsible for all shard-level WAL read/write operations and also serves as the query delegator, resolving the aforementioned issues and enabling new optimizations.

**Important Upgrade Notice**: Streaming Node is a significant architectural change, so a direct upgrade to Milvus 2.6.0-rc1 from previous versions is not supported.

#### Woodpecker Native WAL

Milvus previously relied on external systems like Kafka or Pulsar for its WAL. While functional, these systems added significant operational complexity and resource overhead, particularly for small to medium-sized deployments. In Milvus 2.6, these are replaced by Woodpecker, a purpose-built, cloud-native WAL system. Woodpecker is designed for object storage, supporting both local and object storage based zero-disk modes, simplifying operations while improving performance and scalability.

#### DataNode and IndexNode Merge

In Milvus 2.6, tasks such as compaction, bulk import, statistics collection, and index building are now managed by a unified scheduler. The data persistence function previously handled by the DataNode has been moved to the Streaming Node. To simplify deployment and maintenance, the IndexNode and DataNode have been merged into a single DataNode component. This consolidated node now executes all these critical tasks, reducing operational complexity and optimizing resource utilization.

#### Coordinator Merge into MixCoord

The previous design with separate RootCoord, QueryCoord, and DataCoord modules introduced complexity in inter-module communication. To simplify the system design, these components have been merged into a single, unified coordinator called MixCoord. This consolidation reduces the complexity of distributed programming by replacing network-based communication with internal function calls, resulting in more efficient system operation and simplified development and maintenance.

### Key Features

#### RaBitQ 1-bit Quantization

To handle large-scale datasets, 1-bit quantization is an effective technique for improving resource utilization and search performance. However, traditional methods can negatively impact recall. In collaboration with the original research authors, Milvus 2.6 introduces RaBitQ, a 1-bit quantization solution that maintains high recall accuracy while delivering the resource and performance benefits of 1-bit compression.

For more information, refer to [IVF_RABITQ](ivf-rabitq.md).

#### JSON Capability Enhancement

Milvus 2.6 enhances its support for the JSON data type with the following improvements:

- **Performance**: JSON Path Indexing is now officially supported, allowing the creation of inverted indexes on specific paths within JSON objects (e.g., `meta.user.location`). This avoids full object scans and improves the latency of queries with complex filters.
- **Functionality**: To support more complex filtering logic, this release adds support for `JSON_CONTAINS`, `JSON_EXISTS`, `IS NULL`, and `CAST` functions.
Looking ahead, our work on JSON support continues. We are excited to preview that upcoming official releases will feature even more powerful capabilities, such as **JSON shredding** and a **JSON FLAT Index**, designed to dramatically improve performance on highly nested JSON data.

#### Analyzer/Tokenizer Function Enhancement

This release significantly enhances text processing capabilities with several updates to the Analyzer and Tokenizer: 

- A new [Run Analyzer](analyzer-overview.md#Example-use) syntax is available to validate tokenizer configurations.
- The [Lindera tokenizer](lindera-tokenizer.md) is integrated for improved support of Asian languages such as Japanese and Korean.
- Row-level tokenizer selection is now supported, with the general-purpose [ICU tokenizer](icu-tokenizer.md) available as a fallback for multilingual scenarios.

#### Data-in, Data-Out with Embedding Functions

Milvus 2.6 introduces a "Data-in, Data-Out" capability that simplifies AI application development by integrating directly with third-party embedding models (e.g., from OpenAI, AWS Bedrock, Google Vertex AI, Hugging Face). Users can now insert and query using raw text data, and Milvus will automatically call the specified model service to convert the text into vectors in real-time. This removes the need for a separate vector conversion pipeline.   

For more information, refer to [Embedding Function Overview](embedding-function-overview.md).

#### Phrase Match

Phrase Match is a text search feature that returns results only when the exact sequence of words in a query appears consecutively and in the correct order within a document.

**Key Characteristics**:

- Order-sensitive: The words must appear in the same order as in the query.
- Consecutive match: The words must appear right next to each other, unless a slop value is used.
- Slop (optional): A tunable parameter that allows for a small number of intervening words, enabling fuzzy phrase matching.

For more information, refer to [Phrase Match](phrase-match.md).

#### MinHash LSH Index (Beta)

To address the need for data deduplication in model training, Milvus 2.6 adds support for MINHASH_LSH indexes. This feature provides a computationally efficient and scalable method for estimating Jaccard similarity between documents to identify near-duplicates. Users can generate MinHash signatures for their text documents during preprocessing and use the MINHASH_LSH index in Milvus to efficiently find similar content in large-scale datasets, improving data cleaning and model quality.   

#### Time-Aware Decay Functions

Milvus 2.6 introduces time-aware decay functions to address scenarios where information value changes over time. During result re-ranking, users can apply exponential, Gaussian, or linear decay functions based on a timestamp field to adjust a document's relevance score. This ensures that more recent content can be prioritized, which is critical for applications like news feeds, e-commerce, and an AI agent's memory.   

For more information, refer to [Decay Ranker Overview](decay-ranker-overview.md).

#### Add Field for Online Schema Evolution

To provide greater schema flexibility, Milvus 2.6 now supports adding a new scalar field to an existing collection's schema online. This avoids the need to create a new collection and perform a disruptive data migration when application requirements change.   

For more information, refer to [Add Fields to an Existing Collection](add-fields-to-an-existing-collection.md).

#### INT8 Vector Support

In response to the growing use of quantized models that produce 8-bit integer embeddings, Milvus 2.6 adds native data type support for INT8 vectors. This allows users to ingest these vectors directly without de-quantization, saving computation, network bandwidth, and storage costs. This feature is initially supported for HNSW-family indexes.

For more information, refer to [Dense Vector](dense-vector.md).
