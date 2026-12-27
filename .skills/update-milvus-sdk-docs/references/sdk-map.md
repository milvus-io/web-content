# SDK Map

Per-SDK specifics for updating the API reference docs. Read the section for the
SDK you are working on **before** starting. Each section documents: SDK repo
name, public API surface paths, doc tree conventions, page-mapping rules, tag
format, version-pin conventions, extraction commands, and known quirks.

Paths inside `web-content` are relative to the repo root. SDK repos are cloned
from GitHub into `sdk-tmp/sdks/<repo-name>/` by SKILL.md **Step 0** and removed when
done — never assume a local checkout, and never use one. The only exception is
milvus-sdk-go, which is a module inside `milvus-io/milvus` (see below).

## Compile-level snippet verification

After any doc update, run the bundled verifier (SKILL.md **Step 4b**) to compile
the complete code blocks of each SDK with its language toolchain:

```bash
python3 .skills/update-milvus-sdk-docs/scripts/verify-snippets.py API_Reference/<sdk>/<version-line>/ [--language <lang>]
```

Only **complete** blocks (full import/setup + runnable body) are compiled; bare
signatures, option chains, type definitions, and indented excerpts are skipped as
fragments (they cannot compile standalone and the static pass covers them).
Per-SDK specifics:

| SDK | verifier language | dependency source | notes |
|---|---|---|---|
| pymilvus | `python` | none (`py_compile`) | indented/`return`-top-level blocks are fragments |
| milvus-sdk-go | `go` | local `sdk-tmp/sdks/milvus` at `client/v3.0.0` (`git archive` + `replace`), `goproxy.cn`, `GOTOOLCHAIN=go1.25.8` | setup cached in `sdk-tmp/snippet-verify/go/` |
| milvus-sdk-node | `javascript` | none (`node --check`) | TS-style signature blocks (`key: Type`) are fragments |
| milvus-sdk-java | `java` | SDK jars if available (`javac -proc:none`) | |
| milvus-sdk-cpp | `cpp` | `sdk-tmp/sdks/milvus-sdk-cpp/src/include` (`g++ -fsyntax-only`) | most Examples are fragments |
| milvus-sdk-rust | `rust` | crates.io (`cargo check`) | |
| milvus-restful | `bash` | none (`bash -n`) | |

Known real-error patterns the verifier catches (and that static checks miss):
stray `\`` before a backtick (Go raw strings, JS template literals, Go struct
tags), missing commas in Python keyword-arg lists, missing imports (`entity`,
`log`) used in a snippet, wrong metric-constant package (`index.COSINE` vs
`entity.COSINE`).

## Online URL mapping

The live docs are served at `https://milvus.io/api-reference/<route>/<version-line>/<page>.md`.
The `<route>` is a **short slug**, not the local directory name; the
`<version-line>` is the doc version directory (e.g. `v3.0.x`, `v2.6.x`), and the
version line tracks the **Milvus** server version, not the SDK version:

| Directory (API_Reference/) | Route (URL slug) | Latest URL (Milvus 3.0) | Milvus 2.6 URL |
|---|---|---|---|
| `pymilvus` | `pymilvus` | `https://milvus.io/api-reference/pymilvus/v3.0.x/About.md` | `.../pymilvus/v2.6.x/About.md` |
| `milvus-sdk-java` | `java` | `https://milvus.io/api-reference/java/v3.0.x/About.md` | `.../java/v2.6.x/About.md` |
| `milvus-sdk-go` | `go` | `https://milvus.io/api-reference/go/v3.0.x/About.md` | `.../go/v2.6.x/About.md` |
| `milvus-sdk-node` | `node` | `https://milvus.io/api-reference/node/v3.0.x/About.md` | `.../node/v2.6.x/About.md` |
| `milvus-sdk-cpp` | `cpp` | `https://milvus.io/api-reference/cpp/v3.0.x/About.md` | `.../cpp/v2.6.x/About.md` |
| `milvus-sdk-csharp` | `csharp` | `https://milvus.io/api-reference/csharp/v2.2.x/About.md` | (only v2.2.x exists) |

So when the user quotes an `api-reference/<route>/...` URL, map it back to the
local directory via this table before editing. Current latest version line is
`v3.0.x` (Milvus 3.0); the `v2.6.x` line corresponds to Milvus 2.6.

## Zilliz Cloud-only session family (cross-SDK)

A cluster-scoped DQL "session" capability exists in several SDKs (`session()` /
`MilvusClientSession` / `MilvusClientV2Session`), obtained via
`session(clusterId)` / `Session(clusterId)` / `session(cluster_id)` and closed
with `close()`. It injects `cluster_id` into search/query/get requests for
global-cluster routing. **This is a Zilliz Cloud-only capability with no
self-hosted Milvus equivalent** — it is NOT documented in this tree. Retire any
such pages, client method-list entries, and cross-references (see SKILL.md
Ground rules). Affected pages to date: cpp `Client/Session.md` +
`Client/MilvusClientV2Session.md`, csharp `Client/Session.md` +
`Client/MilvusClientV2Session.md`, pymilvus `MilvusClient/Client/session.md`,
rust inline section in `Client/MilvusClientV2.md`, and the java
`searchIteratorV2.md` deprecation note referencing `MilvusClientV2Session`.

## external_collection family (cross-SDK)

The `refresh_external_collection()` / `refreshExternalCollection()` /
`RefreshExternalCollection()` family (refresh, list jobs, get progress, plus
their `RefreshExternalCollectionJobInfo` /
`RefreshExternalCollectionStateCode` result types) belongs under the
**Collections** category (`Collections/`, java `v2/Collections/`, go
`Collection/`, pymilvus `MilvusClient/Collections/`), NOT `Management/`. This
is collection lifecycle work. Pages historically misplaced under
`Management/` in cpp/csharp/java/rust v3.0.x were moved to `Collections/`;
treat any `Management/` placement as a violation to fix (see SKILL.md repo
layout & page conventions).

## Rerank / ranker family (cross-SDK)

Every SDK documents the same reranking family used by `hybrid_search()` and
single-vector `search()` — treat them as ONE family when auditing, even though
naming, membership, and layout differ:

- **"ranker" naming**: java (`RRFRanker`, `WeightedRanker`, `BoostRanker`,
  `DecayRanker`, `ModelRanker` under `Collections/Function/`); pymilvus
  (`BaseRanker` + `RRFRanker`/`WeightedRanker`).
- **"rerank(er)" naming**: cpp and rust (`RRFRerank`, `WeightedRerank`,
  `BoostRerank`, `DecayRerank`, `ModelRerank`); go (`Reranker` interface,
  `NewRRFRanker()`/`NewWeightedReranker()`); csharp (`Reranker`,
  `RrfReranker`, `WeightedReranker`, `BoostRerank`, `DecayRerank`,
  `ModelRerank`); node (`RerankerObj`).
