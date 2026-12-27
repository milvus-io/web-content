---
id: release_notes.md
summary: Milvus 發行說明
title: Release Notes
---
<h1 id="Release-Notes" class="common-anchor-header">Release Notes<button data-href="#Release-Notes" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h1><p>Find out what’s new in Milvus! This page summarizes new features, improvements, known issues, and bug fixes in each release. We suggest that you regularly visit this page to learn about updates.</p>
<h2 id="v308" class="common-anchor-header">v3.0.8<button data-href="#v308" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Release date: December 16, 2026</p>
<table>
<thead>
<tr><th>Milvus Version</th><th>Python SDK Version</th><th>Node.js SDK Version</th><th>Java SDK Version</th><th>Go SDK Version</th></tr>
</thead>
<tbody>
<tr><td>3.0.8</td><td>3.0.5</td><td>3.0.12</td><td>3.0.15</td><td>3.0.1</td></tr>
</tbody>
</table>
<p>We are excited to announce the release of Milvus v3.0.8! This release expands text matching and tokenizer capabilities, adds support for Struct Array schema evolution in external collections, and improves search performance under heavy load. It also reduces memory usage and strengthens data consistency, snapshot recovery, and cluster reliability.</p>
<h3 id="Features" class="common-anchor-header">Features<button data-href="#Features" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Added support for <code translate="no">TEXT_MATCH</code>, <code translate="no">PHRASE_MATCH</code>, and <code translate="no">TEXT_MATCH_FUZZY</code> on nullable VarChar subfields of StructArray within <code translate="no">MATCH</code> quantifiers and <code translate="no">ELEMENT_FILTER</code> (<a href="https://github.com/milvus-io/milvus/pull/55996">#55996</a>, <a href="https://github.com/milvus-io/milvus/pull/55997">#55997</a>, <a href="https://github.com/milvus-io/milvus/pull/55998">#55998</a>)</li>
<li>Added opt-in Unicode UAX #29 word segmentation, configurable token position modes for ICU, Thai, and Jieba tokenizers, and emoji classification for ICU (<a href="https://github.com/milvus-io/milvus/pull/56303">#56303</a>)</li>
<li>Added support for adding Struct Array subfields to external collections backed by Parquet, Lance, Iceberg, and other supported formats (<a href="https://github.com/milvus-io/milvus/pull/56770">#56770</a>, <a href="https://github.com/milvus-io/milvus/pull/56771">#56771</a>)</li>
</ul>
<h3 id="Improvements" class="common-anchor-header">Improvements<button data-href="#Improvements" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Added an option to build initial vector indexes asynchronously for growing segments to reduce write stalls during streaming ingestion (<a href="https://github.com/milvus-io/milvus/pull/52367">#52367</a>)</li>
<li>Reduced memory usage and lock contention during BM25 collection loading and recovery by merging IDF statistics in parallel (<a href="https://github.com/milvus-io/milvus/pull/54273">#54273</a>)</li>
<li>Retired physical JSON flat indexes while preserving collection-level index definitions, API compatibility, and support for typed JSON path indexes (<a href="https://github.com/milvus-io/milvus/pull/55135">#55135</a>)</li>
<li>Added support for importing binlogs and snapshots containing nullable elements, nested arrays, and structs with added or dropped subfields (<a href="https://github.com/milvus-io/milvus/pull/55192">#55192</a>, <a href="https://github.com/milvus-io/milvus/pull/55813">#55813</a>)</li>
<li>Reduced quota management overhead by collecting Proxy diagnostics on demand and preserved other component metrics when Proxy metrics were unavailable (<a href="https://github.com/milvus-io/milvus/pull/55895">#55895</a>, <a href="https://github.com/milvus-io/milvus/pull/55896">#55896</a>, <a href="https://github.com/milvus-io/milvus/pull/55897">#55897</a>)</li>
<li>Improved index build latency metrics to cover retries, failures, and cancellations and added a separate metric for build execution time (<a href="https://github.com/milvus-io/milvus/pull/56010">#56010</a>, <a href="https://github.com/milvus-io/milvus/pull/56013">#56013</a>, <a href="https://github.com/milvus-io/milvus/pull/56018">#56018</a>, <a href="https://github.com/milvus-io/milvus/pull/56020">#56020</a>, <a href="https://github.com/milvus-io/milvus/pull/56023">#56023</a>, <a href="https://github.com/milvus-io/milvus/pull/56028">#56028</a>, <a href="https://github.com/milvus-io/milvus/pull/56030">#56030</a>)</li>
<li>Changed the default value of <code translate="no">dataCoord.dataview.forceAllIndexReady</code> to <code translate="no">true</code> so that segments enter the indexed data view only after all indexes are ready (<a href="https://github.com/milvus-io/milvus/pull/56132">#56132</a>)</li>
<li>Upgraded Woodpecker to v0.1.50 to prevent truncated WAL files from remaining in object storage after service-mode cleanup reported success (<a href="https://github.com/milvus-io/milvus/pull/56144">#56144</a>)</li>
<li>Enabled latency-weighted replica selection, hedged reads, and query queue protection by default to mitigate tail latency and limit excessive queue waits under heavy load (<a href="https://github.com/milvus-io/milvus/pull/56181">#56181</a>)</li>
<li>Improved cancellation handling for authorization policy refreshes and compaction planning, including resource cleanup when compaction tasks fail to enter the queue (<a href="https://github.com/milvus-io/milvus/pull/56193">#56193</a>)</li>
<li>Improved QueryNode recovery by immediately removing stale nodes when a replacement registers at the same address (<a href="https://github.com/milvus-io/milvus/pull/56198">#56198</a>)</li>
<li>Added configurable average memory usage thresholds across QueryNodes to improve quota-based memory protection (<a href="https://github.com/milvus-io/milvus/pull/56334">#56334</a>)</li>
<li>Improved expression result caching for sealed segments with raw scan support, snapshot-aware cache isolation, more efficient bitmap storage, and optional request coalescing (<a href="https://github.com/milvus-io/milvus/pull/56390">#56390</a>)</li>
<li>Added distributed snapshot exports across DataNodes with parallel file copying, persistent task tracking, and automatic recovery of lost tasks (<a href="https://github.com/milvus-io/milvus/pull/56421">#56421</a>)</li>
<li>Reduced search latency under low-QPS workloads by improving how waiting requests are notified when asynchronous operations complete (<a href="https://github.com/milvus-io/milvus/pull/56459">#56459</a>)</li>
<li>Reduced resource usage when loading indexed BM25 fields and improved memory estimates for shared column groups (<a href="https://github.com/milvus-io/milvus/pull/56482">#56482</a>)</li>
<li>Added an opt-in optimization to size Blocked Bloom filters according to actual output row counts during multi-segment mix compaction, reducing unnecessary memory usage (<a href="https://github.com/milvus-io/milvus/pull/56503">#56503</a>)</li>
<li>Reduced search memory usage by releasing intermediate Arrow data immediately after result reduction, before reranking and output field retrieval (<a href="https://github.com/milvus-io/milvus/pull/56506">#56506</a>)</li>
<li>Improved search and query throughput under heavy load by reducing premature rejection of queued requests and canceling unnecessary work across shards (<a href="https://github.com/milvus-io/milvus/pull/56620">#56620</a>)</li>
<li>Reduced unnecessary wakeups and lock contention for concurrent queries waiting for data visibility (<a href="https://github.com/milvus-io/milvus/pull/56742">#56742</a>)</li>
<li>Reduced memory usage when importing large TEXT fields by releasing raw text buffers after conversion to LOB references (<a href="https://github.com/milvus-io/milvus/pull/56745">#56745</a>)</li>
<li>Unified CPU and I/O thread pool configuration for storage operations and aligned index build read windows with the configured I/O capacity (<a href="https://github.com/milvus-io/milvus/pull/56780">#56780</a>)</li>
<li>Improved object storage authentication reliability by validating STS responses, retaining valid cached credentials during refresh failures, and limiting retry attempts (<a href="https://github.com/milvus-io/milvus/pull/56866">#56866</a>)</li>
<li>Reduced resource contention with foreground queries by moving asynchronous cache warmup operations to the low-priority thread pool (<a href="https://github.com/milvus-io/milvus/pull/56901">#56901</a>)</li>
</ul>
<h3 id="Bug-fixes" class="common-anchor-header">Bug fixes<button data-href="#Bug-fixes" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Fixed issues that could cause incomplete transaction recovery or duplicate writes when commit responses were lost and operations were retried (<a href="https://github.com/milvus-io/milvus/pull/54586">#54586</a>)</li>
<li>Fixed an issue where Search and HybridSearch could fail or omit requested dynamic fields when the collection schema changed before result retrieval (<a href="https://github.com/milvus-io/milvus/pull/55466">#55466</a>)</li>
<li>Fixed an issue where RESTful v2 and gRPC search requests without an explicit <code translate="no">nq</code> could bypass configured rate limits and underreport query vector counts (<a href="https://github.com/milvus-io/milvus/pull/55786">#55786</a>)</li>
<li>Fixed an issue where filters on StructArray fields could miss matching records after upgrading from Milvus 2.6 to 3.0 with legacy scalar indexes (<a href="https://github.com/milvus-io/milvus/pull/55912">#55912</a>)</li>
<li>Fixed an issue where element-level searches on VECTOR_ARRAY fields accepted query vectors with mismatched dimensions and could return incorrect results (<a href="https://github.com/milvus-io/milvus/pull/55923">#55923</a>)</li>
<li>Fixed an access control issue by restricting cluster-wide system information, quota metrics, and related web console diagnostics to cluster administrators when authorization is enabled (<a href="https://github.com/milvus-io/milvus/pull/55935">#55935</a>)</li>
<li>Fixed an issue where index building and statistics tasks on TEXT fields could reserve insufficient memory and run out of memory when text values were stored externally (<a href="https://github.com/milvus-io/milvus/pull/55983">#55983</a>)</li>
<li>Fixed an issue where <code translate="no">EXISTS</code> and <code translate="no">NOT EXISTS</code> filters could return incorrect results for empty or nested JSON containers and parent paths when JSON stats were enabled (<a href="https://github.com/milvus-io/milvus/pull/56056">#56056</a>)</li>
<li>Fixed an issue where Milvus components repeatedly restarted during temporary etcd outages, delaying service recovery (<a href="https://github.com/milvus-io/milvus/pull/56073">#56073</a>)</li>
<li>Fixed an issue where transient etcd timeouts could interrupt service discovery or prevent CDC from discovering replication channels (<a href="https://github.com/milvus-io/milvus/pull/56075">#56075</a>, <a href="https://github.com/milvus-io/milvus/pull/56173">#56173</a>)</li>
<li>Fixed an issue where backup restoration could fail on Azure Blob Storage with hierarchical namespace enabled because directory entries were counted as binlog files (<a href="https://github.com/milvus-io/milvus/pull/56126">#56126</a>)</li>
<li>Fixed an issue where channel failover could stall when all StreamingNodes in the preferred resource group were unreachable despite healthy nodes being available in other groups (<a href="https://github.com/milvus-io/milvus/pull/56171">#56171</a>)</li>
<li>Fixed an issue where replayed switchover messages could cause a replica to record the same promotion multiple times during cross-cluster replication (<a href="https://github.com/milvus-io/milvus/pull/56176">#56176</a>)</li>
<li>Fixed an issue where stalled metadata requests could block DDL operations and other requests requiring metadata lookups (<a href="https://github.com/milvus-io/milvus/pull/56188">#56188</a>)</li>
<li>Fixed an issue where Milvus could exit successfully after a startup failure and obscure the original error in the logs (<a href="https://github.com/milvus-io/milvus/pull/56191">#56191</a>, <a href="https://github.com/milvus-io/milvus/pull/56220">#56220</a>)</li>
<li>Fixed an issue where users with instance-wide import privileges could no longer retrieve retained import job results after the target collection or database was dropped (<a href="https://github.com/milvus-io/milvus/pull/56200">#56200</a>)</li>
<li>Fixed issues where nullable sparse vector indexes could lose dimension information, return incorrect row matches, or fail to build or load for segments containing only NULL values (<a href="https://github.com/milvus-io/milvus/pull/56204">#56204</a>, <a href="https://github.com/milvus-io/milvus/pull/56219">#56219</a>)</li>
<li>Fixed an issue where some collections could remain unloaded after a restart when another collection reached its recovery retry limit (<a href="https://github.com/milvus-io/milvus/pull/56210">#56210</a>)</li>
<li>Fixed an issue where queries referencing newly added fields could fail on collections with multiple shards (<a href="https://github.com/milvus-io/milvus/pull/56228">#56228</a>, <a href="https://github.com/milvus-io/milvus/pull/56229">#56229</a>)</li>
<li>Fixed incorrect coverage calculations for partial searches and prevented queries from silently returning incomplete results when required segments were unavailable (<a href="https://github.com/milvus-io/milvus/pull/56260">#56260</a>)</li>
<li>Fixed an issue where searches requiring additional field retrieval or lexical highlighting could time out under heavy query load (<a href="https://github.com/milvus-io/milvus/pull/56271">#56271</a>)</li>
<li>Fixed an issue where empty vector lists could lose their individual boundaries during index creation or loading, including when mixed with null values (<a href="https://github.com/milvus-io/milvus/pull/56273">#56273</a>)</li>
<li>Fixed an issue where segment loading could hang indefinitely during concurrent version updates (<a href="https://github.com/milvus-io/milvus/pull/56275">#56275</a>)</li>
<li>Fixed an issue where existing rows could return incorrect default values after a GEOMETRY field was added to a collection (<a href="https://github.com/milvus-io/milvus/pull/56305">#56305</a>)</li>
<li>Fixed issues where snapshot deletion could leave files behind after storage errors or accidentally remove manifest files belonging to other snapshots with matching ID prefixes (<a href="https://github.com/milvus-io/milvus/pull/56322">#56322</a>, <a href="https://github.com/milvus-io/milvus/pull/56340">#56340</a>)</li>
<li>Fixed an issue where a two-phase import could incorrectly report success after its target collection had been dropped (<a href="https://github.com/milvus-io/milvus/pull/56331">#56331</a>)</li>
<li>Fixed an issue where newly created scalar indexes could fail to load due to a timeout under sustained concurrent search traffic (<a href="https://github.com/milvus-io/milvus/pull/56342">#56342</a>)</li>
<li>Fixed an issue where using <code translate="no">WithGrpcAuthority</code> in the Go SDK could silently discard custom credentials, dialers, and interceptors (<a href="https://github.com/milvus-io/milvus/pull/56345">#56345</a>)</li>
<li>Fixed an issue where queries and searches using <code translate="no">ELEMENT_FILTER</code> could fail or return incorrect results for rows containing multiple elements or collections with entity TTL enabled (<a href="https://github.com/milvus-io/milvus/pull/56374">#56374</a>)</li>
<li>Fixed an issue where <code translate="no">count(*)</code> queries could overcount rows after recovery because replayed inserts made previously retired segments visible again (<a href="https://github.com/milvus-io/milvus/pull/56380">#56380</a>, <a href="https://github.com/milvus-io/milvus/pull/56417">#56417</a>)</li>
<li>Fixed an issue where segment loads could repeatedly fail on resource-exhausted QueryNodes and manual balancing could report success without moving any data (<a href="https://github.com/milvus-io/milvus/pull/56399">#56399</a>, <a href="https://github.com/milvus-io/milvus/pull/56414">#56414</a>)</li>
<li>Fixed an issue where query recovery could select segments with incomplete indexes after schema changes, resulting in inconsistent index readiness reporting (<a href="https://github.com/milvus-io/milvus/pull/56409">#56409</a>)</li>
<li>Fixed an issue where STL_SORT indexes on VARCHAR fields could fail to load or return incorrect query results when their string data reached 2 GiB or more (<a href="https://github.com/milvus-io/milvus/pull/56429">#56429</a>)</li>
<li>Fixed query and GroupBy failures when scalar field values were available only through indexes and eliminated unnecessary raw column loads (<a href="https://github.com/milvus-io/milvus/pull/56436">#56436</a>, <a href="https://github.com/milvus-io/milvus/pull/56442">#56442</a>, <a href="https://github.com/milvus-io/milvus/pull/56567">#56567</a>)</li>
<li>Fixed a crash that could occur when checking collection load progress while a collection was being loaded (<a href="https://github.com/milvus-io/milvus/pull/56458">#56458</a>)</li>
<li>Fixed a potential Linux crash during PBKDF2 password hashing in FIPS builds and rejected invalid password hashing algorithm settings with HTTP 400 (<a href="https://github.com/milvus-io/milvus/pull/56462">#56462</a>)</li>
<li>Fixed an issue where changes to <code translate="no">cipherPlugin.updatePeriodInMinutes</code> did not take effect at runtime and deferred cipher initialization on standby MixCoord nodes (<a href="https://github.com/milvus-io/milvus/pull/56469">#56469</a>)</li>
<li>Fixed an issue where temporary object storage failures during Storage V3 manifest commits could leave flush operations stalled after storage recovered (<a href="https://github.com/milvus-io/milvus/pull/56500">#56500</a>)</li>
<li>Fixed a crash when filter expressions divided <code translate="no">INT64_MIN</code> by <code translate="no">-1</code> or calculated its remainder modulo <code translate="no">-1</code> (<a href="https://github.com/milvus-io/milvus/pull/56505">#56505</a>)</li>
<li>Fixed an issue where writes could remain unavailable after failover because a stale Pulsar exclusive producer prevented the new StreamingNode from taking over the channel (<a href="https://github.com/milvus-io/milvus/pull/56542">#56542</a>)</li>
<li>Fixed an issue where queries and searches on external collections could fail with an unknown field ID immediately after adding a new field (<a href="https://github.com/milvus-io/milvus/pull/56559">#56559</a>)</li>
<li>Fixed an issue where QueryNode or StreamingNode could crash when the system clock moved backward (<a href="https://github.com/milvus-io/milvus/pull/56587">#56587</a>)</li>
<li>Fixed an issue where index creation on regular fields, including newly added nullable fields, could stall after schema changes in collections with functions (<a href="https://github.com/milvus-io/milvus/pull/56590">#56590</a>)</li>
<li>Fixed an issue where importing Parquet files with null values in fixed-size vector or array columns could fail or silently truncate the decoded arrays (<a href="https://github.com/milvus-io/milvus/pull/56599">#56599</a>, <a href="https://github.com/milvus-io/milvus/pull/56711">#56711</a>, <a href="https://github.com/milvus-io/milvus/pull/56783">#56783</a>)</li>
<li>Fixed an issue where Milvus could fail to start after a transient IAM access denial during object storage initialization (<a href="https://github.com/milvus-io/milvus/pull/56608">#56608</a>)</li>
<li>Fixed an issue where grouped searches and grouped hybrid searches could fail when some shards returned no matches (<a href="https://github.com/milvus-io/milvus/pull/56629">#56629</a>)</li>
<li>Fixed incorrect query and delete results caused by dropped filter conditions in compound expressions and prevented text indexes from treating existing struct fields as missing in StorageV2 (<a href="https://github.com/milvus-io/milvus/pull/56632">#56632</a>, <a href="https://github.com/milvus-io/milvus/pull/56668">#56668</a>)</li>
<li>Fixed an issue where SearchIterator could skip results with identical scores across page boundaries and corrected the ordering of nearly equal search scores (<a href="https://github.com/milvus-io/milvus/pull/56642">#56642</a>)</li>
<li>Fixed an issue where users could not delete a source snapshot immediately after a restore job reported completion or failure (<a href="https://github.com/milvus-io/milvus/pull/56647">#56647</a>)</li>
<li>Fixed an issue where <code translate="no">NOT MATCH_ANY</code> filters could incorrectly return newly inserted struct array rows during concurrent text index refreshes (<a href="https://github.com/milvus-io/milvus/pull/56670">#56670</a>, <a href="https://github.com/milvus-io/milvus/pull/56675">#56675</a>, <a href="https://github.com/milvus-io/milvus/pull/56687">#56687</a>, <a href="https://github.com/milvus-io/milvus/pull/56705">#56705</a>)</li>
<li>Fixed a memory leak that caused memory usage to grow during repeated writes of large object (LOB) data (<a href="https://github.com/milvus-io/milvus/pull/56706">#56706</a>)</li>
<li>Fixed an issue where restoring Storage V3 snapshots could lose segment statistics and lead to inaccurate compaction and resource estimates (<a href="https://github.com/milvus-io/milvus/pull/56767">#56767</a>)</li>
<li>Fixed an issue where a source QueryNode failure restarted in-progress segment transfers and delayed failover recovery (<a href="https://github.com/milvus-io/milvus/pull/56776">#56776</a>, <a href="https://github.com/milvus-io/milvus/pull/56779">#56779</a>)</li>
<li>Fixed incorrect text search and analysis results for strings containing embedded NUL bytes and improved validation of phrase matching and highlighting arguments (<a href="https://github.com/milvus-io/milvus/pull/56778">#56778</a>)</li>
<li>Fixed an issue where brief queue spikes could cause read requests to be rejected or searches to fail while retrieving output fields (<a href="https://github.com/milvus-io/milvus/pull/56784">#56784</a>)</li>
<li>Fixed an issue where searches and queries could repeatedly fail or time out because requests continued to be routed to offline QueryNodes (<a href="https://github.com/milvus-io/milvus/pull/56806">#56806</a>, <a href="https://github.com/milvus-io/milvus/pull/56812">#56812</a>, <a href="https://github.com/milvus-io/milvus/pull/56833">#56833</a>)</li>
<li>Fixed an issue where previously deleted rows could reappear in query results after restoring a collection from a snapshot (<a href="https://github.com/milvus-io/milvus/pull/56827">#56827</a>)</li>
<li>Fixed an issue where backfilling nullable vector fields in Storage V3 could cause index builds to appear complete without generating index files and lead to underestimated loading requirements (<a href="https://github.com/milvus-io/milvus/pull/56868">#56868</a>)</li>
<li>Fixed an issue where queries could return deleted entities after batch delete forwarding failed under the Direct policy (<a href="https://github.com/milvus-io/milvus/pull/56875">#56875</a>, <a href="https://github.com/milvus-io/milvus/pull/56921">#56921</a>)</li>
<li>Fixed a connection leak in the Go SDK when client initialization failed after establishing a gRPC connection (<a href="https://github.com/milvus-io/milvus/pull/56876">#56876</a>)</li>
<li>Fixed an issue where index creation could be incorrectly skipped for nullable vector fields in backfilled segments with missing null counts (<a href="https://github.com/milvus-io/milvus/pull/56892">#56892</a>)</li>
<li>Fixed an issue where transient etcd timeouts could prevent Milvus components from starting or cause them to crash during service discovery recovery (<a href="https://github.com/milvus-io/milvus/pull/56904">#56904</a>)</li>
<li>Fixed CA certificate configuration conflicts by isolating settings for individual S3 and GCP filesystems and improved error handling for missing CA files (<a href="https://github.com/milvus-io/milvus/pull/56906">#56906</a>)</li>
</ul>
<h2 id="v307" class="common-anchor-header">v3.0.7<button data-href="#v307" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Release date: November 30, 2026</p>
<table>
<thead>
<tr><th>Milvus Version</th><th>Python SDK Version</th><th>Node.js SDK Version</th><th>Java SDK Version</th><th>Go SDK Version</th></tr>
</thead>
<tbody>
<tr><td>3.0.7</td><td>3.0.4</td><td>3.0.11</td><td>3.0.13</td><td>3.0.1</td></tr>
</tbody>
</table>
<p>We are excited to announce the release of Milvus v3.0.7! This release adds optional Base64 output for float vectors in REST v2, FMINDEX-accelerated regex filtering, SVS by default on Linux x86-64, and Struct and dynamic fields in external tables, along with resource-aware DataNode scheduling, pipelined index building, Import V3 by default, and faster replica failover. Several defaults and Proxy metric names have changed, so review the Improvements section before upgrading.</p>
<h3 id="Features" class="common-anchor-header">Features<button data-href="#Features" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Added opt-in Base64 encoding for FLOAT_VECTOR fields in REST v2 responses via the <code translate="no">Accept-Type-Float-Vector-Encoding: base64</code> header; numeric arrays remain the default (<a href="https://github.com/milvus-io/milvus/pull/55361">#55361</a>)</li>
<li>Accelerated regex filtering on VARCHAR fields with an FMINDEX by using the index to generate candidate rows before RE2 verification (<a href="https://github.com/milvus-io/milvus/pull/55608">#55608</a>, <a href="https://github.com/milvus-io/milvus/pull/55609">#55609</a>, <a href="https://github.com/milvus-io/milvus/pull/55646">#55646</a>, <a href="https://github.com/milvus-io/milvus/pull/55647">#55647</a>, <a href="https://github.com/milvus-io/milvus/pull/55676">#55676</a>)</li>
<li>Enabled SVS (Scalable Vector Search) by default in Linux x86-64 builds and packaged its runtime library with Milvus (<a href="https://github.com/milvus-io/milvus/pull/55720">#55720</a>)</li>
<li>Added support for Struct and dynamic fields in external tables, including expanding Arrow Struct and <code translate="no">List&lt;Struct&gt;</code> columns into selectable child fields (<a href="https://github.com/milvus-io/milvus/pull/55975">#55975</a>)</li>
</ul>
<h3 id="Improvements" class="common-anchor-header">Improvements<button data-href="#Improvements" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Changed DataNode task scheduling to place tasks by estimated CPU and memory instead of fixed scalar slots, so workers with free memory are no longer left idle (<a href="https://github.com/milvus-io/milvus/pull/52982">#52982</a>)</li>
<li>Added a client-side catch-up reader so consumers holding a position from the previous WAL backend can resume after an MQ switch by replaying the old WAL read-only (<a href="https://github.com/milvus-io/milvus/pull/54814">#54814</a>)</li>
<li>Reduced memory copies during binlog import by filtering rows before appending them to field data (<a href="https://github.com/milvus-io/milvus/pull/54897">#54897</a>)</li>
<li>Enabled concurrent object-storage reads by default when DataNode downloads raw data for index builds, and changed the default <code translate="no">common.arrow.ioThreadPoolCoefficient</code> from 0 to 1 (one Arrow IO thread per core, affecting all roles) (<a href="https://github.com/milvus-io/milvus/pull/55285">#55285</a>)</li>
<li>Reduced write and read unavailability after a StreamingNode process crash by removing its session immediately when the supervisor detects the exit, instead of waiting for the etcd lease to expire (<a href="https://github.com/milvus-io/milvus/pull/55345">#55345</a>, <a href="https://github.com/milvus-io/milvus/pull/55351">#55351</a>, <a href="https://github.com/milvus-io/milvus/pull/55354">#55354</a>)</li>
<li>Added per-thread-pool CPU usage metrics (user/system) and corresponding Grafana dashboard panels (<a href="https://github.com/milvus-io/milvus/pull/55387">#55387</a>)</li>
<li>Lowered the default <code translate="no">grpc.client.keepAliveTimeout</code> from 20s to 2s, so requests to a node that loses power or network now fail fast and fail over to other replicas instead of waiting for the full deadline (<a href="https://github.com/milvus-io/milvus/pull/55401">#55401</a>)</li>
<li>Reduced heap object count and GC overhead when importing Parquet files with string sub-fields in struct arrays (<a href="https://github.com/milvus-io/milvus/pull/55440">#55440</a>)</li>
<li>Stopped loading unused primary key statistics for sealed segments on QueryNode workers, reducing memory usage and loading work (<a href="https://github.com/milvus-io/milvus/pull/55444">#55444</a>)</li>
<li>Raised the default Bounded consistency staleness (<code translate="no">common.gracefulTime</code>) from 5s to 60s so that Bounded reads keep succeeding on healthy replicas when a WAL stalls (<a href="https://github.com/milvus-io/milvus/pull/55469">#55469</a>, <a href="https://github.com/milvus-io/milvus/pull/55481">#55481</a>)</li>
<li>Added support for importing from snapshots that contain StorageV2 segments or a mix of StorageV2 and StorageV3 segments (<a href="https://github.com/milvus-io/milvus/pull/55499">#55499</a>)</li>
<li>Pipelined index building across data preparation, build, and upload stages under a shared execution-memory budget, and added GPU build support with CUDA 13.2 (off by default); <code translate="no">dataCoord.slot.indexTaskSlotUsage</code> is deprecated and no longer affects vector index tasks (<a href="https://github.com/milvus-io/milvus/pull/55503">#55503</a>)</li>
<li>Parallelized output field materialization for search and query, backed by a new SEARCH_FANOUT thread pool whose size can be configured at startup and updated at runtime (<a href="https://github.com/milvus-io/milvus/pull/55504">#55504</a>)</li>
<li>Improved element-level filter performance by passing parent-row candidates and null rejection down to element predicates, including MATCH expressions (<a href="https://github.com/milvus-io/milvus/pull/55543">#55543</a>)</li>
<li>Added a resource group (<code translate="no">rg</code>) label to the proxy request count, search vector count, and latency metrics, replacing the <code translate="no">milvus_proxy_resource_group_*</code> metric families; dashboards and alerts that use the removed names must be migrated (<a href="https://github.com/milvus-io/milvus/pull/55572">#55572</a>)</li>
<li>Prevented concurrent segment loads on QueryNode from blocking each other while waiting for native resources (<a href="https://github.com/milvus-io/milvus/pull/55621">#55621</a>)</li>
<li>Reduced GROUP BY overhead by no longer copying keys such as long VARCHAR values when hashing and comparing them (<a href="https://github.com/milvus-io/milvus/pull/55713">#55713</a>, <a href="https://github.com/milvus-io/milvus/pull/55819">#55819</a>)</li>
<li>Upgraded Woodpecker to v0.1.49, reducing WAL latency spikes and fixing a replay stall that could make Strong searches fail after a collection was released and reloaded (<a href="https://github.com/milvus-io/milvus/pull/55722">#55722</a>)</li>
<li>Simplified validation for bulk import from external storage, accepted S3 object keys containing colons, and reused one read-only source storage client per import task (<a href="https://github.com/milvus-io/milvus/pull/55751">#55751</a>)</li>
<li>Added support for projecting a subset of source columns and adding mapped nullable fields online in <code translate="no">milvus-table</code> external collections; target-defined function output fields are now rejected on these collections (<a href="https://github.com/milvus-io/milvus/pull/55836">#55836</a>)</li>
<li>Upgraded milvus-storage to release writer input buffers independently and to renew Azure SAS credentials for long-lived Iceberg readers (<a href="https://github.com/milvus-io/milvus/pull/55826">#55826</a>)</li>
<li>Enforced validation for <code translate="no">preserve_field_ids</code> in CreateCollection and stopped persisting it or returning it from DescribeCollection and snapshots (<a href="https://github.com/milvus-io/milvus/pull/55837">#55837</a>)</li>
<li>Enabled Import V3 by default once all DataNodes, StreamingNodes and DataCoords reach 3.0.7 (<code translate="no">dataCoord.import.enableImportV3: auto</code>); Import V3 cannot be disabled after it activates (<a href="https://github.com/milvus-io/milvus/pull/55968">#55968</a>, <a href="https://github.com/milvus-io/milvus/pull/55969">#55969</a>)</li>
<li>Aligned the console metadata HTTP handlers (<code translate="no">listCollection</code>, <code translate="no">listDatabase</code>, <code translate="no">describeDatabase</code>) with regular Proxy RPC paths: they now pass the authenticated caller’s identity to downstream calls, and <code translate="no">describeDatabase</code> returns HTTP 403 when a non-admin caller lacks privileges on the target database (<a href="https://github.com/milvus-io/milvus/pull/56130">#56130</a>)</li>
</ul>
<h3 id="Bug-fixes" class="common-anchor-header">Bug fixes<button data-href="#Bug-fixes" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Fixed an issue where aggregation queries could return 0 instead of the correct MIN/MAX/SUM (or NULL) when some partial results were empty, and GROUP BY aggregations could fail with a row-count mismatch error (<a href="https://github.com/milvus-io/milvus/pull/54895">#54895</a>)</li>
<li>Fixed a QueryNode crash when an iterative-filter search combined two or more LIKE or regex conditions with AND, and fixed crashes or hangs when segment loading or index file writing failed midway (<a href="https://github.com/milvus-io/milvus/pull/55153">#55153</a>)</li>
<li>Fixed an issue where changing the replica number or resource groups could stall channel handoffs or leave stale cleanup tasks blocking other QueryNodes; LoadBalance now rejects read-only destination nodes (<a href="https://github.com/milvus-io/milvus/pull/54454">#54454</a>)</li>
<li>Fixed an issue where searches using FunctionChain to rewrite <code translate="no">$score</code> returned altered scores or wrong ordering after reduction, grouping, element collapse, or hybrid search fusion; with <code translate="no">norm_score=true</code>, rewritten scores are now normalized using <code translate="no">0.5 + atan(score)/π</code> (<a href="https://github.com/milvus-io/milvus/pull/55342">#55342</a>)</li>
<li>Fixed an issue where MixCoord could grow to thousands of OS threads and several GB of memory under concurrent manifest writes; added <code translate="no">common.storage.manifestFFIConcurrency</code> (default 128) to cap concurrent manifest I/O per process (<a href="https://github.com/milvus-io/milvus/pull/55365">#55365</a>)</li>
<li>Fixed an issue where NumPy imports with an invalid schema were rejected synchronously without a job ID, unlike other import formats; they now create an import job that fails during preimport (<a href="https://github.com/milvus-io/milvus/pull/55414">#55414</a>)</li>
<li>Fixed an issue where valid empty arrays in nullable ARRAY fields were imported as NULL during Parquet bulk import (<a href="https://github.com/milvus-io/milvus/pull/55423">#55423</a>)</li>
<li>Fixed an issue where search and query requests timed out instead of failing over to another replica when a QueryNode worker was evicted but its session was still visible (<a href="https://github.com/milvus-io/milvus/pull/55429">#55429</a>)</li>
<li>Fixed an issue where a collection could get stuck loading after a schema-change DDL was replayed during recovery (<a href="https://github.com/milvus-io/milvus/pull/55445">#55445</a>)</li>
<li>Fixed an issue where Lance external tables ignored the selected snapshot ID and could read data from a different table version (<a href="https://github.com/milvus-io/milvus/pull/55498">#55498</a>)</li>
<li>Fixed an issue where segment loading could stall after a batch load task was rejected, because its reserved memory budget was never released (<a href="https://github.com/milvus-io/milvus/pull/55514">#55514</a>)</li>
<li>Fixed an issue where requests to the coordinator recovered slowly after a coordinator switchover, waiting out retry backoff even when a connection to the new coordinator was already available (<a href="https://github.com/milvus-io/milvus/pull/55560">#55560</a>, <a href="https://github.com/milvus-io/milvus/pull/55561">#55561</a>)</li>
<li>Fixed an issue where snapshot import accepted source data that was incompatible with the target collection schema, such as a different vector type or dimension, mismatched nullability, or a smaller VarChar max_length (<a href="https://github.com/milvus-io/milvus/pull/55591">#55591</a>)</li>
<li>Fixed an issue where enabling mmap on STL_SORT or TRIE scalar indexes could be rejected, and their mmap-backed data was counted as resident memory when checking resources before loading (<a href="https://github.com/milvus-io/milvus/pull/55741">#55741</a>)</li>
<li>Fixed an issue where a failed external collection refresh could be reported as finished with stale results, or lose its failure state and reason (<a href="https://github.com/milvus-io/milvus/pull/55758">#55758</a>)</li>
<li>Fixed an issue where RestoreSnapshot could fail for collections whose struct fields had sub-fields added after creation (<a href="https://github.com/milvus-io/milvus/pull/55761">#55761</a>)</li>
<li>Fixed an issue where deleted entities could still be returned by searches and queries, or deleted-row counts were wrong, when deletes were replayed out of order during load or recovery (<a href="https://github.com/milvus-io/milvus/pull/55899">#55899</a>)</li>
<li>Fixed an issue where WAL messages not yet processed could be dropped when a streaming consumer reconnected, leaving downstream consumers with missing data (<a href="https://github.com/milvus-io/milvus/pull/55824">#55824</a>)</li>
<li>Fixed an issue where segments allocated around a schema change (such as adding a field) could be created with the previous schema version (<a href="https://github.com/milvus-io/milvus/pull/55823">#55823</a>)</li>
<li>Fixed an issue where replicas added by a load-config change were not promoted per resource group and Proxy kept routing with stale shard leaders, delaying when the new replicas began serving queries (<a href="https://github.com/milvus-io/milvus/pull/55844">#55844</a>)</li>
<li>Fixed excessive Proxy memory usage from filter expression parsing by releasing parser references and bounding the expression parse cache by total and per-entry size (<a href="https://github.com/milvus-io/milvus/pull/55846">#55846</a>)</li>
<li>Fixed an issue where WAL recovery could write a growing segment that uses an unknown, newer storage format with the legacy writer; unknown storage versions are now rejected during recovery (<a href="https://github.com/milvus-io/milvus/pull/55888">#55888</a>)</li>
<li>Fixed crashes when loading PQ-based indexes (such as HNSW_PQ) or searching IVF_RABITQ under concurrent workloads by defaulting OPENBLAS_NUM_THREADS to 1 in runtime images (<a href="https://github.com/milvus-io/milvus/pull/55914">#55914</a>)</li>
<li>Fixed an issue where load-time index settings were overridden by build-time parameters, which prevented GPU_CAGRA indexes from loading on CPU-only QueryNodes (<a href="https://github.com/milvus-io/milvus/pull/55980">#55980</a>)</li>
<li>Fixed an issue where external table specs with case-variant or duplicate keys were interpreted differently during validation and during segment loading or index building; specs that set the same key twice are now rejected (<a href="https://github.com/milvus-io/milvus/pull/56052">#56052</a>)</li>
<li>Fixed an issue where external tables on Alibaba Cloud OSS and Tencent COS that use explicit Talon Broker endpoints with non-IAM target roles ignored the configured Talon read mode, and where manifest prewarming failed for external tables on Alibaba Cloud, Tencent Cloud, and GCP (<a href="https://github.com/milvus-io/milvus/pull/56071">#56071</a>, <a href="https://github.com/milvus-io/milvus/pull/56119">#56119</a>)</li>
</ul>
<h2 id="v306" class="common-anchor-header">v3.0.6<button data-href="#v306" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Release date: November 11, 2026</p>
<table>
<thead>
<tr><th>Milvus Version</th><th>Python SDK Version</th><th>Node.js SDK Version</th><th>Java SDK Version</th><th>Go SDK Version</th></tr>
</thead>
<tbody>
<tr><td>3.0.6</td><td>3.0.3</td><td>3.0.6</td><td>3.0.12</td><td>3.0.0</td></tr>
</tbody>
</table>
<p>Milvus 3.0.6 fixes queries that could miss rows, including primary-key lookups on sorted segments and filters that compare two fields on growing segments, along with several issues in rolling upgrades from 2.6 to 3.0. It also adds element-level nulls in Array fields and adding or dropping Struct sub-fields, and reduces import and segment loading overhead.</p>
<h3 id="Improvements" class="common-anchor-header">Improvements<button data-href="#Improvements" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Improved garbage collection safety so that a failed channel metadata lookup no longer lets dropped segments bypass checkpoint protection (<a href="https://github.com/milvus-io/milvus/pull/54031">#54031</a>)</li>
<li>Made sealed indexes that support lazy loading honor the configured cache warmup policy instead of always warming up synchronously (<a href="https://github.com/milvus-io/milvus/pull/54771">#54771</a>)</li>
<li>Reduced memory allocations in DataCoord compaction candidate scanning and compaction logging (<a href="https://github.com/milvus-io/milvus/pull/54888">#54888</a>)</li>
<li>Added <code translate="no">proxy.exprParseCache.enabled</code> and <code translate="no">proxy.exprParseCache.maxEntries</code> configurations to control the expression parser cache (<a href="https://github.com/milvus-io/milvus/pull/54901">#54901</a>)</li>
<li>Improved segment loading resource estimation by splitting resident, private and shared overhead per batch, and upgraded Knowhere, milvus-common and milvus-storage (<a href="https://github.com/milvus-io/milvus/pull/54904">#54904</a>)</li>
<li>Improved RBAC policy listing performance by replacing per-grantee metadata reads with a single bulk scan (<a href="https://github.com/milvus-io/milvus/pull/54908">#54908</a>)</li>
<li>Cleaned up DataCoord cache entries, metrics and channel state left behind by dropped collections (<a href="https://github.com/milvus-io/milvus/pull/54917">#54917</a>)</li>
<li>Added support for element-level nulls in Array fields, nested Array fields, and adding or dropping sub-fields of Struct fields (<a href="https://github.com/milvus-io/milvus/pull/54975">#54975</a>)</li>
<li>Added lightweight snapshot summaries to ListSnapshots (REST <code translate="no">snapshotSummaries</code>, Go SDK <code translate="no">ListSnapshotSummaries</code>), so listing snapshots no longer requires a DescribeSnapshot call per snapshot (<a href="https://github.com/milvus-io/milvus/pull/54981">#54981</a>)</li>
<li>Added Broker IAM and AssumeRole credential support for external tables via <code translate="no">credential_endpoint</code>, limited to endpoints allowed by <code translate="no">common.security.credentialBrokerAllowedEndpoints</code> (<a href="https://github.com/milvus-io/milvus/pull/54990">#54990</a>)</li>
<li>Improved Search and Query on cold or evicted data by running the field and index loads they trigger at high priority, so these loads no longer queue behind low-priority background loading (<a href="https://github.com/milvus-io/milvus/pull/55026">#55026</a>)</li>
<li>Removed the deprecated duplicate metrics <code translate="no">milvus_proxy_collection_sq_latency</code> and <code translate="no">milvus_proxy_collection_mutation_latency</code>; dashboards and alerts should use <code translate="no">milvus_proxy_sq_latency</code> and <code translate="no">milvus_proxy_mutation_latency</code>, which have the same labels and buckets (<a href="https://github.com/milvus-io/milvus/pull/55036">#55036</a>)</li>
<li>Reduced binlog import overhead by tracking the memory size of variable-width fields incrementally instead of rescanning them (<a href="https://github.com/milvus-io/milvus/pull/55055">#55055</a>)</li>
<li>Optimized row routing during import by copying data column by column instead of building per-row maps, reducing CPU and memory overhead for Import V2 and Import V3 resharding (<a href="https://github.com/milvus-io/milvus/pull/55076">#55076</a>)</li>
<li>Reduced BM25 IDF statistics lock contention on QueryNode delegators by moving growing-segment cleanup out of the lock and parallelizing statistics merge and subtraction (<a href="https://github.com/milvus-io/milvus/pull/55127">#55127</a>)</li>
<li>Restricted the AWS credentials used for object storage access to environment credentials and IRSA, so a failed IRSA refresh no longer falls back to the EC2 node role and leaves S3 requests failing with AccessDenied; deployments that rely on EC2 instance-profile credentials must now set <code translate="no">AWS_EC2_METADATA_ENABLE=true</code> (<a href="https://github.com/milvus-io/milvus/pull/55155">#55155</a>)</li>
<li>Preserved the original storage error code when uploading inverted, RTree, text match, or JSON key stats index files fails, so index and stats build tasks can retry transient storage errors and fail fast on permanent ones (<a href="https://github.com/milvus-io/milvus/pull/55169">#55169</a>)</li>
<li>Reduced repeated Parquet footer reads when loading StorageV2 data in multiple batches by sharing parsed footers across the batches of one load operation (<a href="https://github.com/milvus-io/milvus/pull/55215">#55215</a>, <a href="https://github.com/milvus-io/milvus/pull/55233">#55233</a>)</li>
<li>Improved task slot estimation for index build and JSON/text index stats tasks by sizing them on the indexed fields only, especially for external collections (<a href="https://github.com/milvus-io/milvus/pull/55283">#55283</a>)</li>
<li>Added support for describing collections by ID in BatchDescribeCollection (<a href="https://github.com/milvus-io/milvus/pull/55303">#55303</a>)</li>
</ul>
<h3 id="Bug-fixes" class="common-anchor-header">Bug fixes<button data-href="#Bug-fixes" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Fixed an issue where rows deleted in the source table remained visible in a milvus-table external collection after refresh until the collection was reloaded (<a href="https://github.com/milvus-io/milvus/pull/54724">#54724</a>, <a href="https://github.com/milvus-io/milvus/pull/54737">#54737</a>)</li>
<li>Fixed an issue where <code translate="no">count(*)</code> queries failed with “internal count result should only have one column” during a rolling upgrade from 2.6 to 3.0 or a rollback (<a href="https://github.com/milvus-io/milvus/pull/54846">#54846</a>)</li>
<li>Fixed an issue where searching with a query vector of the wrong dimension was reported as a system error instead of a dimension mismatch input error (<a href="https://github.com/milvus-io/milvus/pull/54856">#54856</a>)</li>
<li>Fixed JSON index builds failing on rows with empty stored JSON, and rejected writes containing invalid JSON values instead of storing them (<a href="https://github.com/milvus-io/milvus/pull/54879">#54879</a>)</li>
<li>Fixed an issue where a late import result could revive segments of a collection that had already been dropped (<a href="https://github.com/milvus-io/milvus/pull/54902">#54902</a>)</li>
<li>Fixed an issue where quota and rate-limiting rules, such as denying writes on WAL lag, were not applied to collections that had not yet reported node metrics (<a href="https://github.com/milvus-io/milvus/pull/54909">#54909</a>)</li>
<li>Fixed an issue where disk index builds on nullable vector or embedding-list fields reported success even when supporting files failed to upload, leaving an incomplete index that was never rebuilt (<a href="https://github.com/milvus-io/milvus/pull/54922">#54922</a>, <a href="https://github.com/milvus-io/milvus/pull/54982">#54982</a>)</li>
<li>Fixed an issue where JSON path indexes were ignored for filters on segments with JSON stats, making JSON filters fall back to much slower full-segment scans (<a href="https://github.com/milvus-io/milvus/pull/55007">#55007</a>)</li>
<li>Fixed an issue where primary-key lookups (<code translate="no">pk == x</code>, <code translate="no">pk in [...]</code>) could miss rows on sorted segments, and searches could fail with ErrInconsistentRequery (2200) under upsert workloads (<a href="https://github.com/milvus-io/milvus/pull/55008">#55008</a>)</li>
<li>Fixed an issue where queries and searches that output an ArrayOfVector field from sealed segments (the default output path for external collections) returned vectors without an element type, causing the Go SDK to fail with <code translate="no">unsupported vector array element type None</code> (<a href="https://github.com/milvus-io/milvus/pull/55015">#55015</a>)</li>
<li>Fixed an issue where filters combining <code translate="no">IS NULL</code> or <code translate="no">IS NOT NULL</code> on a non-nullable field with other conditions could produce a result of the wrong length for the last batch, and reduced wasted work in nested AND/OR and GIS filters (<a href="https://github.com/milvus-io/milvus/pull/55060">#55060</a>)</li>
<li>Fixed an issue where searches on collections with a collection or entity TTL could fail with <code translate="no">ErrInconsistentRequery</code> (2200) when a returned row expired between the search and its requery (<a href="https://github.com/milvus-io/milvus/pull/55072">#55072</a>)</li>
<li>Fixed an issue where import jobs started before a rolling upgrade from 2.6 stayed at Importing 99% indefinitely after upgrading to 3.0 (<a href="https://github.com/milvus-io/milvus/pull/55087">#55087</a>)</li>
<li>Fixed an issue where client-canceled requests caused the Proxy to mark a healthy delegator as unavailable and route subsequent requests away from it (<a href="https://github.com/milvus-io/milvus/pull/55096">#55096</a>)</li>
<li>Fixed incorrect grouping in searches and hybrid searches that group results by multiple fields (<a href="https://github.com/milvus-io/milvus/pull/55098">#55098</a>)</li>
<li>Fixed an issue where the proxy request count metric counted some requests twice, for example reporting a failed REST DescribeCollection request as both a success and a failure (<a href="https://github.com/milvus-io/milvus/pull/55143">#55143</a>)</li>
<li>Fixed an issue where restoring a snapshot could lose a segment index’s actual type when it differed from the collection’s index definition, leaving restored collections unable to load (<a href="https://github.com/milvus-io/milvus/pull/55200">#55200</a>)</li>
<li>Fixed an issue where query, count, and search on growing segments could miss matching rows when a filter compared two fields and an earlier batch of rows had been skipped by other conditions (<a href="https://github.com/milvus-io/milvus/pull/55201">#55201</a>)</li>
<li>Fixed an issue where Import V3 reported NumPy or Parquet imports as Completed with zero rows instead of failing when the input did not match the collection schema, for example when no file was named after a required field (<a href="https://github.com/milvus-io/milvus/pull/55203">#55203</a>)</li>
<li>Fixed an issue where DataNode memory was not released after import buckets spilled to disk, which could keep memory usage high during large imports (<a href="https://github.com/milvus-io/milvus/pull/55240">#55240</a>)</li>
<li>Fixed an issue where a newly created collection could record a schema version in coordinator metadata that differed from the one in the WAL (<a href="https://github.com/milvus-io/milvus/pull/55277">#55277</a>)</li>
<li>Fixed an issue where indexes uploaded via streamed writes reported a memory size of zero in index statistics (<a href="https://github.com/milvus-io/milvus/pull/55281">#55281</a>)</li>
<li>Fixed an issue where RESTful v2 hybrid search returned error code 1805 instead of an empty result when no sub-request matched any rows (<a href="https://github.com/milvus-io/milvus/pull/55286">#55286</a>)</li>
<li>Fixed an issue where fields added to a loaded collection were fetched lazily from object storage during queries on Storage V3, slowing queries even when sync warmup was configured (<a href="https://github.com/milvus-io/milvus/pull/55306">#55306</a>)</li>
<li>Fixed an issue where the multi-target balancer could move more segments than intended while earlier balance tasks were still in progress, causing unnecessary segment migrations (<a href="https://github.com/milvus-io/milvus/pull/55312">#55312</a>)</li>
<li>Fixed an issue where importing large amounts of TEXT data could cause DataNode to run out of memory (<a href="https://github.com/milvus-io/milvus/pull/55325">#55325</a>)</li>
</ul>
<h2 id="v305" class="common-anchor-header">v3.0.5<button data-href="#v305" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Release date: October 30, 2026</p>
<table>
<thead>
<tr><th>Milvus Version</th><th>Python SDK Version</th><th>Node.js SDK Version</th><th>Java SDK Version</th><th>Go SDK Version</th></tr>
</thead>
<tbody>
<tr><td>3.0.5</td><td>3.0.2</td><td>3.0.6</td><td>3.0.12</td><td>3.0.0</td></tr>
</tbody>
</table>
<p>We are excited to announce the release of Milvus v3.0.5! This release adds resource-group-aware load status in QueryCoord, reduces memory use in several paths. It also fixes stability issues around coordinator restarts, rolling upgrades and transient etcd errors.</p>
<h3 id="Improvements" class="common-anchor-header">Improvements<button data-href="#Improvements" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Added per-resource-group load percentage and shard-leader readiness in QueryCoord, and tagged each shard leader with its replica’s resource group, so queries can be routed within a single resource group (<a href="https://github.com/milvus-io/milvus/pull/52500">#52500</a>, <a href="https://github.com/milvus-io/milvus/pull/52711">#52711</a>)</li>
<li>Reduced copying in unscored Tantivy term queries by borrowing decoded postings blocks directly (<a href="https://github.com/milvus-io/milvus/pull/54469">#54469</a>)</li>
<li>Upgraded Knowhere to v3.0.17 and moved nullable vector offset mapping behind Knowhere APIs (<a href="https://github.com/milvus-io/milvus/pull/54473">#54473</a>)</li>
<li>Reduced memory allocations when encoding batched RESTful query and search responses by reusing per-request encoding buffers (<a href="https://github.com/milvus-io/milvus/pull/54540">#54540</a>)</li>
<li>Improved text analyzer performance by reusing compiled regexes and per-filter search caches in analyzer filters (<a href="https://github.com/milvus-io/milvus/pull/54570">#54570</a>)</li>
<li>Added an opt-in two-tier mix compaction planner (<code translate="no">dataCoord.compaction.twoTierCompaction</code>, default off) to reduce compaction write amplification (<a href="https://github.com/milvus-io/milvus/pull/54589">#54589</a>)</li>
<li>Reduced timestamp index memory usage when loading small sealed segments (<a href="https://github.com/milvus-io/milvus/pull/54659">#54659</a>)</li>
<li>Added the missing <code translate="no">status=&quot;fail&quot;</code> label to the <code translate="no">internal_storage_op_count</code> metric for failed <code translate="no">get</code> operations; the old unlabeled series stops and the new series starts from zero (<a href="https://github.com/milvus-io/milvus/pull/54637">#54637</a>)</li>
<li>Allowed hyphens in resource group names after the first character, matching the naming rules for partitions (<a href="https://github.com/milvus-io/milvus/pull/54679">#54679</a>)</li>
<li>Reduced memory allocations in compaction merge sort by reusing output columns across records (<a href="https://github.com/milvus-io/milvus/pull/54718">#54718</a>)</li>
</ul>
<h3 id="Bug-fixes" class="common-anchor-header">Bug fixes<button data-href="#Bug-fixes" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Fixed an issue where collections with struct array fields could force-load raw embedding-list vectors on first search or after cache eviction, increasing memory usage and query latency (<a href="https://github.com/milvus-io/milvus/pull/54167">#54167</a>)</li>
<li>Fixed an issue where upserts on CMEK-enabled collections wrote the delete part (primary keys and timestamps) to the WAL without encryption (<a href="https://github.com/milvus-io/milvus/pull/54478">#54478</a>)</li>
<li>Fixed an issue where <code translate="no">ST_DWITHIN</code> filters returned fewer rows on segments with an RTREE index than on unindexed segments; empty geometries no longer match <code translate="no">ST_DWITHIN</code>, consistent with PostGIS (<a href="https://github.com/milvus-io/milvus/pull/54611">#54611</a>)</li>
<li>Fixed an issue where writes to Storage V3 segments could stall after a coordinator restart because the next flush used a column layout that conflicted with the committed manifest (<a href="https://github.com/milvus-io/milvus/pull/54652">#54652</a>)</li>
<li>Fixed an issue where QueryNode could panic while replaying encrypted WAL messages from a dropped database that shared a physical channel with other collections (<a href="https://github.com/milvus-io/milvus/pull/54640">#54640</a>)</li>
<li>Fixed an issue where partial upserts failed on collections with nullable struct array fields when the field was omitted and the batch contained new primary keys (<a href="https://github.com/milvus-io/milvus/pull/54619">#54619</a>)</li>
<li>Fixed an issue where index state was incorrectly reported as Failed when a partition was dropped while the index state was being queried (<a href="https://github.com/milvus-io/milvus/pull/54670">#54670</a>)</li>
<li>Fixed a data race when serializing sync task statistics concurrently with task execution (<a href="https://github.com/milvus-io/milvus/pull/54610">#54610</a>)</li>
<li>Fixed an issue where specifying a non-integer max_length for a field returned a raw parsing error instead of an invalid-parameter error naming the field (<a href="https://github.com/milvus-io/milvus/pull/54694">#54694</a>)</li>
<li>Fixed a panic when stopping MixCoord during rolling upgrades that caused a core dump and left the old pod stuck in Terminating for several minutes (<a href="https://github.com/milvus-io/milvus/pull/54732">#54732</a>)</li>
<li>Fixed an issue where Milvus Backup could not replicate the flush positions returned by FlushAll (<a href="https://github.com/milvus-io/milvus/pull/54745">#54745</a>)</li>
<li>Fixed an issue where MixCoord and other components crashed on transient etcd errors such as leader changes, which could stall scale-down; they now retry and re-watch until etcd recovers (<a href="https://github.com/milvus-io/milvus/pull/54754">#54754</a>)</li>
<li>Fixed an issue where stopping all query nodes of a cluster at the same time could hang for up to the graceful stop timeout (30 minutes by default); renamed <code translate="no">queryNode.standaloneMigrateDataTimeout</code> to <code translate="no">queryNode.migrateDataTimeout</code>, and the old key still works (<a href="https://github.com/milvus-io/milvus/pull/54813">#54813</a>)</li>
<li>Fixed an issue where, after switching the message queue (for example from Pulsar to Woodpecker), query nodes could keep reconnecting from an incompatible position and stop consuming data (<a href="https://github.com/milvus-io/milvus/pull/54811">#54811</a>)</li>
<li>Fixed an issue where fields named after contextual keywords such as <code translate="no">iso</code> or <code translate="no">interval</code> could be created but not used in filter expressions; <code translate="no">LIKE</code>, <code translate="no">AND</code>, <code translate="no">OR</code>, <code translate="no">NOT</code> and <code translate="no">IN</code> are now rejected as field names in any casing when creating a collection or adding a field (<a href="https://github.com/milvus-io/milvus/pull/54770">#54770</a>)</li>
<li>Fixed an issue where the coordinator could crash when a client disconnected during a SuspendNode request while an etcd write was being retried (<a href="https://github.com/milvus-io/milvus/pull/54802">#54802</a>)</li>
</ul>
<h2 id="v304" class="common-anchor-header">v3.0.4<button data-href="#v304" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Release date: October 26, 2026</p>
<table>
<thead>
<tr><th>Milvus Version</th><th>Python SDK Version</th><th>Node.js SDK Version</th><th>Java SDK Version</th><th>Go SDK Version</th></tr>
</thead>
<tbody>
<tr><td>3.0.4</td><td>3.0.2</td><td>3.0.6</td><td>3.0.10</td><td>3.0.0</td></tr>
</tbody>
</table>
<p>We are excited to announce the release of Milvus v3.0.4! This release speeds up bulk import, compaction, and filtered and grouped search, adds lazy column-group loading for Storage V3, and fixes hangs in import, collection loading, and partial-update writes, along with several access control issues and CVEs.</p>
<h3 id="Improvements" class="common-anchor-header">Improvements<button data-href="#Improvements" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Improved sort compaction read throughput by reading input chunks in parallel and prefetching byte ranges eagerly (<a href="https://github.com/milvus-io/milvus/pull/53437">#53437</a>)</li>
<li>Added support for precomputed sparse vectors in external collections backed by Parquet, Lance, and Vortex files (<a href="https://github.com/milvus-io/milvus/pull/53894">#53894</a>)</li>
<li>Refactored Proxy DML tasks into a dedicated package to separate task responsibilities (<a href="https://github.com/milvus-io/milvus/pull/54064">#54064</a>)</li>
<li>Ensured all output fields of a search on sealed segments are filled from the same segment snapshot as the search itself (<a href="https://github.com/milvus-io/milvus/pull/54074">#54074</a>)</li>
<li>Added the <code translate="no">queryNode.segcore.tieredStorage.lazyColumnGroupEnabled</code> option (disabled by default) to defer loading Storage V3 column groups until first access, reducing segment load time and memory usage (<a href="https://github.com/milvus-io/milvus/pull/54169">#54169</a>)</li>
<li>Added <code translate="no">autoIndex.params.sparse.ip.build</code> and <code translate="no">autoIndex.params.sparse.bm25.build</code> to configure sparse AutoIndex build parameters separately for IP and BM25 metrics, falling back to <code translate="no">autoIndex.params.sparse.build</code> (<a href="https://github.com/milvus-io/milvus/pull/54212">#54212</a>)</li>
<li>Reduced health check latency on clusters with large segment metadata by no longer collecting DataCoord self metrics during CheckHealth (<a href="https://github.com/milvus-io/milvus/pull/54214">#54214</a>)</li>
<li>Improved DataCoord import scheduling performance for clusters with many import jobs by indexing import tasks by job ID (<a href="https://github.com/milvus-io/milvus/pull/54202">#54202</a>)</li>
<li>Reduced object storage list requests during garbage collection by scanning obsolete JSON stats prefixes once per GC cycle instead of once per segment (<a href="https://github.com/milvus-io/milvus/pull/54207">#54207</a>)</li>
<li>Improved <code translate="no">ARRAY_LENGTH</code> filter performance on sealed segments by reading lengths from existing array chunk offsets, raising QPS from 102 to 270 on a customer filter workload (<a href="https://github.com/milvus-io/milvus/pull/54321">#54321</a>)</li>
<li>Upgraded grpc-go to v1.84.0 so Proxy releases raw request buffers right after decoding, saving up to the full request size (61.5 MB for an nq=10000, 1536-dim search) of heap per in-flight large search (<a href="https://github.com/milvus-io/milvus/pull/54271">#54271</a>)</li>
<li>Added a hidden <code translate="no">streaming.partialUpdate.enableCAS</code> option (enabled by default) to turn off compare-and-swap checks for partial updates on StreamingNode, trading protection against concurrent stale updates for lower write overhead (<a href="https://github.com/milvus-io/milvus/pull/54249">#54249</a>)</li>
<li>Removed a spurious “status is nil” warning that Proxy logged on every successful query (<a href="https://github.com/milvus-io/milvus/pull/54247">#54247</a>)</li>
<li>Reduced memory allocations when decoding RESTful V2 insert and upsert requests, and stopped logging full request payloads on conversion failures (<a href="https://github.com/milvus-io/milvus/pull/54403">#54403</a>)</li>
<li>Reworked bulk import to assign exact per-file ID ranges after preimport, so import requests return immediately without sizing files up front, and fixed log ID exhaustion during import write retries (<a href="https://github.com/milvus-io/milvus/pull/54416">#54416</a>)</li>
<li>Added startup configuration options to override the interim index algorithm for IP and BM25 sparse vector fields (<a href="https://github.com/milvus-io/milvus/pull/54441">#54441</a>)</li>
<li>Upgraded Go to 1.26.9 and golang.org/x/net to v0.60.0 to address CVE-2026-78667, CVE-2026-97031, and CVE-2026-78669 (<a href="https://github.com/milvus-io/milvus/pull/54451">#54451</a>)</li>
<li>Improved search group-by on typed JSON paths in sealed segments by reading VARCHAR, BOOL, and integer group keys from JSON shredding stats instead of parsing raw JSON (<a href="https://github.com/milvus-io/milvus/pull/54456">#54456</a>)</li>
<li>Upgraded OpenTelemetry to 1.45.0 and cilium/ebpf to 0.22.0, and updated curl, tar, zlib, and glibc in runtime images to address CVE-2026-81870 and CVE-2026-10722 (<a href="https://github.com/milvus-io/milvus/pull/54461">#54461</a>)</li>
<li>Reduced redundant query-term conversion for indexed ARRAY_CONTAINS filters by converting terms only on cache miss (<a href="https://github.com/milvus-io/milvus/pull/54459">#54459</a>, <a href="https://github.com/milvus-io/milvus/pull/54465">#54465</a>)</li>
<li>Improved import throughput by scheduling import tasks continuously instead of waiting for each batch to finish (<a href="https://github.com/milvus-io/milvus/pull/54471">#54471</a>)</li>
<li>Added support for cluster-local Flush and FlushAll on both primary and secondary clusters in CDC replication setups (<a href="https://github.com/milvus-io/milvus/pull/54502">#54502</a>)</li>
<li>Isolated search fan-out work (PK filling, distance refinement, and output field materialization) into a dedicated thread pool so that searches no longer queue behind field and index loading (<a href="https://github.com/milvus-io/milvus/pull/54524">#54524</a>)</li>
</ul>
<h3 id="Bug-fixes" class="common-anchor-header">Bug fixes<button data-href="#Bug-fixes" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Fixed an issue where a transient etcd read failure during startup could make the timestamp allocator issue timestamps older than previously allocated ones (<a href="https://github.com/milvus-io/milvus/pull/51762">#51762</a>)</li>
<li>Fixed an issue where import jobs could hang forever and block a pchannel’s checkpoint, which previously required manual etcd repair and a StreamingNode restart (<a href="https://github.com/milvus-io/milvus/pull/54111">#54111</a>)</li>
<li>Fixed a Go SDK panic when inserting rows into collections with Timestamptz or Geometry fields (<a href="https://github.com/milvus-io/milvus/pull/54131">#54131</a>)</li>
<li>Fixed high write latency and write backlogs on a shard when partial updates were running, where each partial-update commit blocked all other writes on the same vchannel; partial updates now only block writes that touch the same primary keys (<a href="https://github.com/milvus-io/milvus/pull/54215">#54215</a>)</li>
<li>Fixed an issue where collection loading could hang indefinitely when a segment load or channel watch request got stuck; QueryCoord now enforces <code translate="no">queryCoord.channelTaskTimeout</code> (default 2 min) and <code translate="no">queryCoord.segmentTaskTimeout</code> (default 5 min) per task step, so increase the segment timeout if individual segment loads take longer (<a href="https://github.com/milvus-io/milvus/pull/54217">#54217</a>)</li>
<li>Fixed an issue where slow L0 compaction manifest commits on Storage V3 could stall flush and segment info requests in DataCoord (<a href="https://github.com/milvus-io/milvus/pull/54186">#54186</a>)</li>
<li>Fixed a potential crash when accessing AWS S3 storage, caused by native libraries bundling separate copies of the AWS runtime (<a href="https://github.com/milvus-io/milvus/pull/54192">#54192</a>)</li>
<li>Fixed an issue where low-priority segment loads (for example, during scale-down or balancing) loaded raw field data at high priority, competing with other loads and increasing search latency (<a href="https://github.com/milvus-io/milvus/pull/54335">#54335</a>)</li>
<li>Fixed an issue where loading StorageV3 packed scalar indexes (STL_SORT, MARISA) could use more memory than budgeted, and where load failures did not stop in-flight downloads promptly (<a href="https://github.com/milvus-io/milvus/pull/54359">#54359</a>)</li>
<li>Fixed an issue where GROUP BY aggregation queries with ORDER BY and LIMIT could return incomplete or incorrect aggregate values when results were merged across segments and nodes (<a href="https://github.com/milvus-io/milvus/pull/54393">#54393</a>)</li>
<li>Fixed an issue where, with authorization enabled, non-root users could access client telemetry administration APIs; these APIs now require the root user (<a href="https://github.com/milvus-io/milvus/pull/54408">#54408</a>)</li>
<li>Fixed an issue where users could view import job details for collections they lacked Import permission on by specifying a different database or a historical collection name (<a href="https://github.com/milvus-io/milvus/pull/54449">#54449</a>)</li>
<li>Fixed an issue where requests waiting on a QueryNode segment load could hang indefinitely, missing both load completion and cancellation (<a href="https://github.com/milvus-io/milvus/pull/54452">#54452</a>)</li>
<li>Fixed an issue where search aggregation <code translate="no">top_hits</code> could return the least similar results instead of the most similar ones for L2 and Hamming metrics when buckets were truncated (<a href="https://github.com/milvus-io/milvus/pull/54458">#54458</a>)</li>
<li>Fixed an issue where hybrid search with group-by could fail when output fields were returned from multiple shards (<a href="https://github.com/milvus-io/milvus/pull/54457">#54457</a>)</li>
<li>Fixed an issue where partial upserts that omitted a nullable or default-valued TIMESTAMPTZ field could fail or reject valid requests when new primary keys were present (<a href="https://github.com/milvus-io/milvus/pull/54460">#54460</a>, <a href="https://github.com/milvus-io/milvus/pull/54464">#54464</a>)</li>
<li>Fixed a memory leak when computing word-level MinHash signatures (<a href="https://github.com/milvus-io/milvus/pull/54463">#54463</a>)</li>
<li>Fixed an issue where RESTful v2 search silently ignored explicit group-by parameters such as a non-positive <code translate="no">groupSize</code> or <code translate="no">strictGroupSize</code>; invalid values are now rejected instead of falling back to defaults (<a href="https://github.com/milvus-io/milvus/pull/54466">#54466</a>)</li>
<li>Fixed an issue where Strong-consistency queries could wait for the next periodic time tick even after preceding writes had already been applied (<a href="https://github.com/milvus-io/milvus/pull/54501">#54501</a>)</li>
<li>Fixed an issue where the channel checkpoint stopped advancing for idle collections with TEXT fields after inserted data had been persisted while the segment remained Growing (<a href="https://github.com/milvus-io/milvus/pull/54538">#54538</a>)</li>
<li>Fixed an issue where snapshot manifests written by one Milvus version could fail to decode in another version; snapshot manifests are now self-describing Avro files (<a href="https://github.com/milvus-io/milvus/pull/54549">#54549</a>)</li>
<li>Fixed an issue where querying the replicate configuration on a cluster without replication configured blocked until the request timed out, and made replicate streams back off when the secondary rejects every message (<a href="https://github.com/milvus-io/milvus/pull/54555">#54555</a>)</li>
<li>Fixed an issue where partitions created after LoadCollection on a CDC secondary cluster were not loaded, causing queries on the secondary to miss their data (<a href="https://github.com/milvus-io/milvus/pull/54561">#54561</a>)</li>
<li>Fixed an issue where successful upserts counted the reported value twice in proxy metrics, overstating the reported amount (<a href="https://github.com/milvus-io/milvus/pull/54605">#54605</a>)</li>
</ul>
<h2 id="v303" class="common-anchor-header">v3.0.3<button data-href="#v303" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Release date: October 14, 2026</p>
<table>
<thead>
<tr><th>Milvus Version</th><th>Python SDK Version</th><th>Node.js SDK Version</th><th>Java SDK Version</th><th>Go SDK Version</th></tr>
</thead>
<tbody>
<tr><td>3.0.3</td><td>3.0.2</td><td>3.0.6</td><td>3.0.10</td><td>3.0.0</td></tr>
</tbody>
</table>
<p>We are excited to announce the release of Milvus v3.0.3! This release brings Function Chain to Hybrid Search, element-level partial updates for Array, Struct, and JSON fields, and <code translate="no">IS NULL</code> filtering on nullable vector fields, along with security hardening and a broad set of stability fixes; note the breaking changes to legacy V1 REST routes on the metrics port, binlog import privileges, and the default Pulsar producer access mode.</p>
<h3 id="Features" class="common-anchor-header">Features<button data-href="#Features" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Added Function Chain support to Hybrid Search, letting a top-level L2 chain starting with <code translate="no">merge</code> define fusion and reranking and letting each sub-search run its own L0/L1 chain before fusion (<a href="https://github.com/milvus-io/milvus/pull/53541">#53541</a>)</li>
<li>Added support for replacing individual Array elements, Struct array elements or their sub-fields, and JSON paths in partial updates, available in the Go SDK and REST v2 (<a href="https://github.com/milvus-io/milvus/pull/53746">#53746</a>)</li>
<li>Added dynamic field support to function chains in search and hybrid search (<a href="https://github.com/milvus-io/milvus/pull/54011">#54011</a>)</li>
<li>Added support for <code translate="no">IS NULL</code> and <code translate="no">IS NOT NULL</code> filter expressions on nullable vector fields, with batched validity checks for efficient evaluation (<a href="https://github.com/milvus-io/milvus/pull/54020">#54020</a>)</li>
</ul>
<h3 id="Improvements" class="common-anchor-header">Improvements<button data-href="#Improvements" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Added optional root authentication for management endpoints on the metrics port (<code translate="no">common.security.adminAuthEnabled</code>, disabled by default) and redacted credentials and other sensitive values from configuration dumps, HTTP responses and logs (<a href="https://github.com/milvus-io/milvus/pull/53499">#53499</a>)</li>
<li>Preserved the primary keys of existing entities in full upsert on AutoID collections, assigning new IDs only to keys that are not found; such upserts now require the collection to be loaded (<a href="https://github.com/milvus-io/milvus/pull/53511">#53511</a>)</li>
<li>Added snappy and s2 gRPC compression algorithms, made the zstd codec configurable, and hardened gRPC decompression against oversized allocations (<a href="https://github.com/milvus-io/milvus/pull/53598">#53598</a>)</li>
<li>Blocked import paths that point into Milvus’s internal storage directories and required the new cluster-level <code translate="no">ImportBinlog</code> privilege for binlog (<code translate="no">backup=true</code>) and L0 imports; this breaks non-admin roles that have only the collection-level <code translate="no">Import</code> privilege until they are granted <code translate="no">ImportBinlog</code> (<a href="https://github.com/milvus-io/milvus/pull/53680">#53680</a>)</li>
<li>Optimized bitset writes for Tantivy-backed index lookups, making writes of contiguous doc IDs about 7x faster in microbenchmarks (<a href="https://github.com/milvus-io/milvus/pull/53700">#53700</a>)</li>
<li>Reduced redundant payload and metadata copies in the C++ query execution path (<a href="https://github.com/milvus-io/milvus/pull/53756">#53756</a>)</li>
<li>Deferred loading of JSON stats for sealed segments until first use when warmup is disabled, so segments whose JSON stats are never queried no longer pay the load cost (<a href="https://github.com/milvus-io/milvus/pull/53888">#53888</a>)</li>
<li>Added an optional QueryCoord precheck that estimates memory and local disk demand before loading collections or partitions, with per-resource-group demand metrics (<a href="https://github.com/milvus-io/milvus/pull/53905">#53905</a>)</li>
<li>Reduced per-chunk overhead in filter expressions and group-by search on sealed segments by reading data through the request-pinned column snapshot (<a href="https://github.com/milvus-io/milvus/pull/53984">#53984</a>)</li>
<li>Accelerated RPC protobuf decoding with the fastPB decoder for search, query, insert, and upsert paths, enabled by default and controllable via <code translate="no">common.enableFastPB</code> (<a href="https://github.com/milvus-io/milvus/pull/53995">#53995</a>, <a href="https://github.com/milvus-io/milvus/pull/54003">#54003</a>)</li>
<li>Removed the legacy non-underscore <code translate="no">/api/v1/*</code> REST routes (including <code translate="no">/api/v1/health</code>) from the metrics port and added <code translate="no">proxy.http.enableV1</code> to disable the remaining V1 APIs; this is a breaking change, so clients should migrate to the V2 REST API or a gRPC SDK and use <code translate="no">/healthz</code> or <code translate="no">/livez</code> for health probes (<a href="https://github.com/milvus-io/milvus/pull/54028">#54028</a>)</li>
<li>Pinned the analyzer stemmer independently of Tantivy so built-in and custom analyzers keep producing the same stemmed tokens for existing text indexes across Tantivy upgrades (<a href="https://github.com/milvus-io/milvus/pull/54097">#54097</a>)</li>
<li>Reduced the delay in delivering completed asynchronous segcore results under heavy executor load, so finished results are released sooner instead of waiting behind queued work (<a href="https://github.com/milvus-io/milvus/pull/54127">#54127</a>)</li>
</ul>
<h3 id="Bug-fixes" class="common-anchor-header">Bug fixes<button data-href="#Bug-fixes" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Fixed an issue where a two-phase import job with a <code translate="no">timeout</code> that expired during commit was failed and rolled back, removing data that was already visible to queries, and where dropping an import job did not stop its running tasks on DataNodes (<a href="https://github.com/milvus-io/milvus/pull/53481">#53481</a>)</li>
<li>Fixed an issue where, with Pulsar as the WAL, a StreamingNode could keep writing to a channel after another node took it over, causing committed rows to be lost; the default <code translate="no">pulsar.producerAccessMode</code> is now <code translate="no">exclusive</code>, which requires Pulsar 2.8.0 or later (<a href="https://github.com/milvus-io/milvus/pull/53539">#53539</a>)</li>
<li>Fixed an issue where Milvus standalone deployed with Docker Compose or <code translate="no">standalone_embed.sh</code> could fail to write to bind-mounted data directories owned by root, on both fresh installs and upgrades (<a href="https://github.com/milvus-io/milvus/pull/53564">#53564</a>, <a href="https://github.com/milvus-io/milvus/pull/53615">#53615</a>)</li>
<li>Fixed an issue where searches on growing segments with an interim index could intermittently fail with reduce errors while data was being inserted concurrently (<a href="https://github.com/milvus-io/milvus/pull/53574">#53574</a>)</li>
<li>Fixed an issue where a StreamingNode could use the wrong Woodpecker mode when <code translate="no">AlterWAL</code> ran right after the Woodpecker storage config was updated, which caused WAL recovery to hang after the next restart (<a href="https://github.com/milvus-io/milvus/pull/53584">#53584</a>)</li>
<li>Fixed an issue where inserts into collections with geometry fields could stall under sustained GIS query load when the geometry cache was enabled (<a href="https://github.com/milvus-io/milvus/pull/53609">#53609</a>)</li>
<li>Fixed an issue where Milvus could hang during shutdown or block on logging calls when the log output was stuck (<a href="https://github.com/milvus-io/milvus/pull/53625">#53625</a>)</li>
<li>Fixed an issue where refreshing an external collection from an invalid Milvus snapshot source, or from snapshot metadata that was malformed or used an unsupported version, did not fail promptly and could stay pending until timeout (<a href="https://github.com/milvus-io/milvus/pull/53695">#53695</a>, <a href="https://github.com/milvus-io/milvus/pull/54034">#54034</a>)</li>
<li>Fixed an issue where LIKE queries containing NUL characters on ngram-indexed fields could crash the QueryNode or return incorrect matches (<a href="https://github.com/milvus-io/milvus/pull/53711">#53711</a>)</li>
<li>Fixed an issue where the health check endpoint reported a node as ready before all of its components had finished registering (<a href="https://github.com/milvus-io/milvus/pull/53735">#53735</a>)</li>
<li>Fixed an issue where loading a collection could report completion while skipping recovered segments that had only a committed V3 manifest, leaving their data missing from query results (<a href="https://github.com/milvus-io/milvus/pull/53782">#53782</a>)</li>
<li>Fixed an issue where cross-bucket snapshot copies of large objects (around 2 GB) could time out on OSS; objects above the new configurable <code translate="no">minio.multipartCopyThreshold</code> (default 1 GiB) are now copied with server-side multipart copy (<a href="https://github.com/milvus-io/milvus/pull/53789">#53789</a>)</li>
<li>Fixed an issue where snapshot operations (create, drop, pin, unpin, export, and restore) could be throttled or rejected by collection DDL rate limits and DDL force-deny (<a href="https://github.com/milvus-io/milvus/pull/53791">#53791</a>)</li>
<li>Fixed an issue where Parquet import stored NULL instead of the field’s default value for null rows in nullable Timestamptz fields (<a href="https://github.com/milvus-io/milvus/pull/53808">#53808</a>)</li>
<li>Fixed an issue where model-based rerankers could assign scores to the wrong documents when the rerank service returned results in a different order, producing incorrectly ranked search results (<a href="https://github.com/milvus-io/milvus/pull/53813">#53813</a>)</li>
<li>Fixed an issue where search and query requests could fail with <code translate="no">collection not loaded</code> for an extended period after a channel was rebalanced to another QueryNode (<a href="https://github.com/milvus-io/milvus/pull/53814">#53814</a>)</li>
<li>Fixed an issue where grouping search with strict group size could return groups with fewer than <code translate="no">group_size</code> results even when enough matching entities existed (<a href="https://github.com/milvus-io/milvus/pull/53899">#53899</a>)</li>
<li>Fixed an issue where users could view metadata of collections they had no access to through DescribeCollection, and could call segment-info and replica RPCs without the required privileges (<a href="https://github.com/milvus-io/milvus/pull/54033">#54033</a>)</li>
<li>Fixed an issue where <code translate="no">phrase_match</code> could match documents containing a repeated query term only once, and improved phrase-match performance by upgrading Tantivy (<a href="https://github.com/milvus-io/milvus/pull/54030">#54030</a>)</li>
<li>Fixed an issue where a malformed sparse vector in a Search or HybridSearch request could cause a heap out-of-bounds write in the query node; such requests are now rejected with <code translate="no">ParameterInvalid</code> (<a href="https://github.com/milvus-io/milvus/pull/54035">#54035</a>)</li>
<li>Fixed an issue where index build progress could miss committed import data or report Finished while flushed segments were still waiting to be sorted and indexed (<a href="https://github.com/milvus-io/milvus/pull/54037">#54037</a>)</li>
<li>Fixed an issue where RESTful insert and upsert returned success but stored JSON strings without quotes or silently rewrote numeric values; such inputs are now preserved or rejected, a <code translate="no">compatibilityMode</code> option restores the legacy conversion, and previously written rows are not repaired (<a href="https://github.com/milvus-io/milvus/pull/54072">#54072</a>)</li>
</ul>
<h2 id="v302" class="common-anchor-header">v3.0.2<button data-href="#v302" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Release date: September 20, 2026</p>
<table>
<thead>
<tr><th>Milvus Version</th><th>Python SDK Version</th><th>Node.js SDK Version</th><th>Java SDK Version</th><th>Go SDK Version</th></tr>
</thead>
<tbody>
<tr><td>3.0.2</td><td>3.0.2</td><td>3.0.6</td><td>3.0.10</td><td>3.0.0</td></tr>
</tbody>
</table>
<p>We are excited to announce the release of Milvus v3.0.2! This release focuses on search and query performance — removing hot-path contention in filtered search, group-by, and index building — along with stronger external collection and Storage V2 support, and a broad set of stability fixes across streaming, compaction, and index management.</p>
<h3 id="Improvements" class="common-anchor-header">Improvements<button data-href="#Improvements" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Optimized ARRAY filtering by merging chained contains predicates into a single <code translate="no">ContainsAny</code>/<code translate="no">ContainsAll</code> expression in the query planner (<a href="https://github.com/milvus-io/milvus/pull/52365">#52365</a>)</li>
<li>Added support for custom S3-compatible endpoints in external collections via the <code translate="no">extfs.endpoint_url</code> option, with validation of unsafe or conflicting endpoint settings (<a href="https://github.com/milvus-io/milvus/pull/52814">#52814</a>)</li>
<li>Unified Bloom and Roaring membership filters behind a single <code translate="no">membership_match</code> expression, with matching Go client support for building and querying both filter types (<a href="https://github.com/milvus-io/milvus/pull/53019">#53019</a>)</li>
<li>Reduced write amplification during Tantivy-based index building, lowering disk I/O for text match, NGRAM, and JSON key stats indexes (<a href="https://github.com/milvus-io/milvus/pull/53057">#53057</a>)</li>
<li>Added admission control on RESTful v2 DQL endpoints that returns HTTP 429 with <code translate="no">Retry-After</code> before request decoding when the proxy query queue is full (<a href="https://github.com/milvus-io/milvus/pull/53111">#53111</a>)</li>
<li>Reduced an atomic refcount hotspot in the scalar filter evaluation path that accounted for ~48% of leaf CPU time in search, improving filtered search throughput (<a href="https://github.com/milvus-io/milvus/pull/53167">#53167</a>)</li>
<li>Improved storage thread pool scalability by replacing the hand-rolled implementation with <code translate="no">folly::CPUThreadPoolExecutor</code> and restoring elastic worker scaling (<a href="https://github.com/milvus-io/milvus/pull/53184">#53184</a>)</li>
<li>Improved REST access log matching so formatters are matched against the parsed URL path, and configured methods now apply to requests carrying query parameters (<a href="https://github.com/milvus-io/milvus/pull/53147">#53147</a>)</li>
<li>Added idempotent broadcast support so retried requests no longer create duplicate tasks, with <code translate="no">BulkImport</code> as the first adopter (<a href="https://github.com/milvus-io/milvus/pull/53228">#53228</a>)</li>
<li>Added configurable sentence split characters for the Lindera tokenizer, allowing user dictionary entries containing punctuation to match as a single token (<a href="https://github.com/milvus-io/milvus/pull/53287">#53287</a>)</li>
<li>Added a cluster-version gate that automatically enables write-before function materialization only after all nodes finish upgrading, avoiding mixed-version inconsistency during rolling upgrades (<a href="https://github.com/milvus-io/milvus/pull/53261">#53261</a>)</li>
<li>Upgraded Woodpecker to v0.1.42, fixing WAL recovery failures on finalized empty segments and improving append-path stability and metrics (<a href="https://github.com/milvus-io/milvus/pull/53295">#53295</a>)</li>
<li>Reduced per-chunk atomic and reference-count overhead in the search and query hot path by pinning a sealed segment snapshot once per request (<a href="https://github.com/milvus-io/milvus/pull/53301">#53301</a>)</li>
<li>Improved partial update latency by replacing TimeTick waits with snapshot-based optimistic locking, and refined AutoID handling so existing primary keys are preserved and returned IDs keep the input order (<a href="https://github.com/milvus-io/milvus/pull/53337">#53337</a>)</li>
<li>Reduced redundant row-view construction when grouping search results by VARCHAR or JSON fields on sealed segments, lowering group-by search overhead (<a href="https://github.com/milvus-io/milvus/pull/53500">#53500</a>)</li>
<li>Added a compliance API that reports load configuration convergence globally and per resource group, covering replica serviceability, query visibility, residual resources and WAL placement (<a href="https://github.com/milvus-io/milvus/pull/53517">#53517</a>)</li>
</ul>
<h3 id="Bug-fixes" class="common-anchor-header">Bug fixes<button data-href="#Bug-fixes" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Fixed an issue where queries could return incorrect results after a struct array field was dropped and re-added (<a href="https://github.com/milvus-io/milvus/pull/52921">#52921</a>)</li>
<li>Fixed SASL/SCRAM-SHA-256 authentication failures when connecting to Apache Kafka 4.x brokers by upgrading librdkafka to 2.6.1 (<a href="https://github.com/milvus-io/milvus/pull/53086">#53086</a>)</li>
<li>Fixed an issue where all channels of a replica were assigned to a single query node, causing repeated out-of-memory kills and leaving the replica unserviceable (<a href="https://github.com/milvus-io/milvus/pull/53094">#53094</a>)</li>
<li>Fixed repeated WAL fencing that stalled writes on a PChannel for 45-60 seconds every few minutes under sustained ingest (<a href="https://github.com/milvus-io/milvus/pull/53118">#53118</a>)</li>
<li>Fixed Storage V2 compaction dropping valid physical group paths, which could misalign packed column indexes in compacted segments (<a href="https://github.com/milvus-io/milvus/pull/53202">#53202</a>)</li>
<li>Fixed compaction logs printing collection encryption keys and object storage credentials (<a href="https://github.com/milvus-io/milvus/pull/53226">#53226</a>)</li>
<li>Fixed stale struct array offset aliases that could surface incorrect data after a sealed segment was reopened (<a href="https://github.com/milvus-io/milvus/pull/53154">#53154</a>)</li>
<li>Fixed file resource synchronization running before any resource was added, which could clear node-local files on startup or node registration (<a href="https://github.com/milvus-io/milvus/pull/53170">#53170</a>)</li>
<li>Fixed an issue where an incomplete binlog chunk could be silently treated as fully read, risking missing data in query and compaction results (<a href="https://github.com/milvus-io/milvus/pull/53263">#53263</a>)</li>
<li>Fixed an issue where storage of dropped segments was never reclaimed for collections without any active index (<a href="https://github.com/milvus-io/milvus/pull/53252">#53252</a>)</li>
<li>Fixed inaccurate resource estimation when loading sparse vector indexes, which could lead to incorrect raw-data handling and repeated warnings on QueryNode (<a href="https://github.com/milvus-io/milvus/pull/53249">#53249</a>)</li>
<li>Fixed an issue where a frozen streaming node outside the primary resource group could be unfrozen unexpectedly during rebalancing (<a href="https://github.com/milvus-io/milvus/pull/53229">#53229</a>)</li>
<li>Fixed a failure to connect to Google Cloud Storage where GCP credentials (IAM and HMAC) were not registered before the chunk manager pre-check (<a href="https://github.com/milvus-io/milvus/pull/53288">#53288</a>)</li>
<li>Fixed an issue where C++ logs were unexpectedly written to the <code translate="no">/tmp</code> directory instead of being forwarded to the unified log output (<a href="https://github.com/milvus-io/milvus/pull/53293">#53293</a>)</li>
<li>Fixed backfill commits failing with an HTTP 500 error when a Spark result spanned multiple partitions (<a href="https://github.com/milvus-io/milvus/pull/53346">#53346</a>)</li>
<li>Fixed a memory leak in DataNode where a canceled index-build or analyze task never released the native memory of the object it had already built (<a href="https://github.com/milvus-io/milvus/pull/53348">#53348</a>)</li>
<li>Fixed an issue where binlog import failed when a nullable vector field had no binlog files (<a href="https://github.com/milvus-io/milvus/pull/53363">#53363</a>)</li>
<li>Fixed incomplete or incorrect output fields when search and query requests read external table data (<a href="https://github.com/milvus-io/milvus/pull/53372">#53372</a>, <a href="https://github.com/milvus-io/milvus/pull/53385">#53385</a>)</li>
<li>Fixed duplicated sparse-vector rows and partition IDs in REST requests, plus memory ownership and cleanup issues that could cause crashes or leaks when queries exited early (<a href="https://github.com/milvus-io/milvus/pull/53402">#53402</a>)</li>
<li>Fixed an issue where a compaction reporting completion without a result payload could crash DataCoord or leave the compaction task stuck instead of being cleanly retried (<a href="https://github.com/milvus-io/milvus/pull/53443">#53443</a>)</li>
<li>Fixed an issue where properties of external data files were dropped when building segment manifests, causing external collections to lose source file metadata (<a href="https://github.com/milvus-io/milvus/pull/53444">#53444</a>)</li>
<li>Fixed a QueryNode crash that could occur when handling <code translate="no">count(*)</code> requests at debug log level, notably during rolling upgrades (<a href="https://github.com/milvus-io/milvus/pull/53474">#53474</a>)</li>
<li>Fixed an issue where index and stats build tasks kept consuming worker resources after their segment, index, or collection had been dropped, and improved cleanup of orphaned index files (<a href="https://github.com/milvus-io/milvus/pull/53515">#53515</a>)</li>
<li>Fixed local storage path handling so that data written by different components always lands where readers and garbage collection expect it, with automatic upgrade for existing local deployments (<a href="https://github.com/milvus-io/milvus/pull/53530">#53530</a>)</li>
<li>Fixed index build tasks retrying forever when a segment contained malformed JSON documents; such builds now fail fast instead of consuming worker resources indefinitely (<a href="https://github.com/milvus-io/milvus/pull/53531">#53531</a>)</li>
<li>Fixed concurrent snapshot restores targeting the same collection: restores are now serialized and a restore to an existing target is rejected with a clear “already exists in database” error instead of racing or leaking resources (<a href="https://github.com/milvus-io/milvus/pull/53586">#53586</a>)</li>
<li>Fixed binary encryption keys being corrupted across storage interfaces and misaligned cursors in projected Storage V2 packed readers by upgrading milvus-storage (<a href="https://github.com/milvus-io/milvus/pull/53569">#53569</a>)</li>
</ul>
<h2 id="v301" class="common-anchor-header">v3.0.1<button data-href="#v301" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Release date: September 9, 2026</p>
<table>
<thead>
<tr><th>Milvus Version</th><th>Python SDK Version</th><th>Node.js SDK Version</th><th>Java SDK Version</th><th>Go SDK Version</th></tr>
</thead>
<tbody>
<tr><td>3.0.1</td><td>3.0.1</td><td>3.0.5</td><td>3.0.9</td><td>3.0.0</td></tr>
</tbody>
</table>
<p>We are excited to announce the release of Milvus v3.0.1! This release adds REST v2 snapshot management, expanded reranking capabilities, and TEXT field support in the Go client and RESTful API, alongside performance improvements and fixes for Storage V3, data consistency, and security.</p>
<h3 id="Features-improvements" class="common-anchor-header">Features improvements<button data-href="#Features-improvements" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Added REST v2 APIs for collection-scoped native snapshot management and asynchronous restoration (<a href="https://github.com/milvus-io/milvus/pull/52118">#52118</a>, <a href="https://github.com/milvus-io/milvus/pull/52172">#52172</a>)</li>
<li>Added a configurable result-count threshold to control Take output path selection for search and query operations (<a href="https://github.com/milvus-io/milvus/pull/52437">#52437</a>)</li>
<li>Added TEXT field support to the Go client and RESTful API (<a href="https://github.com/milvus-io/milvus/pull/52450">#52450</a>)</li>
<li>Added configurable initial and maximum read IOPS rates for External Tables (<a href="https://github.com/milvus-io/milvus/pull/52503">#52503</a>)</li>
<li>Added an opt-in setting for external collection refresh jobs to wait until all segments are indexed before reporting completion, without delaying data publication (<a href="https://github.com/milvus-io/milvus/pull/52712">#52712</a>)</li>
<li>Added L1 reranking support to search function chains (<a href="https://github.com/milvus-io/milvus/pull/52745">#52745</a>)</li>
<li>Added weighted RRF reranking with optional per-ANN-request weights across FunctionScore, REST, legacy hybrid search, and the Go client (<a href="https://github.com/milvus-io/milvus/pull/52891">#52891</a>, <a href="https://github.com/milvus-io/milvus/pull/52926">#52926</a>)</li>
</ul>
<h3 id="Stability-improvements" class="common-anchor-header">Stability improvements<button data-href="#Stability-improvements" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Improved memory safety in geometry RTree indexes and caches, and handling of unparseable WKB and empty-geometry queries (<a href="https://github.com/milvus-io/milvus/pull/51312">#51312</a>)</li>
<li>Improved memory management by restoring process-wide transient-memory budgeting and correcting memory estimates for concurrent Storage V2/V3 field loading and scalar V3 index loading (<a href="https://github.com/milvus-io/milvus/pull/51405">#51405</a>)</li>
<li>Reduced download bottlenecks and memory usage during external-collection index builds by parallelizing reads and streaming raw vector data to disk (<a href="https://github.com/milvus-io/milvus/pull/51651">#51651</a>)</li>
<li>Improved Woodpecker throughput for small-batch, high-concurrency workloads by batching client appends and exposing synchronization settings (<a href="https://github.com/milvus-io/milvus/pull/51810">#51810</a>)</li>
<li>Improved record-reader ownership and lifetime consistency, empty-blob handling, and read-error reporting across storage and compaction paths (<a href="https://github.com/milvus-io/milvus/pull/51891">#51891</a>)</li>
<li>Improved grouping hash-probe efficiency with a four-way interleaved pipeline and safeguards for collisions and rehash boundaries (<a href="https://github.com/milvus-io/milvus/pull/51977">#51977</a>)</li>
<li>Reduced insert processing overhead by skipping WAL insert-body parsing for collections without BM25 or MinHash output fields (<a href="https://github.com/milvus-io/milvus/pull/51986">#51986</a>)</li>
<li>Improved storage failure reporting and retry handling by preserving transient and permanent error classifications across execution layers (<a href="https://github.com/milvus-io/milvus/pull/51990">#51990</a>)</li>
<li>Improved spatial query performance by enabling GIS coarse/refine splitting and same-column predicate fusion by default (<a href="https://github.com/milvus-io/milvus/pull/52008">#52008</a>)</li>
<li>Improved text-indexing and JSON-shredding task scheduling with shared backlog-based admission control and alternating submission priority (<a href="https://github.com/milvus-io/milvus/pull/52010">#52010</a>)</li>
<li>Added mmap support for sealed segment offset mappings, with dedicated loading options and disk resource accounting (<a href="https://github.com/milvus-io/milvus/pull/52035">#52035</a>)</li>
<li>Optimized Storage V2 data loading by running per-column chunk memory estimation on demand (<a href="https://github.com/milvus-io/milvus/pull/52037">#52037</a>)</li>
<li>Added server-side AutoIndex support for indexes bound to new function output fields, allowing add_function_field requests to omit index parameters or specify AUTOINDEX (<a href="https://github.com/milvus-io/milvus/pull/52109">#52109</a>)</li>
<li>Reduced QueryNode distribution report payloads through incremental reporting with full-report fallback, and reduced memory allocations during metrics collection (<a href="https://github.com/milvus-io/milvus/pull/52111">#52111</a>, <a href="https://github.com/milvus-io/milvus/pull/52119">#52119</a>)</li>
<li>Improved password hashing strength by increasing the bcrypt cost from 4 to 10, with credential rotation required to upgrade existing hashes (<a href="https://github.com/milvus-io/milvus/pull/52145">#52145</a>)</li>
<li>Reduced redundant decoding during Parquet imports by reading only the required leaf columns for struct array subfields (<a href="https://github.com/milvus-io/milvus/pull/52224">#52224</a>)</li>
<li>Improved force-merge grouping with multi-round size-based planning and deprecated the legacy planning threshold setting (<a href="https://github.com/milvus-io/milvus/pull/52242">#52242</a>)</li>
<li>Upgraded cgosymbolizer to prevent Milvus processes running as PID 1 from hanging after native faults (<a href="https://github.com/milvus-io/milvus/pull/52299">#52299</a>)</li>
<li>Improved row-count validation for semantic highlighting inputs (<a href="https://github.com/milvus-io/milvus/pull/52409">#52409</a>)</li>
<li>Improved import retry control with configurable backoff for write retries (<a href="https://github.com/milvus-io/milvus/pull/52414">#52414</a>, <a href="https://github.com/milvus-io/milvus/pull/52415">#52415</a>, <a href="https://github.com/milvus-io/milvus/pull/52427">#52427</a>)</li>
<li>Improved analysis task lifecycle management by reclaiming stale statistics versions and persisting terminal states (<a href="https://github.com/milvus-io/milvus/pull/52416">#52416</a>, <a href="https://github.com/milvus-io/milvus/pull/52417">#52417</a>)</li>
<li>Improved segment lifecycle coordination by waiting for segment release after lock timeouts (<a href="https://github.com/milvus-io/milvus/pull/52422">#52422</a>)</li>
<li>Improved storage sorting for data compaction with a k-way merge (<a href="https://github.com/milvus-io/milvus/pull/52429">#52429</a>)</li>
<li>Reduced nullable-field validity buffer expansion by preserving packed masks across chunk access, expression evaluation, and JSON statistics (<a href="https://github.com/milvus-io/milvus/pull/52451">#52451</a>)</li>
<li>Improved protection of sensitive credentials, API keys, RBAC password hashes, and external collection source details by preventing their exposure in logs or error messages (<a href="https://github.com/milvus-io/milvus/pull/52487">#52487</a>, <a href="https://github.com/milvus-io/milvus/pull/52664">#52664</a>, <a href="https://github.com/milvus-io/milvus/pull/52710">#52710</a>)</li>
<li>Improved partial-update concurrency control with optimistic CAS validation and safe retries for eligible conflicts (<a href="https://github.com/milvus-io/milvus/pull/52495">#52495</a>)</li>
<li>Improved growing segment read snapshot stability and schema snapshot lifetime management (<a href="https://github.com/milvus-io/milvus/pull/52572">#52572</a>)</li>
<li>Reduced redundant scans of authorization metadata during backups (<a href="https://github.com/milvus-io/milvus/pull/52612">#52612</a>)</li>
<li>Improved nullable vector ID mapping by moving it into the index layer, unifying logical ID handling and supporting mmap-backed mappings for sealed indexes (<a href="https://github.com/milvus-io/milvus/pull/52657">#52657</a>)</li>
<li>Improved synchronization between Sonic JIT compilation and Go plugin loading in CPU and GPU builds (<a href="https://github.com/milvus-io/milvus/pull/52738">#52738</a>)</li>
<li>Improved Proxy write-path channel resolution through the metadata cache, eliminating redundant coordinator RPCs and improving error classification (<a href="https://github.com/milvus-io/milvus/pull/52739">#52739</a>)</li>
<li>Reduced recall calculation time from approximately 3.08 seconds to 18.5 milliseconds at topk=100000 in the reported benchmark (<a href="https://github.com/milvus-io/milvus/pull/52763">#52763</a>)</li>
<li>Optimized nullable-field filtering by reusing validity bitmaps, reducing redundant null-offset storage, and accelerating bitset copies (<a href="https://github.com/milvus-io/milvus/pull/52801">#52801</a>, <a href="https://github.com/milvus-io/milvus/pull/52823">#52823</a>, <a href="https://github.com/milvus-io/milvus/pull/52825">#52825</a>)</li>
<li>Improved hybrid scalar indexes on nested struct subfields by using STL_SORT when distinct element counts reach the bitmap cardinality limit (<a href="https://github.com/milvus-io/milvus/pull/52849">#52849</a>)</li>
<li>Improved the efficiency of segment ID filtering in the metadata cache (<a href="https://github.com/milvus-io/milvus/pull/52855">#52855</a>)</li>
<li>Reduced memory allocations in hash helper functions (<a href="https://github.com/milvus-io/milvus/pull/52857">#52857</a>)</li>
<li>Optimized sorting of merged rerank results by eliminating per-comparison map lookups (<a href="https://github.com/milvus-io/milvus/pull/52885">#52885</a>)</li>
<li>Improved memory safety when handling JSON default values and non-NUL-terminated string views (<a href="https://github.com/milvus-io/milvus/pull/52906">#52906</a>)</li>
<li>Improved C++ build times with scoped unity compilation, improved compiler caching, and reduced redundant compilation work (<a href="https://github.com/milvus-io/milvus/pull/52995">#52995</a>)</li>
<li>Improved filesystem metrics coverage and freshness by collecting metrics from cached filesystems at scrape time while preserving existing metric names and labels (<a href="https://github.com/milvus-io/milvus/pull/53026">#53026</a>)</li>
<li>Added a refreshable growingBuildThreadRate setting to configure threads per growing segment interim index build while retaining the single-threaded default (<a href="https://github.com/milvus-io/milvus/pull/53033">#53033</a>)</li>
<li>Added mmap field-data writeback support to 3.0 through a backport, with the disabled-by-default queryNode.mmap.writeback option (<a href="https://github.com/milvus-io/milvus/pull/53079">#53079</a>)</li>
</ul>
<h3 id="Bug-fixes" class="common-anchor-header">Bug fixes<button data-href="#Bug-fixes" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li>Fixed incorrect results and inconsistent predicate validation in JSON, ARRAY, and TIMESTAMPTZ queries, including mixed-type predicates, large-number comparisons, and filtering across multiple batches (<a href="https://github.com/milvus-io/milvus/pull/51775">#51775</a>)</li>
<li>Fixed inconsistent refreshed data during parallel external collection refreshes when a segment’s source files spanned multiple tasks (<a href="https://github.com/milvus-io/milvus/pull/51893">#51893</a>)</li>
<li>Fixed MATCH expressions accepting predicates that did not operate at the element level (<a href="https://github.com/milvus-io/milvus/pull/51940">#51940</a>)</li>
<li>Fixed searches with no matches failing with an unsupported ID type error (<a href="https://github.com/milvus-io/milvus/pull/51999">#51999</a>)</li>
<li>Fixed standalone Milvus hanging during shutdown by adding a configurable migration timeout with a 10-second default (<a href="https://github.com/milvus-io/milvus/pull/52027">#52027</a>)</li>
<li>Fixed external-table embedding requests using the wrong cluster identity when DataNode workers were shared across serving clusters (<a href="https://github.com/milvus-io/milvus/pull/52042">#52042</a>)</li>
<li>Fixed an issue that prevented updating integration_id and model_deployment_id for TextEmbedding functions (<a href="https://github.com/milvus-io/milvus/pull/52081">#52081</a>)</li>
<li>Fixed HTTP JSON responses omitting the explicit ok=false status for failed backfill segments (<a href="https://github.com/milvus-io/milvus/pull/52082">#52082</a>)</li>
<li>Fixed MinIO object uploads failing with HTTP 400 XAmzContentChecksumMismatch when retried after transport or low-speed timeouts (<a href="https://github.com/milvus-io/milvus/pull/52128">#52128</a>, <a href="https://github.com/milvus-io/milvus/pull/52194">#52194</a>)</li>
<li>Fixed segment balancing between QueryNodes stalling when Streaming Service was enabled (<a href="https://github.com/milvus-io/milvus/pull/52147">#52147</a>, <a href="https://github.com/milvus-io/milvus/pull/52169">#52169</a>)</li>
<li>Fixed silent data loss during mix compaction when retained records could not be rebuilt (<a href="https://github.com/milvus-io/milvus/pull/52200">#52200</a>)</li>
<li>Fixed snapshot restores losing collection settings and unexpectedly defaulting to Strong consistency (<a href="https://github.com/milvus-io/milvus/pull/52206">#52206</a>)</li>
<li>Fixed streaming deletes missing newly loaded sealed segments, allowing deleted data to remain queryable (<a href="https://github.com/milvus-io/milvus/pull/52218">#52218</a>)</li>
<li>Fixed nested indexes not being built correctly for empty data (<a href="https://github.com/milvus-io/milvus/pull/52247">#52247</a>)</li>
<li>Fixed deadlocks when switching to the streaming service that left operations waiting indefinitely (<a href="https://github.com/milvus-io/milvus/pull/52292">#52292</a>)</li>
<li>Fixed incorrect geometry default values during compaction and record rebuilds, and incorrect null markings for default-filled geometry values in Parquet imports (<a href="https://github.com/milvus-io/milvus/pull/52350">#52350</a>)</li>
<li>Fixed valid V3 segments being rejected during compaction and recovery after a DataCoord restart (<a href="https://github.com/milvus-io/milvus/pull/52383">#52383</a>, <a href="https://github.com/milvus-io/milvus/pull/52389">#52389</a>, <a href="https://github.com/milvus-io/milvus/pull/52390">#52390</a>, <a href="https://github.com/milvus-io/milvus/pull/52391">#52391</a>, <a href="https://github.com/milvus-io/milvus/pull/52392">#52392</a>, <a href="https://github.com/milvus-io/milvus/pull/52393">#52393</a>)</li>
<li>Fixed segment loading failures with a missing version metadata error when using hybrid scalar indexes on VARCHAR array sub-fields in structs (<a href="https://github.com/milvus-io/milvus/pull/52385">#52385</a>)</li>
<li>Fixed external columns failing to refresh when an updated manifest was reopened (<a href="https://github.com/milvus-io/milvus/pull/52397">#52397</a>)</li>
<li>Fixed incorrect timezone handling in searches with time-dependent conditions (<a href="https://github.com/milvus-io/milvus/pull/52407">#52407</a>)</li>
<li>Fixed incorrect handling of ArrayOfVector inputs in search requests (<a href="https://github.com/milvus-io/milvus/pull/52408">#52408</a>)</li>
<li>Fixed inserts failing to reject rows exceeding the supported size limit (<a href="https://github.com/milvus-io/milvus/pull/52426">#52426</a>)</li>
<li>Fixed interim indexes ignoring the configured target index version (<a href="https://github.com/milvus-io/milvus/pull/52449">#52449</a>)</li>
<li>Fixed queries using order_by failing to return dense vector output fields (<a href="https://github.com/milvus-io/milvus/pull/52504">#52504</a>, <a href="https://github.com/milvus-io/milvus/pull/52606">#52606</a>)</li>
<li>Fixed revoked privileges remaining effective after being removed from a privilege group (<a href="https://github.com/milvus-io/milvus/pull/52554">#52554</a>)</li>
<li>Fixed incorrect binlog file counts and storage format labels for Storage V3 segments after DataCoord restarts (<a href="https://github.com/milvus-io/milvus/pull/52571">#52571</a>, <a href="https://github.com/milvus-io/milvus/pull/52578">#52578</a>)</li>
<li>Fixed external snapshot restores stalling due to unreliable worker version checks or repeatedly retrying unsupported workers until timeout (<a href="https://github.com/milvus-io/milvus/pull/52639">#52639</a>)</li>
<li>Fixed segment loading failures for HYBRID indexes on struct-array subfields with legacy STLSORT files from 3.0.0, without requiring reindexing (<a href="https://github.com/milvus-io/milvus/pull/52643">#52643</a>)</li>
<li>Fixed crashes when processing zero-length Arrow C Data buffers (<a href="https://github.com/milvus-io/milvus/pull/52652">#52652</a>)</li>
<li>Fixed incorrect failure handling when loading or reopening Storage V3 segments after manifest errors, preserving existing segment state for safe retries (<a href="https://github.com/milvus-io/milvus/pull/52678">#52678</a>)</li>
<li>Fixed query failures when ARRAY element filters encountered full batches of NULL or empty arrays before later elements (<a href="https://github.com/milvus-io/milvus/pull/52720">#52720</a>)</li>
<li>Fixed backfill jobs committing stale embeddings after the collection schema changed (<a href="https://github.com/milvus-io/milvus/pull/52789">#52789</a>)</li>
<li>Fixed absent fields in Storage V3 records being returned as NULL instead of their declared default values (<a href="https://github.com/milvus-io/milvus/pull/52790">#52790</a>, <a href="https://github.com/milvus-io/milvus/pull/52807">#52807</a>, <a href="https://github.com/milvus-io/milvus/pull/52888">#52888</a>)</li>
<li>Fixed server-side copy failures that prevented Storage V3 snapshot restores on GCS with IAM/OAuth credentials, including copies of objects larger than 5 GiB (<a href="https://github.com/milvus-io/milvus/pull/52792">#52792</a>)</li>
<li>Fixed unauthenticated access through streaming gRPC calls on the external proxy port (<a href="https://github.com/milvus-io/milvus/pull/52854">#52854</a>)</li>
<li>Fixed data losing its original commit timestamps after clustering compaction (<a href="https://github.com/milvus-io/milvus/pull/52859">#52859</a>)</li>
<li>Fixed streaming node crashes caused by repeated flush failures after adding a TEXT field to collections with existing Storage V2 segments (<a href="https://github.com/milvus-io/milvus/pull/52897">#52897</a>)</li>
<li>Fixed expired rows in Storage V3 segments failing to trigger TTL-field-based compaction and remaining stored until another compaction condition was met (<a href="https://github.com/milvus-io/milvus/pull/52931">#52931</a>)</li>
<li>Fixed inconsistent auto-generated primary keys between source and target collections during CDC-replicated imports (<a href="https://github.com/milvus-io/milvus/pull/52941">#52941</a>)</li>
<li>Fixed concurrent writes being lost during WAL backend migration (<a href="https://github.com/milvus-io/milvus/pull/52947">#52947</a>, <a href="https://github.com/milvus-io/milvus/pull/52951">#52951</a>, <a href="https://github.com/milvus-io/milvus/pull/52955">#52955</a>)</li>
<li>Fixed rebuilt or compacted nested HYBRID indexes with high-cardinality data becoming unreadable after rollback to an older version (<a href="https://github.com/milvus-io/milvus/pull/52959">#52959</a>)</li>
<li>Fixed handling of null elements in external dense vector rows by accepting all-null nullable rows and adding configurable handling of partially null rows (<a href="https://github.com/milvus-io/milvus/pull/52968">#52968</a>)</li>
<li>Fixed incorrect V3 segment row counts and repeated sort compaction failures following streaming node failover (<a href="https://github.com/milvus-io/milvus/pull/52970">#52970</a>)</li>
<li>Fixed queries combining range conditions with OR omitting records at an inclusive lower bound (<a href="https://github.com/milvus-io/milvus/pull/52998">#52998</a>)</li>
<li>Fixed searches by primary key failing to preserve the requested ID order (<a href="https://github.com/milvus-io/milvus/pull/52999">#52999</a>)</li>
<li>Fixed an issue where adding a TEXT field after enabling Storage V3 prevented existing Storage V2 growing segments from loading, disrupting flush, sort, and index operations (<a href="https://github.com/milvus-io/milvus/pull/53002">#53002</a>)</li>
<li>Fixed snapshots including uncommitted Storage V3 segments, causing restores to report success while restored segments could not be loaded (<a href="https://github.com/milvus-io/milvus/pull/53022">#53022</a>, <a href="https://github.com/milvus-io/milvus/pull/53039">#53039</a>)</li>
<li>Fixed Storage V3 text indexes failing to load when their files were stored in nested task or version directories (<a href="https://github.com/milvus-io/milvus/pull/53062">#53062</a>)</li>
</ul>
<h2 id="v300" class="common-anchor-header">v3.0.0<button data-href="#v300" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Release date: July 29, 2026</p>
<table>
<thead>
<tr><th>Milvus Version</th><th>Python SDK Version</th><th>Node.js SDK Version</th><th>Java SDK Version</th><th>Go SDK Version</th></tr>
</thead>
<tbody>
<tr><td>3.0.0</td><td>3.0.1</td><td>3.0.3</td><td>3.0.5</td><td>3.0.0</td></tr>
</tbody>
</table>
<p>Milvus 3.0.0 is officially released! Building on the lake-native architecture introduced in <a href="https://milvus.io/docs/release_notes.md#v30-beta">3.0-beta</a>, this release completes what the beta started: External Collection covers more lakehouse workflows; schema supports online add / backfill / drop; the sparse index is rebuilt around SINDI; StructArray and faceted search round out the retrieval engine; FAISS passthrough, and TEXT extend index and modality choices; and Woodpecker runs as a standalone service.</p>
<p>Watch the video below to learn more about Milvus 3.0 and AMA with core maintainers:</p>
<iframe width="560" height="315" src="https://www.youtube.com/embed/SAm4YfrO1ok?si=87HTPnuH_xJtZda0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
<p>If you are new to the 3.0 line, the Core 3.0 features recall section below summarizes the capabilities introduced in 3.0-beta; the <a href="https://milvus.io/docs/release_notes.md#v30-beta">3.0-beta release notes</a> have the full write-ups.</p>
<h3 id="Whats-new-in-300-since-30-beta" class="common-anchor-header">What’s new in 3.0.0 (since 3.0-beta)<button data-href="#Whats-new-in-300-since-30-beta" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><h4 id="External-Collection-more-complete-lakehouse-workflows" class="common-anchor-header">External Collection: more complete lakehouse workflows</h4><p>3.0-beta introduced External Collection: reference lake files in place, build indexes, and search them without copying data into Milvus. This release extends it toward complete lakehouse retrieval workflows. External fields can now feed function output fields such as BM25 sparse vectors, MinHash signatures, and text embeddings, so text and model-derived retrieval fields are built inside Milvus without copying the source table. Refresh also supports additive schema evolution: when the external table gains new columns, Milvus patches the affected segments instead of rebuilding the collection.</p>
<p>This release also adds a <code translate="no">milvus-table</code> external format that treats Milvus Snapshot metadata and Storage V3 manifests as an external source, so a collection snapshot can itself be served as an external table — batch and serving systems get a shared, manifest-backed view of the same data.</p>
<p>For more information, refer to <a href="/docs/zh-hant/create-an-external-collection.md">Create an External Collection</a> and <a href="/docs/zh-hant/snapshots.md">Snapshots</a>.</p>
<h4 id="Flexible-schema-add-backfill-and-drop-columns-online" class="common-anchor-header">Flexible schema: add, backfill, and drop columns online</h4><p>Schemas do not stay static in production — embedding models get replaced, features iterate, fields get deprecated — and these used to mean full-collection rebuilds with downtime or double-writes. 3.0.0 closes the loop: columns can be added, filled, and dropped while serving continues.</p>
<p>Backfill works in both directions. External backfill handles values computed outside Milvus: add a column, snapshot the collection as a consistent starting point, run the job offline, write the values back, and Milvus indexes the new column incrementally — an embedding-model upgrade across hundreds of millions of rows becomes a hot path with no downtime. Inner backfill covers kernel-derived values: attach a BM25 or MinHash function to an existing collection and its output field is computed over existing data automatically.</p>
<p>For more information, refer to <a href="/docs/zh-hant/add-fields-to-an-existing-collection.md">Add Fields to an Existing Collection</a>.</p>
<h4 id="Sparse-index-overhaul-SINDI-Block-Max-WAND-and-Block-Max-MaxScore" class="common-anchor-header">Sparse index overhaul: SINDI, Block-Max WAND, and Block-Max MaxScore</h4><p>Milvus 3.0 upgrades the sparse vector index across the board. It introduces new search algorithms — <a href="https://arxiv.org/abs/2509.08395">SINDI</a>, Block-Max WAND, and Block-Max MaxScore — along with inverted-list compression, configurable quantization, and per-workload search-algorithm selection. mmap loading, serialization, and BM25 scoring are also optimized, cutting index storage and loading overhead for large-scale sparse vector and full-text search. In internal benchmarks, the compressed BM25 index is roughly 3x smaller than the 2.6 sparse index at comparable recall, and SINDI reaches up to about 10x the QPS of MaxScore on learned sparse embeddings. Once the new index version is enabled (see Compatibility and behavior notes), SINDI is the default for sparse IP search, and MaxScore is the default for BM25.</p>
<h4 id="StructArray-coverage" class="common-anchor-header">StructArray coverage</h4><p>StructArray now supports null values, bitmap indexes, dynamic field addition on live collections, and partial update of struct fields through upsert, with REST and bulk-import coverage to match.</p>
<p>Element-level search adds hybrid search across vector sub-fields with configurable per-entity collapse (max / sum / avg / top-k variants), plus range search and group-by within it. Nested filtering covers <code translate="no">element_filter</code> predicates, the <code translate="no">MATCH_ANY</code> / <code translate="no">MATCH_ALL</code> / <code translate="no">MATCH_LEAST</code> / <code translate="no">MATCH_MOST</code> / <code translate="no">MATCH_EXACT</code> quantifiers, positional sub-field access such as <code translate="no">tags[0][name]</code>, and <code translate="no">array_length()</code> on the struct column.</p>
<p>For more information, refer to <a href="/docs/zh-hant/array-of-structs.md">StructArray</a> and <a href="/docs/zh-hant/struct-array-operators.md">StructArray Operators</a>.</p>
<h4 id="Search-Aggregation-and-faceted-search" class="common-anchor-header">Search Aggregation and faceted search</h4><p>Query Aggregation from the beta computes exact statistics over filtered data; 3.0.0 adds faceting on the search path. Specify a facet field at search time and Milvus returns the top facet values, each represented by its best-matching member in ANN ranking and annotated with aggregates such as COUNT and AVG — the faceted-search sidebar (brand, price range, attributes) in one request, instead of over-fetching and counting client-side.</p>
<h4 id="Function-Chain-reranking" class="common-anchor-header">Function Chain reranking</h4><p>Reranking is now composable through the Function Chain API, which executes an ordered, typed pipeline as part of a single search request. A chain can combine early L0 rescoring on QueryNode with L2 post-reduction reranking on Proxy, supporting score transformation and combination, model-based reranking, sorting, and candidate trimming without client-side orchestration. This release also adds native XGBoost scoring for L0 reranking using UBJ models registered as FileResources, along with Hugging Face Inference Providers for server-managed text embedding and sentence-similarity reranking.</p>
<h4 id="TEXT-long-text-fields" class="common-anchor-header">TEXT long-text fields</h4><p>TEXT fields make long text first-class, with storage-side length limits removed: they support <code translate="no">text_match</code>, <code translate="no">phrase_match</code>, and BM25. Values under 64 KB stay inline; larger values go to partition-level LOB files in Vortex format, with the column storing only <code translate="no">(file_id, offset)</code> references. LOB files are shared across segments, so compaction moves references instead of rewriting text. For RAG this means retrieving vectors and source text from the same store in one IO — no external blob store to operate.</p>
<h4 id="FAISS-index-passthrough" class="common-anchor-header">FAISS index passthrough</h4><p>A new <code translate="no">FAISS</code> index type accepts arbitrary Faiss index-factory strings through the <code translate="no">faiss_index_name</code> parameter — <code translate="no">IVF64,Flat</code>, <code translate="no">HNSW16,Flat</code>, <code translate="no">OPQ16,IVF64,PQ16x4</code> — with search parameters passed through, so Faiss recipes reproduce directly on Milvus.</p>
<h4 id="Vortex-and-Lance-format-support" class="common-anchor-header">Vortex and Lance format support</h4><p>The storage layer gains two open columnar formats: Vortex as the next-generation internal format — adaptive encodings (dictionary, RLE, bit-packing, float-specific compression), zero-copy decompression, optimized for mixed vector + scalar workloads — and Lance alongside Parquet for open-ecosystem interchange. Vortex is set to become the default internal format, with filter pushdown and a local variant on the roadmap.</p>
<h4 id="Woodpecker-standalone-deployment" class="common-anchor-header">Woodpecker standalone deployment</h4><p>Woodpecker, the WAL at the core of the streaming write path, can now be deployed as an independent service instead of embedded in other nodes — independent scaling, fault isolation, and observability, like any other microservice. This matters most for large clusters and high-write workloads.</p>
<h3 id="Core-30-features-recall" class="common-anchor-header">Core 3.0 features recall<button data-href="#Core-30-features-recall" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>The features below were introduced in <a href="https://milvus.io/docs/release_notes.md#v30-beta">3.0-beta</a> and are part of 3.0.0; see the beta notes for the full write-ups.</p>
<ul>
<li><strong>External Collection</strong> — query lakehouse data (Parquet, Lance, Iceberg, Vortex) in place: zero-copy, read-only, synced through incremental refresh.</li>
<li><strong>Snapshot</strong> — point-in-time read-only collection views by segment reference, with near-zero marginal storage.</li>
<li><strong>Storage V3 (Loon)</strong> — manifest-based columnar storage on object storage; the foundation for Snapshot and External Collection.</li>
<li><strong>Query / Search ORDER BY</strong> — server-side multi-field sorting with per-field ASC / DESC.</li>
<li><strong>Query Aggregation</strong> — COUNT / SUM / AVG / MIN / MAX with group-by, evaluated server-side.</li>
<li><strong>EmbList + DiskANN</strong> — on-disk multi-vector indexing for StructArray embedding lists, with acceleration paths such as Muvera and Lemur.</li>
<li><strong>MinHash function (doc-in, doc-out)</strong> — server-side MinHash signatures plus <code translate="no">MINHASH_LSH</code> for near-duplicate detection.</li>
<li><strong>Nullable vectors</strong> — NULL on all six vector types; search skips NULL rows, and AddField extends to vector fields.</li>
<li><strong>Entity TTL</strong> — per-row expiration driven by a TIMESTAMPTZ field.</li>
<li><strong>FileResource</strong> — cluster-managed dictionaries, synonym lists, and stop-word lists for analyzers, BM25, and Text Match.</li>
<li><strong>Force Merge</strong> — operator-triggered segment compaction, in synchronous or asynchronous mode.</li>
</ul>
<h3 id="Compatibility-and-behavior-notes" class="common-anchor-header">Compatibility and behavior notes<button data-href="#Compatibility-and-behavior-notes" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><ul>
<li><strong>Storage V3 (Loon) is disabled by default.</strong> Features that depend on it — such as Snapshot and TEXT fields — require enabling it manually via <code translate="no">common.storage.useLoonFFI</code>. Storage V3 will be enabled by default in a later release.</li>
<li><strong>2.6 → 3.0 compatibility and rollback are guaranteed</strong> — a 3.0 deployment can be rolled back to 2.6. However, once you enable or use features that change the serialized data format (for example Storage V3), rollback is no longer possible.</li>
<li><strong>New index versions are opt-in for now.</strong> Newly introduced index algorithms require manually raising the target index version (<code translate="no">dataCoord.targetVecIndexVersion</code> to 10, <code translate="no">dataCoord.targetScalarIndexVersion</code> to 4) before they take effect; a later release will enable them by default.</li>
<li><strong>GPU images move to CUDA 12.9</strong> and no longer preserve Ubuntu 20.04 GPU compatibility.</li>
</ul>
<h2 id="v30-beta" class="common-anchor-header">v3.0-beta<button data-href="#v30-beta" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Release date: May 9, 2026</p>
<table>
<thead>
<tr><th>Milvus Version</th><th>Python SDK Version</th><th>Node.js SDK Version</th></tr>
</thead>
<tbody>
<tr><td>3.0-beta</td><td>3.0.0</td><td>3.0.0</td></tr>
</tbody>
</table>
<p>Milvus 3.0-beta extends the Milvus vector database with new integration into the open lake ecosystem: External Collection lets Milvus query external lake tables zero-copy, and Spark can read Milvus collections directly through Snapshot. The release also brings richer retrieval, more expressive schema, deeper text search customization, finer data and model lifecycle controls, and more operator-side controls. Milvus 3.0 is the core kernel of Zilliz Lakebase, powering its unified serving, discovery, and batch.</p>
<h3 id="Key-Features" class="common-anchor-header">Key Features<button data-href="#Key-Features" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><h4 id="External-Collection" class="common-anchor-header">External Collection</h4><p>In typical AI data pipelines, terabytes of embeddings and metadata already sit on object storage as Parquet, Lance, or Iceberg tables. Copying that data into Milvus doubles storage cost, adds an ETL pipeline that has to be kept in sync, and shifts data governance away from the customer.</p>
<p>External Collection removes the copy. A Milvus Collection can reference files where they already live, and Milvus manages only the schema, indexes, and query execution. An incremental refresh keeps the Collection aligned with the underlying files. Customers whose data cannot leave the lake, such as finance and healthcare teams, can run vector retrieval against that data where it sits. A single lake-resident dataset can also be served from multiple Milvus instances at once.</p>
<p>For more information, refer to <a href="/docs/zh-hant/create-an-external-collection.md">Create an External Collection</a>.</p>
<h4 id="Snapshot" class="common-anchor-header">Snapshot</h4><p>Serving and batch discovery often need the same Collection at the same time. A/B model evaluation, large-scale deduplication, backfill validation, and version rollback all need a stable view of the Collection while writes are still going in.</p>
<p>Snapshot creates a point-in-time, read-only view of a Collection by referencing existing segments instead of copying data, so the marginal storage cost is close to zero. Batch jobs can read from the Snapshot under MVCC-style isolation while the live Collection keeps accepting writes.</p>
<p>For more information, refer to <a href="/docs/zh-hant/snapshots.md">Snapshots</a>, <a href="/docs/zh-hant/manage-snapshots.md">Manage Snapshots</a>, and <a href="/docs/zh-hant/snapshot-use-cases.md">Snapshot Use Cases</a>.</p>
<h4 id="Query--Search-Order-By" class="common-anchor-header">Query / Search Order By</h4><p>Search and Query now accept multi-field ordering, with the sort pushed down into the Milvus kernel and <code translate="no">ASC</code> / <code translate="no">DESC</code> settable per field. This closes a common production gap: Top-K by distance alone often does not match the business need when the most similar item is not the cheapest, the most recent, or the most popular.</p>
<p>Applications no longer have to over-fetch results and re-sort on the client to express composite ranking.</p>
<p>For more information, refer to <a href="/docs/zh-hant/single-vector-search.md#Sort-Search-Results-by-Scalar-Fields">Sort Search Results by Scalar Fields</a> and <a href="/docs/zh-hant/get-and-scalar-query.md#Sort-Query-Results">Sort Query Results</a>.</p>
<h4 id="Query-Aggregation" class="common-anchor-header">Query Aggregation</h4><p>Producing tenant-distribution stats, field-completeness counts, or version-rollout progress from a Milvus Collection used to require pulling matching entities back to the client and aggregating them there. Milvus 3.0 pushes SQL-style scalar aggregation into the kernel. A query call accepts <code translate="no">group_by_fields</code> and aggregation expressions in <code translate="no">output_fields</code>, including <code translate="no">count(*)</code>, <code translate="no">count(&lt;field&gt;)</code>, <code translate="no">sum(&lt;field&gt;)</code>, <code translate="no">avg(&lt;field&gt;)</code>, <code translate="no">min(&lt;field&gt;)</code>, and <code translate="no">max(&lt;field&gt;)</code>. Aggregation is evaluated server-side after filtering.</p>
<p>For more information, refer to <a href="/docs/zh-hant/get-and-scalar-query.md#Aggregate-Query-Results">Aggregate Query Results</a>.</p>
<h4 id="Null-Vector" class="common-anchor-header">Null Vector</h4><p>Embeddings are often produced asynchronously, so an entity can arrive before its vector does. Multimodal data has natural gaps too, such as a video without captions or a product without an image. Earlier versions had no good answer: applications either delayed the write until the vector was ready or filled in a placeholder vector, and both choices hurt retrieval quality.</p>
<p>Milvus 3.0 supports NULL on vector fields across all six vector types. Search skips NULL vectors automatically, retrieval quality is unaffected, and NULL vectors take effectively no storage. <code translate="no">AddField</code> also extends to vector fields under this change: with <code translate="no">nullable=True</code>, an existing Collection can grow new vector fields online without a rebuild.</p>
<p>For more information, refer to <a href="/docs/zh-hant/nullable-and-default.md">Nullable Fields</a>.</p>
<h4 id="Custom-Dictionary--Synonym-Dictionary" class="common-anchor-header">Custom Dictionary & Synonym Dictionary</h4><p>Out-of-the-box tokenizers do not always meet production search quality requirements. Chinese, vertical domains such as medicine, law, and chemistry, and multilingual corpora can benefit substantially from custom dictionaries and synonym tables. Until now, these resources mostly lived as application-side query rewrites.</p>
<p>Milvus 3.0 adds a FileResource mechanism for registering custom tokenizer dictionaries, synonym lists, stop-word lists, and decompounder rules. Once registered, a resource can be referenced from any tokenizer or filter and takes effect on BM25, analyzers, and Text Match. Dictionaries and synonyms can now be versioned and managed centrally instead of scattered across application code.</p>
<p>For more information, refer to <a href="/docs/zh-hant/manage-file-resources.md">Manage File Resources</a>.</p>
<h4 id="Entity-TTL" class="common-anchor-header">Entity TTL</h4><p>Collection-level and partition-level TTL are too coarse for many lifecycle and compliance scenarios. Different tenants inside the same Collection often have different retention rules, and individual entities may need to expire on a schedule that does not match the rest of the Collection.</p>
<p>Milvus 3.0 supports per-entity TTL. Declare a <code translate="no">TIMESTAMPTZ</code> field in the schema, mark it as the TTL field through a Collection property, and Milvus reclaims expired entities automatically. This covers right-to-be-forgotten requests, expiring session data, and bounded conversation history without application-side cleanup.</p>
<p>For more information, refer to <a href="/docs/zh-hant/set-collection-ttl.md#Set-entity-level-TTL--Milvus-30x">Set Entity-level TTL</a>.</p>
<h4 id="MinHash-DIDO-Doc-in-Doc-out" class="common-anchor-header">MinHash DIDO (Doc-in, Doc-out)</h4><p>Milvus 2.6 added the <code translate="no">MINHASH_LSH</code> index for set-based near-duplicate detection, but applications still had to compute MinHash signatures before writing data into Milvus.</p>
<p>Milvus 3.0 adds a server-side MinHash function. Declare a <code translate="no">VARCHAR</code> input field and a <code translate="no">BINARY_VECTOR</code> output field in the schema, attach a <code translate="no">FunctionType.MINHASH</code> function, and Milvus computes the signatures during insert, bulk insert, and search. Together with <code translate="no">MINHASH_LSH</code>, this supports deduplication workflows for large datasets, fingerprinting, and plagiarism detection inside Milvus.</p>
<p>For more information, refer to <a href="/docs/zh-hant/minhash-function.md">MinHash Function</a>.</p>
<h4 id="EmbList-+-DISKANN" class="common-anchor-header">EmbList + DISKANN</h4><p>The “one entity = one vector” assumption no longer fits modern retrieval. Long documents get split into many chunks, late-interaction models such as ColBERT emit one vector per token, and multimodal entities can carry several views.</p>
<p>EmbList stores a variable-length vector list per entity, with <code translate="no">DISKANN</code> as the on-disk index. The disk path keeps RAM usage under control when the corpus exceeds memory budgets. EmbList + <code translate="no">DISKANN</code> is the first variant of the broader StructList family in this RC. The rest of the family, including StructList filtering and Muvera / Lemur multi-vector acceleration, is targeted for the official 3.0 release.</p>
<p>For more information, refer to <a href="/docs/zh-hant/search-with-embedding-lists.md">Search with Embedding Lists</a>.</p>
<h4 id="Force-Merge" class="common-anchor-header">Force Merge</h4><p>Production workloads accumulate segment fragmentation over time, which causes query-latency jitter and inflated storage.</p>
<p>Milvus 3.0 adds the ability to trigger segment compaction explicitly during off-peak windows, in both synchronous and asynchronous modes.</p>
<p>For more information, refer to <a href="/docs/zh-hant/force-merge.md">Force Merge Compaction</a>.</p>
<h4 id="Storage-V3" class="common-anchor-header">Storage V3</h4><p>Milvus 3.0 introduces Storage V3, a manifest-based columnar storage engine where data and metadata live on S3-compatible object storage. Each dataset version is captured as an immutable manifest snapshot, an Avro-encoded file that records which column groups, delta logs, and statistics comprise the dataset.</p>
<p>Manifests are compact Avro files, and delta logs record entity-level deletes without rewriting data files. This keeps metadata overhead small as datasets grow. The manifest also decouples metadata tracking from the query path, allowing a Collection to manage more segments without degrading query performance.</p>
<p>Because states are stored on object storage, the dataset is self-descriptive: any reader with access to the storage path can discover and interpret it without a central catalog. This property underpins External Collection, Snapshot, and future lake integrations.</p>