- **Coverage is not uniform**: cpp/java/csharp/rust document all five
  (RRF, Weighted, Boost, Decay, Model); pymilvus 2.6 and go 2.6 expose only
  RRF/Weighted at the top level (Boost/Decay/Model are reachable via
  `FunctionScore`); node uses a strategy/params object.
- **Semantics follow the SDKs**: `RRFRank(er)`/`WeightedRank(er)` are the
  `hybrid_search()` rerank strategies that combine sub-search results, while
  `BoostRerank`/`DecayRerank`/`ModelRerank` are function-based rankers for
  single-vector `search()` via `FunctionScore` (see cpp `FunctionScore.h`:
  "For Search(), the functions can be Boost/Decay/Model; for HybridSearch(),
  the functions can be RRF/Weighted"). Do not present Boost/Decay/Model as
  hybrid_search inputs.
- **`FunctionScore`** (the single-vector search function-score reranking
  container) is a separate page in every tree (`Vector/FunctionScore.md`,
  `Collections/FunctionScore.md`, or `Collection/FunctionScore.md`).
- pymilvus additionally has a **model rerank-function family**
  (`Rerankers/<Name>RerankFunction/`, from `milvus_model`) — a different family
  from the function-score rankers; keep it under `Rerankers/`.

These types are on the SKILL.md dedicated-type allowlist: they keep standalone
pages (one page per type in a family-cluster subdirectory, or the SDK's
family-cluster page), must never be folded into operation pages, and a
reconciliation run must flag any of them absent from the tree as a Step 5b
finding.

## milvus-sdk-cpp

- **SDK repo**: `milvus-sdk-cpp` (cloned into `sdk-tmp/sdks/milvus-sdk-cpp/`)
- **Online URL**: `https://milvus.io/api-reference/cpp/<version-line>/` (route `cpp`; latest `v3.0.x`)
- **Public API surface**: `src/include/milvus/` (request builders, types, enums,
  responses, `MilvusClient.h`, `MilvusClientV2.h`)
- **Doc tree**: `API_Reference/milvus-sdk-cpp/<version-line>/` with categories
  Authentication, CDC, Collections, Client, Database, DataImport, FileResources,
  Management, Partitions, ResourceGroup, Snapshots, Vector.
- **Page mapping**:
  - `request/<category>/XxxRequest.h` → `<Category>/<Xxx>.md` operation page
    (e.g. `QueryRequest` → `Vector/Query.md`).
  - `types/*.h` → matching `<Category>/<Type>.md` page when one exists.
  - `MilvusClient.h` / `MilvusClientV2.h` → pages under `Client/`.
  - `Status.h` (with its `StatusCode` member enum) → `Client/Status.md` — the
    shared status type page documenting the return code/status of every operation.
  - **C++ related-type clusters use the java subdirectory layout**: when a
    header declares a primary type plus related classes (e.g. `Function.h` has
    `Function` + `RRFRerank`/`WeightedRerank`/`BoostRerank`/`DecayRerank`/
    `ModelRerank`; `FunctionChain.h` has `FunctionChain` +
    `FunctionChainStage`/`ColumnRef`/`ExprArg`/`Expr`/`Op`), document each type
    in **its own page inside a `<Type>/` subdirectory** — main type at
    `<Type>/<Type>.md` with a "Related types" list linking each sibling. Do NOT
    merge related types into one page as `##` sections.
    `Collections/Function/` is the precedent.
- **Base classes**: a page documents methods inherited from `RequestBase.h`,
  `CollectionRequestBase.h`, `DMLRequestBase.h`, `DQLRequestBase.h`,
  `SearchRequestBase.h`, `IndexRequestBase.h`, etc. — always include base-class
  members in completeness checks, not just the header matching the page name.
- **Tags**: plain `vX.Y.Z` (e.g. `v3.0.0`, `v3.0.1`, `v3.0.2`).
- **Version pins**: `About.md` holds the only version pins (install is
  from-source), so a patch bump usually touches just the compatibility table.
- **Extraction commands**:

  ```bash
  # what changed between tags (public headers only)
  git -C sdk-tmp/sdks/milvus-sdk-cpp diff --stat v3.0.1..v3.0.2 -- src/include/milvus/
  git -C sdk-tmp/sdks/milvus-sdk-cpp diff v3.0.1..v3.0.2 -- src/include/milvus/

  # side A: builders/getters actually available on a request class (incl. bases).
  # IMPORTANT: also include the OTHER base headers the class inherits from
  # (RequestBase.h, CollectionRequestBase.h, SearchRequestBase.h,
  # IndexRequestBase.h, ...), not just the three shown here — omit one and
  # methods from it will falsely look "missing" on the page.
  git -C sdk-tmp/sdks/milvus-sdk-cpp grep -n "With[A-Z][A-Za-z]*(\|Set[A-Z][A-Za-z]*(\|Add[A-Z][A-Za-z]*(" v3.0.2 \
    -- src/include/milvus/request/dql/QueryRequest.h src/include/milvus/request/dql/DQLRequestBase.h src/include/milvus/request/dml/DMLRequestBase.h | \
    grep -o "With[A-Z][A-Za-z]*(\|Set[A-Z][A-Za-z]*(\|Add[A-Z][A-Za-z]*(" | sort -u

  # side B: builders/getters documented on a page
  grep -o "With[A-Z][A-Za-z]*(\|Set[A-Z][A-Za-z]*(\|Add[A-Z][A-Za-z]*(" \
    API_Reference/milvus-sdk-cpp/v3.0.x/Vector/Query.md | sort -u

  # doc comments for a header at a tag (ground truth for prose)
  git -C sdk-tmp/sdks/milvus-sdk-cpp show v3.0.2:src/include/milvus/request/dql/QueryRequest.h
  ```

- **Response surface** (see SKILL.md Pass 1): response classes live in
  `src/include/milvus/response/<category>/XxxResponse.h`; nested output types in
  `src/include/milvus/types/*.h`. Reconcile each operation page's
  `**RETURNS:**` block against them. Response wrapper getters stay inline in the
  operation page, while reusable domain types returned by those getters may have
  dedicated pages. Exception: `BulkImportResponse` — the single top-level
  envelope shared by the v3.0.x bulk-import REST endpoints (`CreateImportJobs`,
  `GetImportJobProgress`, `ListImportJobs`, `CommitImport`, `AbortImport`) —
  keeps a standalone page at `DataImport/BulkImportResponse.md`, and those
  operation pages link to it (shared top-level response class exception; see
  SKILL.md Step 9). The v2.6.x bulk-import endpoints return `nlohmann::json`
  and need no such page.

  ```bash
  # side A: public getters on the response class (getter return type may be on
  # its own line, so use sed -z to join newlines before grepping)
  git -C sdk-tmp/sdks/milvus-sdk-cpp show v3.0.2:src/include/milvus/response/rbac/DescribeRoleResponse.h | \
    sed -z 's/\n/ /g' | grep -oE "const [A-Za-z_:<>]+& *[A-Za-z]+\(\) const" | sort -u
  # side A (nested): the member types it returns, e.g. RoleDesc.h, GrantItem
  git -C sdk-tmp/sdks/milvus-sdk-cpp show v3.0.2:src/include/milvus/types/RoleDesc.h | \
    grep -oE "struct MILVUS_SDK_API [A-Za-z]+|std::string [a-z_]+_;|std::vector<GrantItem> [a-z_]+_;"
  # side B: members documented on the page under **RETURNS:** (nested members
  # are indented, so allow leading whitespace and normalize before comparing)
  grep -oE "^\s*- \*\*[A-Za-z_]+\*\*" API_Reference/milvus-sdk-cpp/v3.0.x/Authentication/DescribeRole.md | \
    sed -E 's/^\s*- \*\*([A-Za-z_]+)\*\*/\1/' | sort -u
  ```
  Format precedent: `milvus-sdk-cpp/v2.6.x/Vector/Query.md` and the
  response sections added in PR #1156 (nested `- **response** (*XxxResponse*)`
  bullets).

- **Known pitfalls**:
  - Existing docs were transcribed from code comments, so typos flow from code
    into docs (e.g. "avaiable" in both `QueryRequest.h` and `Vector/Query.md`).
    Fix in docs; flag (don't silently edit) the code comment.
  - `FieldData` is a shared cpp/rust-only leaf data-container type. It is an
    exception to inline response-wrapper documentation because it is a reusable
    public data model, not an operation response wrapper; its dedicated page is
    scoped to cpp and rust — e.g. rust documents it at `Vector/FieldData.md`.
    Do not expand its large accessor surface recursively; link the page instead.
  - **Rerank family (Step 5b)**: `Function.h`'s `RRFRerank`, `WeightedRerank`,
    `BoostRerank`, `DecayRerank`, and `ModelRerank` live one page per type in
    `Collections/Function/` (see the related-type-cluster rule above). They
    surface only through the `SearchRequest`/`HybridSearchRequest` rerank prose
    and `FunctionScore`, so a reconciliation run must flag any of them missing
    from the cluster as a Step 5b finding — do not document them inline in an
    operation page.
  - New internal-only headers (e.g. `BloomFilter.h`) are cache types — skip, do
    not create a page unless the symbol surfaces in a public request/response.
  - **`= delete` methods are hidden, not available.** Some request classes
    explicitly delete inherited builder methods to hide them, e.g.
    `QueryIteratorRequest` and `SearchIteratorRequest` both declare
    `WithIDs(...) = delete` / `SetIDs(...) = delete` (they only support a single
    target vector). Such methods must NOT be documented, backfilled, or surfaced
    in reconciliation. Note the declarations often carry a trailing
    `// NOLINT(modernize-use-equals-delete)` comment on the same line.
  - **Do not pipe `grep ... | grep -v "//"` when verifying `= delete` methods.**
    The `// NOLINT(...)` trailing comment on a `= delete` declaration makes
    `grep -v "//"` drop the whole line, which falsely makes a deleted method look
    absent (this once caused a page to wrongly document a deleted `WithIDs`).
    Verify directly against the tag source:
    `git -C sdk-tmp/sdks/milvus-sdk-cpp show v2.6.7:src/include/milvus/request/dql/SearchIteratorRequest.h | grep -nE "= delete"`.
  - Deleted methods also trip the gap-report script, which counts any
    `With*`/`Set*`/`Add*` declaration (including `= delete`) as "present in
    code" and reports them as MISSING on pages that correctly omit them — treat
    such findings as false positives and confirm against the header source.

## pymilvus

- **SDK repo**: `pymilvus` (cloned into `sdk-tmp/sdks/pymilvus/`)
- **Online URL**: `https://milvus.io/api-reference/pymilvus/<version-line>/` (route `pymilvus`; latest `v3.0.x`)
- **Public API surface**: the `pymilvus/` package:
  - `pymilvus/milvus_client/milvus_client.py` — `MilvusClient` (main V2 API)
  - `pymilvus/client/*.py` — legacy client (`connections`, `utils`, ...)
  - `pymilvus/orm/*.py` — ORM API (`collection.py`, `schema.py`, `types.py`, ...)
  - `pymilvus/entities/*.py` — schema/entity types
  - `pymilvus/model/*.py` — embedding models
  - `pymilvus/bulk_writer/*.py` — bulk writer
  - `pymilvus/function_chain/`, `pymilvus/rerank/*`, `pymilvus/data/*`
- **Doc tree**: `API_Reference/pymilvus/<version-line>/` with categories
  MilvusClient, DataImport, EmbeddingModels, FileResource, ORM, Rerankers,
  Volume. Method pages are named `<method>.md` (e.g. `MilvusClient/Collections/create_collection.md`).
- **Shared exception type**: `MilvusException` (thrown by operations across the
  tree) has a dedicated page in the top-level `Exceptions/` category
  (`Exceptions/MilvusException.md`).
- **Page mapping**:
  - `MilvusClient.*` methods → `MilvusClient/<Group>/<method>.md`
    (Groups = Database, Collections, Vector, ...).
  - ORM classes/functions → `ORM/...`.
  - `pymilvus/model/*` → `EmbeddingModels/...`; bulk writer → `DataImport/...`.
- **Tags**: plain `vX.Y.Z` (`v3.0.0`, `v3.0.1`, `v2.6.x`, ...). Ignore `-dev`
  tags (e.g. `v3.0.1.dev0`).
- **Version pins**: `About.md` compatibility table + `pip install --upgrade
  pymilvus==v3.0.1` (note the odd `==v<ver>` form — keep the `v`).
- **Extraction commands**:

  ```bash
  git -C sdk-tmp/sdks/pymilvus diff --stat v3.0.0..v3.0.1 -- pymilvus/
  git -C sdk-tmp/sdks/pymilvus diff v3.0.0..v3.0.1 -- pymilvus/

  # public methods on MilvusClient at a tag
  git -C sdk-tmp/sdks/pymilvus show v3.0.1:pymilvus/milvus_client/milvus_client.py | grep -n "^    def \|^    async def "
  ```

- **Known quirks**: pages use Python signatures with `**PARAMETERS:**`
  describing each argument; new features are annotated "In PyMilvus vX.Y.Z or
  later". `milvus_client.py` is huge — grep per method rather than reading whole.
  Most operations return plain dicts/lists, so the response surface is the
  documented return type itself; only audit typed response classes (e.g. bulk
  writer, `pymilvus/data/*`) for missing members (SKILL.md Pass 1).
- **Rerank family (Step 5b)**: `BaseRanker` subclasses `RRFRanker` and
  `WeightedRanker` (`pymilvus/client/abstract.py`) surface only through the
  `hybrid_search()` `rerank`/`ranker` parameter prose — v2.6.x documents them on
  `MilvusClient/Vector/BaseRanker.md`, v3.0.x inlines them in the hybrid_search
  pages; flag any of them absent from the tree as a Step 5b finding. The
  **model rerank-function family** (`pymilvus/rerank/*` → `Rerankers/<Name>RerankFunction/`,
  from `milvus_model`) is a separate family and must stay under `Rerankers/`,
  not be confused with the function-score rankers.

## milvus-sdk-java

- **SDK repo**: `milvus-sdk-java` (cloned into `sdk-tmp/sdks/milvus-sdk-java/`)
- **Online URL**: `https://milvus.io/api-reference/java/<version-line>/` (route `java`; latest `v3.0.x`)
- **Public API surface**: `sdk-core/src/main/java/io/milvus/`:
  - `io/milvus/v2/` — MilvusClientV2 (current API)
  - `io/milvus/client/`, `io/milvus/response/` — legacy V1 API
  - `sdk-bulkwriter/` — bulk writer
- **Doc tree**: `API_Reference/milvus-sdk-java/<version-line>/v2/` holds the V2
  pages with categories Authentication, CDC, Client, Collections, Database,
  DataImport, FileResources, Management, Partitions, ResourceGroup, Snapshots,
  Vector, Volume; `v1/` holds legacy pages. (The java tree nests the API version
  as `v1/` / `v2/` subfolders — do not confuse these with Milvus versions.)
  These are independent documentation surfaces: never link `v1/` pages to `v2/`
  pages or the reverse. Resolve same-named symbols against the matching source
  generation (`io/milvus/response/DescIndexResponseWrapper.IndexDesc` for V1 is
  distinct from `io/milvus/v2/service/index/response/DescribeIndexResp.IndexDesc`
  for V2).
- **Dedicated nested allowlist (V2)**: `CreateCollectionReq.CollectionSchema`,
  `.FieldSchema`, `.StructFieldSchema`, `.Function`, `IndexParam.MetricType`,
  and `IndexParam.IndexType` must have V2 standalone pages despite source
  nesting. Do not fold them into owner-operation pages or replace them with
  cross-generation links. Non-allowlisted nested request/response subtypes, such
  as `GetReplicateInfoResp.MessageID`, are inline-only.
- **Page mapping** (V2): `io/milvus/v2/service/<group>/request/*Req.java` →
  `<Category>/<Group>/...` pages (groups: `collection`, `vector`, `database`,
  `partition`, `index`, `rbac`→Authentication, `resourcegroup`, `snapshot`,
  `cdc`, `utility`). Request classes are Lombok `@Builder` classes — the builder
  method name for a parameter is **the field name** (e.g. `SearchReq.builder()
  .collectionName(...)`), NOT a `withXxx()`/`setXxx()` method.
- **Type page layout**: related-type clusters go in a subdirectory named after
  the primary type (`Vector/FunctionScore/FunctionScore.md`,
  `Vector/Highlighter/Highlighter.md`, `Collections/Function/`); single types are
  flat (`Vector/DataType.md`). New type clusters (e.g. `FunctionChain` +
  `FunctionChainArg/Expr/Op/Stage`) must follow this subdirectory convention.
  The shared exception type `MilvusClientException` is placed at
  `v2/Client/MilvusClientException.md`.
- **Rerank family (Step 5b)**: `RRFRanker`/`WeightedRanker`/`BoostRanker`/
  `DecayRanker`/`ModelRanker` are dedicated-type-allowlist pages in the
  `Collections/Function/` cluster (one page per type). Never fold them into
  operation pages or replace them with inline sections; `SearchReq.functionScore`
  (a `FunctionScore`) is where the Boost/Decay/Model rankers are consumed, and
  `HybridSearchReq.ranker` takes the RRF/Weighted family. Flag any ranker absent
  from the cluster as a Step 5b finding.
- **Legacy enum values**: `DataType.String` (value 20) exists in the SDK but is
  legacy/internal — do **not** document it; readers should use `DataType.VarChar`.
- **Tags**: plain `vX.Y.Z` (line `v3.0.x`; resolve the latest tag dynamically
  rather than hard-coding a patch number here).
- **Version pins**: `About.md` has many plain `3.0.5`-style literals (no `v`
  prefix) for Maven/Gradle coordinates of both `milvus-sdk-java` and
  `milvus-sdk-java-bulkwriter`.
- **Extraction commands**:

  ```bash
  git -C sdk-tmp/sdks/milvus-sdk-java diff --stat v3.0.5..v3.0.9 -- sdk-core/src/main/java/io/milvus/v2/
  git -C sdk-tmp/sdks/milvus-sdk-java diff v3.0.5..v3.0.9 -- sdk-core/src/main/java/io/milvus/v2/

  # NEW parameters: diff the private fields of every request class between tags.
  # Because java uses Lombok @Builder, an added field = a new builder method.
  git -C sdk-tmp/sdks/milvus-sdk-java diff v3.0.5..v3.0.9 -- sdk-core/src/main/java/io/milvus/v2/ \
    | grep -E "^[+-]    private " | sort | uniq

  # fields of one request class at a tag (side A for completeness checks)
  git -C sdk-tmp/sdks/milvus-sdk-java show v3.0.9:sdk-core/src/main/java/io/milvus/v2/service/vector/request/SearchReq.java \
    | grep -E "^    private " | sed -E 's/^    private (final )?//;s/^.* //;s/;//' | sort -u
  ```

- **Response surface** (see SKILL.md Pass 1): V2 response classes live in
  `io/milvus/v2/service/<group>/response/*Resp.java`
  (e.g. `DescribeCollectionResp.java`, `SearchResp.java`). Reconcile each
  operation page's `**RETURNS:**` block against them. The response members are
  documented as **getter methods only** (`` `getXxx()` `` bullets), never the raw
  Lombok fields — users access response data exclusively through getters.

  ```bash
  # side A: getter method names of one response class at a tag (Lombok @Data →
  # field list → getXxx() accessors; strip the field list to the getter surface)
  git -C sdk-tmp/sdks/milvus-sdk-java show v3.0.9:sdk-core/src/main/java/io/milvus/v2/service/collection/response/DescribeCollectionResp.java \
    | grep -E "^    private " | sed -E 's/^    private (final )?//;s/^.* //;s/;//' | sort -u \
    | sed -E 's/^[a-z]/\U&/;s/^/get/'
  # side B: getters documented on the page under **RETURNS:** (nested members are indented, so allow leading whitespace)
  grep -oE "^\s*- \`get[A-Za-z0-9_]+\(\)\`" API_Reference/milvus-sdk-java/v3.0.x/v2/Collections/describeCollection.md | \
    sed -E 's/^\s*- \`([A-Za-z0-9_]+)\(\)\`/\1/' | sort -u
  ```
  Format precedent: java pages describe the `*XxxResp*` return in one sentence
  followed by the response class's getter methods (`` `getXxx()` `` bullets);
  extend to the full getter list where the response carries meaningful fields.
  When a getter's return type has a dedicated page, link it instead of
  re-expanding every member inline. The Java V2 dedicated nested allowlist
  (`CreateCollectionReq.CollectionSchema`, `.FieldSchema`,
  `.StructFieldSchema`, `.Function`, `IndexParam.MetricType`, and
  `IndexParam.IndexType`) keeps standalone subtype pages; non-allowlisted
  nested request/response subtypes are expanded on their owner pages.

- **Known quirks**: doc pages use `**PARAMETERS:**`/`**RETURNS:**` with Java
  types; `About.md` needs every version literal bumped (bulkwriter too). Do NOT
  grep for `with[A-Z]`/`set[A-Z]` — Lombok builders generate no such source
  methods; the `private` field list of a `*Req` class IS the parameter surface.

## milvus-sdk-go

- **Online URL**: `https://milvus.io/api-reference/go/<version-line>/` (route `go`; latest `v3.0.x`)
- **SDK repo**: NOT a standalone repo. The Go SDK is the `client/` module inside
  `milvus-io/milvus`. In Step 0 run `prepare_sdk milvus` (clone lands at
  `sdk-tmp/sdks/milvus/`). The milvus repo is far larger than the other SDK repos, so
  the partial clone takes noticeably longer.
- **Public API surface**: `client/` (Go module
  `github.com/milvus-io/milvus/client/v3`). Ignore everything outside `client/`
  (server-side `internal/`, `pkg/`, etc.).
- **Doc tree**: `API_Reference/milvus-sdk-go/<version-line>/`.
- **Tags**: Go SDK releases are tagged `client/vX.Y.Z` inside the milvus repo
  (e.g. `client/v2.6.5`) — NOT plain `vX.Y.Z`. Pre-release tags carry a suffix
  (e.g. `client/v3.0.0-beta`); stable `client/v3.0.0` was cut 2026-09-12. Diff
  with, e.g.:

  ```bash
  git -C sdk-tmp/sdks/milvus diff client/v2.6.2..client/v2.6.5 -- client/
  git -C sdk-tmp/sdks/milvus show client/v2.6.5:client/milvusclient/collection.go
  ```

  When resolving "latest", prefer **stable** tags over pre-releases (beta/rc);
  if the newest tag for a line is pre-release, ask the user before documenting it.
  Also verify any `client/vX.Y.Z` link in `About.md` actually resolves — links to
  nonexistent tags (e.g. a stable `client/v3.0.0` that was never cut) are a
  reconciliation finding to fix.
- **Version pins**: `About.md` compatibility table links to git tags
  (e.g. `client/v2.6.5`); links must point at tags that actually exist.
- **Extraction commands**:

  ```bash
  # what changed between tags (client module only)
  git -C sdk-tmp/sdks/milvus diff --stat client/v2.6.2..client/v2.6.5 -- client/
  git -C sdk-tmp/sdks/milvus diff client/v2.6.2..client/v2.6.5 -- client/milvusclient/ client/entity/ client/index/

  # side A: client methods at a tag (EXCLUDE blacklisted symbols — currently only
  # GetService(), a test/trusted backdoor that must never be documented. Other
  # methods that take or return raw proto types, e.g. the CDC/ and Snapshot/ ones,
  # ARE real documented features — keep them.)
  git -C sdk-tmp/sdks/milvus grep -n "^func (c \*Client) [A-Z]" client/v3.0.0 -- client/milvusclient/ | grep -v _test | \
    grep -v "GetService(" | sed -E 's/.*\) ([A-Za-z0-9_]+)\(.*/\1/' | sort -u

  # side A: option constructors at a tag
  git -C sdk-tmp/sdks/milvus grep -n "^func New[A-Z]" client/v3.0.0 -- client/milvusclient/*.go | grep -v _test | \
    sed -E 's/.*func (New[A-Za-z0-9_]+)\(.*/\1/' | sort -u
  ```

- **Response surface** (see SKILL.md Pass 1): output types live in
  `client/milvusclient/results.go` (`ResultSet`, `InsertResult`, `UpsertResult`,
  `DeleteResult`, ...) and `client/entity/*.go`. Reconcile each operation page's
  return/result section against them:

  ```bash
  # side A: exported fields of a result type at a tag
  git -C sdk-tmp/sdks/milvus show client/v3.0.0:client/milvusclient/results.go | \
    grep -oE "^type (ResultSet|InsertResult|UpsertResult|DeleteResult) struct" 
  git -C sdk-tmp/sdks/milvus grep -n "ResultCount\|^type ResultSet struct" client/v3.0.0 -- client/milvusclient/results.go
  # side B: members documented inline in the operation's RETURNS block
  # (nested members are indented)
  grep -oE "^\s*- \*\*[A-Za-z_]+\*\*" API_Reference/milvus-sdk-go/v3.0.x/Vector/Insert.md | \
    sed -E 's/^\s*- \*\*([A-Za-z_]+)\*\*/\1/' | sort -u
  ```
  Go operation response/result wrappers (`ResultSet`, `InsertResult`,
  `UpsertResult`, `DeleteResult`, task handles, and bulk-writer response
  structs) are documented inline under the operation's `**RETURN TYPE:**` /
  `**RETURNS:**`; do not create or preserve standalone wrapper pages during
  reconciliation. Reusable domain types reached through wrapper members (for
  example `entity.Collection`) may have dedicated pages and must be linked.

- **Blacklist**: `Client.GetService()` (returns the raw gRPC
  `milvuspb.MilvusServiceClient`) is a test/trusted backdoor and is **blacklisted**
  — it must NEVER be documented, backfilled, or surfaced in reconciliation; if a
  page documents it, remove it (confirm with the user first). The side-A method
  extraction above excludes it. Do NOT blacklist other methods that take or return
  raw proto types — e.g. the CDC/ (`UpdateReplicateConfiguration`,
  `GetReplicateInfo`, `CreateReplicateStream`, `DumpMessages`) and Snapshot/
  (`DescribeSnapshot`, `GetExportSnapshotState`, `GetRestoreSnapshotState`,
  `ListRestoreSnapshotJobs`) operations ARE real, documented features; keep them.
- **Rerank family (Step 5b)**: `Vector/Reranker.md` documents the `Reranker`
  interface and its constructors (`NewRRFRanker()`, `NewWeightedReranker()`);
  the function-based rankers (boost/decay/model) surface through
  `entity.FunctionScore` (`Collection/FunctionScore.md`, v3.0.x). Reconcile the
  hybrid-search rerank and the search FunctionScore surfaces together, and flag
  a ranker missing from the tree as a Step 5b finding.

## milvus-sdk-node

- **SDK repo**: `milvus-sdk-node` (cloned into `sdk-tmp/sdks/milvus-sdk-node/`)
- **Online URL**: `https://milvus.io/api-reference/node/<version-line>/` (route `node`; latest `v3.0.x`)
- **Public API surface**: the `milvus/` directory:
  - `milvus/MilvusClient.ts` — top-level client facade
  - `milvus/grpc/*.ts` — gRPC channel (BaseClient, Collection, Database, Data,
    Partition, MilvusIndex, Resource, User)
  - `milvus/http/*.ts`, `milvus/types.ts`, `milvus/types/`, `milvus/const/`
- **Doc tree**: `API_Reference/milvus-sdk-node/<version-line>/` with categories
  Authentication, Client, Collections, Database, DataImport, Management,
  Partitions, ResourceGroup, Snapshot, Vector.
- **Page mapping**: client methods (e.g. `createCollection`) → category pages;
  types under `milvus/types/` → the page documenting that type.
  The SDK throws plain `Error` / gRPC `ServiceError`; there is **no** `MilvusError`
  class in the source, so operation pages document the thrown error as
  `**EXCEPTIONS:**` with a `- **Error**` bullet (do not create a `MilvusError`
  page and do not link one).
  (Per the SKILL.md placement rule there is no standalone `types/` directory:
  the legacy `types/SearchAggregation.md` was moved to `Vector/SearchAggregation.md`;
  place new type pages in their business-domain category.)
- **TS discriminated unions → ONE page, not one per member**: the SDK uses
  TypeScript discriminated unions (e.g. `Highlighter = LexicalHighlighter |
  SemanticHighlighter`, `SearchData = SearchVector | SearchText | SearchEmbList`).
  Document the union type on a single page — `# <Union>` with the union
  declaration, then a `## <Member>` section per member interface (each with its
  own ```` ```typescript ```` declaration and `**FIELDS:**` block), then one
  `## Example`. Do **not** create a separate page per union member. This node
  union rule overrides the generic "Highlighter / LexicalHighlighter /
  SemanticHighlighter never merged" guidance, which applies to Java V2's
  inheritance model, not TS unions. Precedent: `Vector/Highlighter.md` (union +
  `## LexicalHighlighter` + `## SemanticHighlighter`).
- **Language tags**: the SDK is written in TypeScript. Use `javascript` for
  runnable examples and `## Request Syntax` blocks, and `typescript` for
  type-declaration blocks (enum/interface/type declarations), never an
  `interface`/`enum` inside a `javascript` fence.
- **Blacklist**: `dummy()` (runs the legacy JSON `Dummy` RPC) is a debug-only
  diagnostic backdoor and is **blacklisted** — it must NEVER be documented,
  backfilled, or surfaced in reconciliation; if a page documents it, remove it
  (confirm with the user first). It is intentionally not part of the documented
  API surface. Other proxy/telemetry administration RPCs (`allocTimestamp`,
  `getComponentStates`, `registerLink`, `getClientTelemetry`,
  `pushClientCommand`, `deleteClientCommand`) ARE real, documented features;
  keep them.
- **Rerank family (Step 5b)**: `Vector/RerankerObj.md` documents the
  hybrid-search `rerank` parameter's `RerankerObj` (strategy/params) shape;
  `Vector/FunctionScore.md` covers the single-vector search function-score path.
  Reconcile both surfaces together and flag a missing rerank/function-score page
  as a Step 5b finding.
- **Tags**: plain `vX.Y.Z` (line `v3.0.x`; resolve the latest tag dynamically
  rather than hard-coding a patch number here).
- **Version pins**: NONE — `About.md` uses `v3.0.0+` → `**latest**` rows and
  `yarn add @zilliz/milvus2-sdk-node` with no pinned version, so patch bumps do
  NOT touch `About.md`.
- **Extraction commands**:

  ```bash
  git -C sdk-tmp/sdks/milvus-sdk-node diff --stat v3.0.3..v3.0.4 -- milvus/
  git -C sdk-tmp/sdks/milvus-sdk-node diff v3.0.3..v3.0.4 -- milvus/

  # public methods on the client at a tag
  git -C sdk-tmp/sdks/milvus-sdk-node grep -n "async [a-zA-Z]*(\|public [a-zA-Z]*(" v3.0.4 \
    -- milvus/MilvusClient.ts milvus/grpc/GrpcClient.ts milvus/http/HttpClient.ts
  ```

- **Response surface** (see SKILL.md Pass 1): response interfaces live in
  `milvus/types/Response.ts` and the per-operation type files
  (`milvus/types/Search.ts` → `SearchRes`, `milvus/types/Collection.ts` →
  collection responses, ...). Reconcile each operation page's return section
  against them:

  ```bash
  # side A: members of one response interface at a tag
  git -C sdk-tmp/sdks/milvus-sdk-node show v3.0.4:milvus/types/Search.ts | \
    grep -oE "^[[:space:]]*(readonly )?[A-Za-z_]+(\??):" | sed -E 's/:$//;s/^[[:space:]]*//' | sort -u
  # side B: members documented on the page (nested members are indented)
  grep -oE "^\s*- \*\*[A-Za-z_]+\*\*" API_Reference/milvus-sdk-node/v3.0.x/Vector/search.md | \
    sed -E 's/^\s*- \*\*([A-Za-z_]+)\*\*/\1/' | sort -u
  ```

## milvus-sdk-csharp

- **SDK repo**: `milvus-sdk-csharp` (cloned into `sdk-tmp/sdks/milvus-sdk-csharp/`)
- **Online URL**: `https://milvus.io/api-reference/csharp/<version-line>/` (route `csharp`; lines `v2.2.x`, `v2.6.x`, and `v3.0.x` exist)
- **Public API surface**: `Milvus.Client/` (namespace `Milvus.Client`).
  A **newer `Milvus.Client.V2/` implementation** (in-repo) is being prepared as
  the basis for the next csharp versions (2.6.x / 3.x) — future csharp docs
  should be written from `Milvus.Client.V2/` (`MilvusClientV2.*.cs`), not the
  legacy `Milvus.Client/` V1 API.
- **Doc tree**: `API_Reference/milvus-sdk-csharp/<version-line>/` with the legacy
  `v2.2.x` line and the `v2.6.x`/`v3.0.x` lines built from `Milvus.Client.V2/`.
- **Related-type clusters use the java subdirectory layout** (same as java/cpp):
  when a source file declares a primary type plus related classes (e.g.
  `Reranker.cs` has `IReranker` + `FunctionReranker<T>`/`RrfReranker`/
  `WeightedReranker`/`BoostRerank`/`DecayRerank`/`ModelRerank`), document each
  type in **its own page inside a `<Type>/` subdirectory** — main type at
  `<Type>/<Type>.md` with a "Related types" list linking each sibling. Do NOT
  merge related types into one page as `##` sections. `Vector/Reranker/` is the
  precedent.
- **Page mapping**: `MilvusClient` methods → operation pages; the doc tree is
  small — map each method to its page directly by name.
- **Tags**: `v2.2.x`, `v2.3.0-preview.1`, etc. Note many versions are
  `-preview.N` / `-beta.N` / `-alpha.N` suffixed.
- **Version pins**: `About.md` lists compatibility rows (`v2.2.2 | main`) and
  `dotnet add package Milvus.Client --version 2.2.2-preview.5`.
- **Extraction commands**:

  ```bash
  git -C sdk-tmp/sdks/milvus-sdk-csharp diff --stat v2.2.2-preview.5..v2.2.2-preview.6 -- Milvus.Client/
  git -C sdk-tmp/sdks/milvus-sdk-csharp diff v2.2.2-preview.5..v2.2.2-preview.6 -- Milvus.Client/

  # public methods at a tag
  git -C sdk-tmp/sdks/milvus-sdk-csharp grep -n "public .*Task<" v2.2.2-preview.6 -- Milvus.Client/
  ```

- **Response surface** (see SKILL.md Pass 1): result classes live flat in
  `Milvus.Client/` (`SearchResults.cs`, `MutationResult.cs`, `RoleResult.cs`,
  `UserResult.cs`, `FlushResult.cs`, `GrantResult.cs`, `QuerySegmentResult.cs`,
  ...). Reconcile each operation page's return section against them. Result
  wrappers stay inline under `**RETURN TYPE:**` / `**RETURNS:**`, and reusable
  domain types returned by their properties may have dedicated pages.

  ```bash
  # side A: public getter properties of a result class at a tag
  git -C sdk-tmp/sdks/milvus-sdk-csharp show v2.2.2-preview.6:Milvus.Client/MutationResult.cs | \
    grep -oE "public [A-Za-z<>.]+ [A-Z][A-Za-z]+ \{ get" | sed -E 's/.* (.*) \{ get/\1/' | sort -u
  # side B: members documented on the page (nested members are indented)
  grep -oE "^\s*- \*\*[A-Za-z_]+\*\*" API_Reference/milvus-sdk-csharp/v2.2.x/Vector/insertAsync().md 2>/dev/null | \
    sed -E 's/^\s*- \*\*([A-Za-z_]+)\*\*/\1/' | sort -u
  ```
  For the future `Milvus.Client.V2/` line, apply the same check against the V2
  result types instead.

- **Known quirks**: csharp docs today exist for the `v2.6.x` line (built from
  `Milvus.Client.V2/`, namespace `Milvus.Client.V2`) alongside the legacy
  `v2.2.x` line (`Milvus.Client/`). Page naming: operation-page filenames carry
  the method name **without** a trailing `()` (e.g. `CreateAliasAsync.md`, not
  `CreateAliasAsync().md`). Every RPC operation page includes an
  `**EXCEPTIONS:**` section linking `Client/MilvusException.md` (see the
  shared exception/status/return-code rule in SKILL.md); `MilvusException` and
  `MilvusErrorCode` each have a dedicated page under `Client/`.
- **Inline-expansion form differs from other SDKs**: C# expands a type inline
  with a bold `**T**` type name + a code sketch (`// -> type` member list) + a
  `**PARAMETERS:**`/`**METHODS:**` member block — there is NO `(*T*)`
  annotation. Detectors and dedup sweeps must recognize this form (see SKILL.md
  Step 9 "Detect every inline-expansion form" and Scripted batch edits
  pitfalls). Per-endpoint-unique top-level response wrappers/envelopes that the
  operation pages already expand inline never keep a standalone page, while
  response **subtypes** referenced from multiple pages (`SingleResult`,
  `HighlightResult`) keep their standalone pages and are linked. Exception: the
  bulk-import REST family shares one top-level envelope, `BulkImportResp`, so it
  keeps a standalone page under `DataImport/` and the operation pages link to
  it (same rule as Rust/C++ `BulkImportResponse`).
- **Rerank family (Step 5b)**: `Vector/Reranker.md` documents the rerank family
  in one page — `IReranker`, `RrfReranker`, `WeightedReranker` (rank_params
  strategies) plus `BoostRerank`/`DecayRerank`/`ModelRerank` (the
  `FunctionReranker<T>` function-score path) — with `Collections/FunctionScore.md`
  alongside. Reconcile the full family and flag any rerank type missing from the
  page as a Step 5b finding.

## milvus-sdk-rust

- **SDK repo**: `milvus-sdk-rust` (cloned into `sdk-tmp/sdks/milvus-sdk-rust/`)
- **Online URL**: `https://milvus.io/api-reference/rust/<version-line>/` (route `rust`; lines `v2.6.x` and `v3.0.x` exist and are maintained)
- **Public API surface**: crate `milvus-sdk-rust`, `src/v2/` (`ClientV2` at
  `src/v2/client.rs`; types/requests under `src/v2/`); examples under `examples/v2/`.
- **Doc tree**: `API_Reference/milvus-sdk-rust/<version-line>/` with categories
  Authentication, CDC, Client, Collections, Database, DataImport, FileResources,
  Management, Partitions, ResourceGroup, Snapshots, and Vector.
  (If a brand-new line is ever added, use the **New SDK bootstrap mode** with
  `milvus-sdk-cpp` or `milvus-sdk-java` as the structure template.)
- **Type page placement**: type/enum pages live in the business-domain category
  that surfaces them — never in a standalone `types/` directory (the legacy
  `types/` directory was dissolved; do not recreate it). Placement:
  `IndexDesc`/`IndexStateCode`/`CompactionStateCode`/`SegmentLevel`/
  `SegmentState`/`TargetSizeUnit` → `Management/`; `CollectionDesc`/
  `ConsistencyLevel`/`IndexParam`/`LoadState` → `Collections/`;
  `RRFRerank`/`WeightedRerank`/`BoostRerank`/`DecayRerank`/`ModelRerank` →
  `Collections/Function/` (java-style family cluster: one page per type, with a
  "Related types" list linking the siblings in `Function.md` — the cpp
  `Collections/Function/` precedent);
  `EntityRow`/`FieldPartialUpdateOp`/`FilterTemplateValue`/`FunctionChain`/
  `FunctionScore`/`Highlighter`/`OrderByField`/`SearchAggregation`/
  `SearchVectors` → `Vector/`.
  **This placement list is not an exemption from Step 10.** A type named here
  that is referenced by only ONE page at the target tag must still be folded
  into that page and the standalone page deleted (Step 10 is unconditional).
  **Zero-coverage traps (Step 5b)**: rust has no class inheritance, but several
  public types are surfaced only through prose or trait impls and are easily
  missed by the `(*T*)`-annotation scan. `LexicalHighlighter`,
  `SemanticHighlighter`, and `HighlightQuery` are public structs in
  `src/v2/types/dql.rs` that appear in the docs only via the
  `impl From<LexicalHighlighter> for Highlighter` /
  `impl From<SemanticHighlighter> for Highlighter` conversions
  (`dql.rs:909`, `dql.rs:962`) — they are *converted into*, not subclasses of,
  `Highlighter`. `HighlightType` (`dql.rs:831`) and `HighlightResult`
  (`dql.rs:1774`) likewise have no annotation references of their own.
  Reconciliation must document these alongside `Highlighter` wherever it is
  documented (page or inline), never treat a prose `From<...>` mention as
  coverage, and flag any of them absent from the tree as a Step 5b finding.
  The **rerank family** — `RRFRerank`, `WeightedRerank`, `BoostRerank`,
  `DecayRerank`, `ModelRerank` (`src/v2/types/dql.rs`, built by the
  `rerank_function()` helper) — is the same trap: the types appear in the docs
  only via the `rerank(...)` parameter prose and their
  `Deref<Target = Function>` impls, never as `(*T*)` annotations. They are
  documented as the `Collections/Function/` family cluster (one page per type);
  `RRFRerank`/`WeightedRerank` are the `hybrid_search()` rerank strategies,
  `BoostRerank`/`DecayRerank`/`ModelRerank` are the function-based rankers for
  single-vector `search()` via `FunctionScore`. Reconciliation must flag any
  rerank type absent from the cluster as a Step 5b finding and must not document
  them inline in an operation page or fold them (they are on the SKILL.md
  dedicated-type allowlist).
- **Dedicated type pages (per-SDK)**: `FieldData` and `Ids` are leaf data
  types with dedicated rust pages — `Vector/FieldData.md` and `Vector/Ids.md`
  — kept scoped to this SDK section (and the cpp section where they overlap),
  never in the generic SKILL.md list. (Other SDKs only surface the `milvus.proto`
  messages `FieldData`/`Ids` — e.g. java V1 legacy pages, node search responses
  — which are the wire-protocol types, not SDK public APIs, and need no page.)
  `FunctionType` IS on the generic list (it exists in java/cpp too) and rust
  documents it at `Collections/FunctionType.md`. References to these types from
  request fields (`columns: Vec<FieldData>`, `ids: Ids`) and response members
  (`get_output_fields()`, `get_ids()`) link the corresponding `Vector/*.md`
  page. `BulkImportResponse` — the single top-level envelope shared by the
  bulk-import REST endpoints (`bulk_import`, `abort_import`, `commit_import`,
  `get_import_progress`, `list_import_jobs`) — keeps a standalone page at
  `DataImport/BulkImportResponse.md`, and those operation pages link to it
  (shared top-level response class exception; see SKILL.md Step 9).
- **Tags**: plain `vX.Y.Z` (e.g. `v3.0.1`, `v3.0.2`, `v2.6.1`).
- **Conventions**: import via `use milvus::v2::prelude::*;`; connect with
  `ClientV2::new(&ConnectConfig::new().uri(uri).token("root:Milvus")).await?`;
  requests use `XxxRequest::builder()....build()?`.
- **Operation page filename and title convention (Step 8b)**: Rust public
  methods are snake_case (e.g. `create_collection`, `list_collections`), so
  operation page filenames must be snake_case too (e.g. `create_collection.md`)
  and their titles must be `# create_collection()`.
  Type pages (enums, structs, response-model pages) keep their PascalCase
  source-name filenames and are not affected by Step 8b. Format checks must
  rename PascalCase operation pages, replace PascalCase titles with the
  snake_case API name, and update every link in the same pass.
- **Version pins**: `About.md` compatibility table + `cargo add milvus-sdk-rust@<ver>`.
- **Extraction commands**:

  ```bash
  git -C sdk-tmp/sdks/milvus-sdk-rust diff --stat v3.0.1..v3.0.2 -- src/v2/
  git -C sdk-tmp/sdks/milvus-sdk-rust show v3.0.2:src/v2/client.rs
  git -C sdk-tmp/sdks/milvus-sdk-rust grep -n "pub async fn\|pub struct\|pub fn" v3.0.2 -- src/v2/client src/v2/request | head
  ```

- **Response surface** (see SKILL.md Pass 1): response structs live in
  `src/v2/response/<category>.rs` (`DescribeCollectionResponse`,
  `SearchResponse`, ...) plus `src/v2/bulk_import.rs` and task types in
  `src/v2/client/utility.rs` (e.g. `OptimizeTask`). Reconcile each operation
  page's return section against them. Extract the **accessor methods with
  return types** from the `impl XxxResponse` block — NOT the raw struct fields
  Response wrappers stay inline under `**RETURN TYPE:**` / `**RETURNS:**`;
  reusable domain types such as `FieldData` keep dedicated pages and are linked.
  Brace-balance the impl
  block; a naive "cut at the first `\n}`" conflates methods of the *next* impl
  (this corrupted Rust `SingleResult` with `QueryResults`' getters). Resolve
  type aliases first: `InsertResponse = UpsertResponse = DeleteResponse =
  DmlResponse`, `GetResponse = QueryResponse`, `HybridSearchResponse =
  SearchResponse`. Nested member types without their own getters (e.g. the enums
  `WalName`, `AggregationBucketValue`, `AggregationMetricValue`) are leaf
  descriptions or links, not expanded:

  ```bash
  # side A: public getter accessors (name + return type) of a response struct
  git -C sdk-tmp/sdks/milvus-sdk-rust show v3.0.2:src/v2/response/collection.rs | \
    sed -n '/^impl DescribeCollectionResponse/,/^}/p' | \
    grep -oE "pub (async )?fn [a-z_0-9]+\([^)]*\) -> [^\{]+" | sed -E 's/pub (async )?fn //'
  # side B: accessors documented on the page under **METHODS:** (nested members
  # are indented, so allow leading whitespace)
  grep -oE "^\s*- \`[a-z_0-9]+\(\)\`" API_Reference/milvus-sdk-rust/v3.0.x/Collections/DescribeCollection.md | \
    sed -E 's/^\s*- \`([a-z_0-9]+)\(\)\`/\1/' | sort -u
  ```
