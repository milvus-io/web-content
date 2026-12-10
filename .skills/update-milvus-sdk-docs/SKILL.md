---
name: update-milvus-sdk-docs
description: Update the Milvus SDK API reference documentation under API_Reference/ in the web-content repository so it reflects a new SDK release, using the SDK repository's git tags as ground truth. Also audit/reconcile existing pages against a tag to fix omissions and errors, and run strict format checks (检查格式/check formatting) that walk the full 16-step reconciliation checklist. Use when the user asks to bump/update/refresh SDK reference docs, publish a new SDK version's API docs, audit/check/backfill/reconcile API_Reference for missing methods or wrong signatures, run a format check on the API_Reference trees, or mentions API_Reference, milvus-sdk-cpp, milvus-sdk-rust, pymilvus, milvus-sdk-java, milvus-sdk-go, milvus-sdk-node, milvus-sdk-csharp, and a version bump (e.g. "update cpp docs to v3.0.2").
---

# Update Milvus SDK Reference Docs

Update the hand-curated Markdown API reference for a Milvus SDK inside the
`web-content` repository. This repo is the **single source of truth** — do not
pull SDK docs from Feishu. Ground truth for "what changed in the API" comes from
the SDK repository's git tags.

## Usage

No slash command is needed — describe the task in natural language. The skill
loads when the request mentions SDK reference docs, `API_Reference/`, an SDK
name, and a version bump or audit. State the **scope** (which SDK / version
line), the **mode** (below), and — if you want the result on the remote — the
**push intent**.

### Scope

- **One SDK, one version line**: name the SDK and the version-line directory,
  e.g. `API_Reference/milvus-sdk-java/v3.0.x/`.
- **All SDKs**: "update all SDKs to latest" — iterates every SDK in
  `.skills/update-milvus-sdk-docs/references/sdk-map.md`.

### Modes (diff and reconciliation can be combined)

| Intent | Prompt example | Behavior |
|---|---|---|
| **Diff** (default) — bump to a specific newer version | "Update cpp SDK docs to v3.0.2" / "把 milvus-sdk-cpp 的 API_Reference 更新到 v3.0.2" | diff old..new, update only affected pages |
| **Diff + reconciliation** — bump AND fix omissions/errors | "Update the Java SDK docs to v3.0.9 and reconcile for omissions and errors" | diff + full-tree audit/backfill/fix |
| **Latest** — resolve from the repo's newest release tag | "Update the Java SDK docs to latest" / "更新 java sdk 到 latest 版本" | resolves latest tag; skips if already current |
| **All SDKs to latest** | "Update all SDKs to latest" / "更新所有sdk到latest"（可加"except go sdk"/"除了go sdk之外"排除；加"对账/纠错"则同时审计错漏） | per-SDK: create a **per-SDK branch** only for SDKs with actual changes; skip SDKs already current (or, if reconciliation was requested, those with no omissions/errors to fix) |
| **Reconciliation only** — audit existing pages | "Audit the cpp API_Reference against v3.0.2 for missing methods or errors" / "对账一下 cpp 的 API_Reference 文档，补遗漏、纠错" | no version bump; backfill + correct |

> **The table picks the VERSION/SCOPE, not the workflow.** Whatever the intent —
> diff/update, latest, reconciliation (对账), or format check (检查格式) — every
> run executes the **same unified workflow** (see [Unified workflow](#unified-workflow))
> in the same order: deterministic Steps 1–14 + Pass 1 response audit → format
> sweep (Steps 15/16 + pure-formatting items) → Pass 2 prose audit → final
> zero-violation validation with per-step evidence. The words "对账"、"更新",
> "latest", "检查格式", "check format" only decide which version/tag to target and
> whether to push; they never narrow the checklist.

### Pushing (only when you ask for it)

The skill **never commits, pushes, or opens a PR unless the instruction says so**.
Without a push intent it stops at local edits for review.

- Add "commit and push to the remote" / "提交到远程仓库" → creates a **per-SDK**
  branch `sdk/<project-name>-<version>-doc`, one **signed** commit each, and
  pushes only the branches that were actually created.
- Add "open a PR" / "提交 PR" → opens one PR per created branch (against `master`).
- Requires `gh` to be authenticated (`gh auth status`); if not, you get the
  local commands to run yourself.

**Common combined prompt** (multi-SDK + latest + reconcile + separate PRs):

- 中文: "更新 cpp 和 java sdk 的文档到最新版本，勘察错误和遗漏并纠正，然后分别提交 PR。"
- English: "Update the cpp and java SDK docs to the latest versions, reconcile for omissions and errors, and open a PR for each."

Both resolve the latest version per SDK, run diff + reconciliation, process the
SDKs strictly one at a time, and create one branch + one PR per SDK.

### What you get back

A per-page change list, the edited pages, a validation report (leftover version
strings, broken links, signature consistency), and a summary — all for your
review before anything is merged.

### Version sanity

Target versions must be **newer** than what the docs currently show (a version
line always documents its latest patch). Asking for an older version stops the
run with a clarification instead of downgrading.

## Ground rules

- Each `API_Reference/<sdk>/<version-line>/` directory (e.g. `milvus-sdk-cpp/v3.0.x/`)
  documents the **latest patch of that version line**. When a new patch is released,
  update the docs **in place** in that directory.
- Do NOT rely on a local checkout of the SDK repo — other users may not have
  one. Fetch the SDK repo from GitHub into `sdk-tmp/sdks/` (gitignored) and compare
  tags there. Clean it up when done (see Step 0).
- Split the work into **deterministic** and **generative** parts:
  - Deterministic: git diff, extracting signatures/enum values, mapping symbols to
    pages, validating. Do these with shell commands, not by guessing.
  - Generative: writing/rewriting the prose, descriptions, examples. Use the exact
    diff hunks as the factual basis — never invent signatures, parameters, or defaults.
- Keep deprecated API guidance scoped to the API generation documented by the page.
- Unless the user says otherwise, always confirm before changing. Keep every edit
  reviewable; produce a per-page change summary.
- **Zilliz Cloud-only capabilities are never documented in this tree.** The
  `API_Reference/` tree documents **self-hosted Milvus** only. A capability
  that exists solely for Zilliz Cloud global-cluster deployments — e.g. the
  `session()` / `MilvusClientSession` / `MilvusClientV2Session` family (a
  lightweight cluster-scoped DQL view obtained via `session(clusterId)` /
  `Session(clusterId)` / `session(cluster_id)`, its `close()` handle, and the
  `cluster_id` routing it injects) — has **no self-hosted equivalent** and is
  **not authored here**. Those pages are owned and authored by the Zilliz Cloud
  docs team (docs.zilliz.com). Do NOT create such pages when diffing or
  reconciling, and retire any that exist: remove the operation/type pages, their
  method-list entries on the client page, and every cross-reference — including
  deprecation notes on other pages that point at a session type as the
  replacement (rewrite those notes to drop the reference). Pages marked inline
  "applies to Zilliz Cloud only" are a tell — they belong cloud-side, not here.
- **Preserve `doc:block` markers** — some pages carry paired
  `<!-- doc:block:start id="…" -->` / `<!-- doc:block:end id="…" -->` region
  anchors consumed by the Zilliz Cloud docs pipeline. Never delete, rename, or
  reflow them away; a wholesale page rewrite must re-add the pairs (see
  [Reserved markers](#reserved-markers-docblock)). The Step 5 marker check
  fails the run when a changed page loses one.


**Every run applies the full checklist** — there is no separate "format check
mode". The words "检查格式" / "格式检查" / "check formatting" / "check format"
are only trigger synonyms, not a different workflow: they select the same
[Unified workflow](#unified-workflow) that "对账" / "reconcile" / "update"
select. Whatever the wording, execute the full checklist against the target
tree — Steps 1–14 (including sub-step 8b) plus Steps 15 and 16 in
[Reconciliation mode](#reconciliation-mode-audit-and-backfill-existing-pages)
(enum values on type pages, request parameter coverage, response member
coverage, method signature accuracy, standalone type page eligibility, inlined
enum format, cross-links, misplaced type pages, missing/absent inline
expansions, unnecessary standalone pages, operation page filename and title, error
reporting convention, About.md format compliance, example relevance, example
heading cardinality, standalone type-page examples, section heading forms,
multi-type page hierarchy / member ownership) plus the
Pass 1 response-surface audit. Apply the steps strictly,
one category at a time, and fix every violation found. The run also backfills
enum values, request parameters, response members, and signatures the steps
reveal as missing or wrong, and fixes pure formatting issues (wrong
property names, missing `**Constants:**` headers, empty member bullets, 3+
consecutive blank lines, missing or blank code-fence language tags, incorrect
titles, examples that describe a different API or type than the page documents,
standalone type or enum pages missing a `## Example` (see Step 13),
example headings that disagree with the number of examples in their section,
section headings that deviate from the canonical heading forms).
**Step 10 (unnecessary standalone pages) is applied unconditionally**:
a type page referenced by only one page is folded into that page and deleted,
regardless of why it was created and regardless of any per-SDK placement note
naming it a "dedicated" page.

**Strict evidence contract (applies to every run)**: the checklist is a hard
scope, not a suggestion. Never narrow the run to a subset such as enums,
titles, links, whitespace, or code snippets. Before editing, emit a
`FORMAT CHECK BASELINE` containing the target paths/tags, a complete source
API/type inventory, a complete Markdown page inventory, the source-to-page map,
and a type reference matrix showing every page that references each type. Then
execute Steps 1–16 in order. Do not replace a full pass with representative
samples; sample during diagnosis only, then reconcile every matching page.
The matrix must be source-backed and classified before Step 5: remove every
candidate whose name is absent from the target tag (the SDK tag the run checks
against — e.g. a `v3.0.2` tag; adapt "tag" to the SDK's own version naming),
then classify each remaining source-backed candidate by declaration kind and,
where the language has one, its package/module/namespace into the applicable
category — request wrapper, response wrapper/status model, enum,
request-data/domain model, client or pool API class, exception, or generic
nested field. Map the categories onto the SDK's own constructs (e.g. C++
request headers, go option structs, python request dataclasses); not every
category exists in every language. Record the classification
and source path for every candidate; do not treat section names such as
`Example` or prose tokens such as `Field` as types. Step 5 may not be marked
complete while any candidate remains `UNCLASSIFIED`.
Nested request/response subtypes default to inline owner-page documentation. A
reference such as `GetReplicateInfoResp.MessageID` counts as a reference to the
owner `GetReplicateInfoResp`, not as a second reference to the nested subtype;
the description links to the owner page. This default is subordinate to an
explicit dedicated-type allowlist: Java V2 `CreateCollectionReq.CollectionSchema`,
`.FieldSchema`, `.StructFieldSchema`, `.Function`, `IndexParam.MetricType`, and
`IndexParam.IndexType` must keep their own standalone pages even though they are
nested in source. An allowlisted type is never folded by reference count or
source nesting.
API generations are independent documentation surfaces. A `v1/` page resolves
types only against the V1 source namespace/API generation, and a `v2/` page
resolves types only against V2; never link one generation's page to the other
generation. Treat same-named types in different generations as distinct types
and use their fully qualified source owner when classifying or linking (for
example, Java V1 `DescIndexResponseWrapper.IndexDesc` and Java V2
`DescribeIndexResp.IndexDesc` are not the same type).

After every step, emit evidence in this exact shape:

```text
STEP <N>: PASS | FIXED | FAIL | INCOMPLETE
Scope: <files/categories/API surface inspected>
Evidence: <commands, inventory names, report paths, or line references>
Pages inspected: <count and list or explicit batch index>
Issues before: <count>
Issues after: <count>
Files changed: <list>
Remaining: <list or none>
```

Any unresolved violation, missing source/docs inventory, ambiguous reference
count, tool failure, or inability to inspect the complete scope makes the whole
run `FORMAT CHECK INCOMPLETE`. In that case, stop the format-check workflow and
do not create, push, open, or update a PR as complete. If a PR already exists,
mark its title/description with `[FORMAT CHECK INCOMPLETE]` and list the failed
steps. A PR may be submitted only after every applicable step is `PASS` or
`FIXED`, remaining is `none`, and a final rerun reports zero violations.

- **Branch discipline**: in a shared checkout sitting on `master`/upstream,
  create the per-SDK work branch (Step 7) BEFORE starting edits. Verify
  `git branch --show-current` before every commit or amend — running
  `git commit --amend` while on `master` rewrites upstream history.

## Scripted batch edits (type-page and dedup sweeps)

Type-coverage and dedup sweeps (creating standalone type pages, replacing
inline expansions with links) are mechanical but fragile. Follow this
discipline:

- **Enumerate targets explicitly.** Derive the exact list of target pages and
  types from the audit output (added files, matched annotations) — never from
  a loose pattern over all tree pages. A pass that reports zero matches is a
  bug: verify the target set is non-empty before writing anything.
- **Test extraction on real samples first.** Annotation formats vary per SDK
  and per page: `(*T*)`, `(*A* | *B*)`, `(*T[]*)`, nested member blocks, and
  flush-left paragraphs between a bullet and its nested expansion. Run the
  parser on representative pages and eyeball the matches before any write.
- **Small batches, immediate validation.** Apply one batch, then run the
  structural checks — broken-link scan, paren balance on annotation lines, no
  self-links inside type pages, no bare `([T](path))` forms — before the next
  batch. Never stack multiple passes without validating between them. When
  adding inline expansions, verify each `**RETURNS:**` section now contains
  actual member entries (bullets or code blocks naming fields with their
  types) — not just a summary sentence.
- **Watch for known pitfalls.** Indent-based parsing terminates at flush-left
  paragraphs between a bullet and its nested expansion (dedup silently skips
  the block); replacing `(*T*)` forms drops the italic markers unless the
  replacement re-wraps them (`(*[T](path)*)`, not `([T](path))`); and per-tree
  key mismatches (e.g. keys carrying a version prefix the lookup omits)
  silently empty the target set.
- **Do not assume one inline-annotation form.** The C# tree expands types
  inline with a bold `**T**` type name + code sketch + `**PARAMETERS:**`
  member block, not `(*T*)` annotations. A detector keyed only on `(*T*)` /
  `### T` forms silently reports zero inline expansions for C# and misses
  real "both inline and standalone page" duplicates (e.g. a top-level
  response wrapper page that its operation pages also expand inline). Include
  the C# bold-form detector and, when a scan reports zero matches, verify the
  target tree actually uses the scanned annotation form before trusting the
  result.

## Unified workflow

There is **one** workflow for every run. "对账" / "reconcile", "更新" /
"update", "latest", and "检查格式" / "check format" are the SAME run — they only
select the target version/tag and the push intent, never a different checklist.
The execution order is fixed:

1. **Deterministic pass** — Steps 1–14 (including sub-step 8b) + Pass 1
   response-surface audit: enum values, request parameter coverage, response
   member coverage, method signature accuracy, type-page eligibility, enum
   format, cross-links, misplaced type pages, operation filename/title,
   inline expansions, unnecessary standalone pages, error-reporting convention,
   About.md compliance, example relevance, example heading cardinality. Fix
   every finding before moving on.
2. **Format sweep** — Step 15 (section heading forms) + Step 16 (multi-type
   page hierarchy / member ownership) + the pure-formatting items (non-canonical
   type annotations, empty member bullets, 3+ consecutive blank lines, missing
   or blank code-fence language tags, incorrect titles, `**Constants:**`
   headers). Runs after the deterministic pass so the content is settled before
   the format pass.
3. **Pass 2 — AI prose audit** — last, when the structure is final: factual
   errors, typos, wrong defaults, outdated constraints, duplicate content
   (per-page review), on the settled pages.
4. **Final validation** — 0 broken links, 0 orphaned pages, 0 format
   violations, 0 dropped `doc:block` markers; emit per-step evidence and the
   per-page change summary.

The **strict evidence contract** below applies to every run (baseline
inventory, per-step PASS/FIXED/FAIL evidence, zero-violation gate), not only to
format checks.

See [Reconciliation mode](#reconciliation-mode-audit-and-backfill-existing-pages)
for the detailed Steps, Passes, and the response-surface audit.

## Repo layout & page conventions

```
API_Reference/<sdk>/<version-line>/
  About.md                          # canonical structure: see "About.md — canonical structure" under Doc style guide
  <Category>/<Operation>.md         # one file per operation, e.g. Vector/Search.md
  <Category>/<Type>.md              # class/struct pages, e.g. Collections/CollectionSchema.md
```

Type, enum, and class pages always live in the **business-domain category**
that surfaces them — never in a standalone `types/` directory. Place a type
page next to the operations that return or consume it (e.g.
`CompactionStateCode` → `Management/`, `LoadState` → `Collections/`,
`Highlighter` → `Vector/`). If a tree still has a legacy `types/` directory,
migrate the pages out instead of adding to it.

**external_collection API pages belong under the Collections category.**
The `refreshExternalCollection()` / `refresh_external_collection()` /
`RefreshExternalCollection()` family (refresh, list jobs, get progress, and
their `RefreshExternalCollectionJobInfo` / `RefreshExternalCollectionStateCode`
result types) is collection lifecycle work — the pages go under
`Collections/` (java `v2/Collections/`, go `Collection/`, pymilvus
`MilvusClient/Collections/`), never `Management/`. Some trees historically
misplaced them under `Management/`; moving them to `Collections/` is a
correct fix (relative links like `../Client/...` and same-dir links between
the moved pages stay valid because both categories sit at the same depth).

Operation page format (C++ example):

````markdown
# Query()

<one-line description>

```cpp
Status Query(const QueryRequest& request, QueryResponse& response)
```

## Request Syntax

```cpp
auto request = QueryRequest()
    .WithCollectionName(collection_name)
    ...
```

**REQUEST METHODS:**

- `WithCollectionName(const std::string& collection_name)`

    Set name of the collection.

**RETURNS:**

*Status*

Returns a status indicating whether the operation succeeded.

**ERROR HANDLING:**
## Example

```cpp
...
```
````

Type page format: `# <Type>`, description, a ```` ```cpp ```` block with
constructors/aliases, `**PARAMETERS:**`, then `**METHODS:**` grouping related
methods. Cross-page links are relative (e.g. `../Collections/DataType.md`).

## Reserved markers (doc:block)

Some pages under `API_Reference/` carry paired HTML-comment markers:

```markdown
<!-- doc:block:start id="some-lowercase-id" -->
...page content...
<!-- doc:block:end id="some-lowercase-id" -->
```

These are **load-bearing region anchors**, not leftover comments. The Zilliz
Cloud documentation pipeline (zilliztech/zdoc, shared-docs renderer) pins
commits of this repository and applies content transforms (insert / replace /
remove) *inside* these named regions to produce the Zilliz Cloud variants of
these pages on docs.zilliz.com / docs.zilliz.com.cn. The repo `AGENTS.md`
("Reserved markers (`doc:block`)") is the canonical rule text; for this skill
the operational rules are:

- The skill's update sources (SDK git tags) **do not contain markers**. When a
  diff/latest/reconciliation run rewrites a page wholesale, a page that
  carries markers **must get its marker pairs re-added at the equivalent
  regions in the same run** — same ids, same relative position (covering the
  same content the pair covered before). Never drop a pair because the
  rewritten page "reads cleaner" without them.
- Never change a marker `id`, move content across markers, or reorder marked
  regions relative to surrounding content without coordinating with the
  Zilliz Cloud docs team.
- Keep markers as standalone lines (they may be indented); a marker line
  carries nothing else. A marker pair must not split a fenced code block:
  `start` and `end` sit outside the fence or fully contain it.
- Editing *inside* a marked region is normal documentation work and is
  welcome. If a change substantially rewrites a marked region, note it in the
  PR description so the downstream consumer can re-pin.
- Adding new markers: coordinate with the Zilliz Cloud docs team first; use a
  lowercase kebab-case `id` unique within the page (`<sdk>-<topic>-<thing>`).

Before finishing a run, the Step 5 validation includes the bundled marker
check:

```bash
# per-SDK tree, against the upstream base resolved in Step 0:
python3 .skills/update-milvus-sdk-docs/scripts/check-doc-block-markers.py \
    API_Reference/<sdk>/<version-line>/ --diff <upstream-master>
# whole API_Reference tree, structural checks only:
python3 .skills/update-milvus-sdk-docs/scripts/check-doc-block-markers.py API_Reference/
```

It fails the run when a changed page loses a marker pair it had at the base
revision, when a page that carried markers is deleted, or when a pair is
unbalanced, non-standalone, or split by a fence. Fix the page (re-add the
pairs at the equivalent regions), or treat the loss as an intentional,
coordinated marker removal only with explicit user approval and a note in the
PR description.

## Workflow

> **Multi-SDK runs are processed STRICTLY one SDK at a time.** When the user
> asks to update several SDKs (e.g. "update cpp/java sdk docs"), run the whole
> Steps 1–7 for ONE SDK (analyze → edit → branch → commit → push → PR), then
> clean the working tree back to the **upstream base resolved in Step 0**
> (`git checkout <upstream-master>`, which carries any changes; the prior SDK's
> edits are already committed on its branch), then start the NEXT SDK. Never edit
> two SDKs' docs in the working tree at once — that risks mixing edits across
> branches. This applies from the very first analysis step, not just at push time.

> **Before starting**: read `.skills/update-milvus-sdk-docs/references/sdk-map.md` and follow the section for the
> SDK you are working on (repo path, public API surface, page-mapping rules,
> extraction/validation commands, version-pin conventions, known pitfalls). This
> file holds the universal workflow; all per-SDK details live in `sdk-map.md`.

### Step 0 — Pre-flight: refresh the local web-content checkout

Before touching any docs, bring the local web-content working copy up to date —
but **only when it is safe to do so**. **The doc base is ALWAYS the upstream
repo `milvus-io/web-content`'s `master`, never a fork's `origin/master`.**
In a fork layout (e.g. `origin` → `yhmo/web-content`, `source`/`upstream` →
`milvus-io/web-content`) `origin/master` may be stale or the fork's own master,
so it must not be used as the base.

```bash
# any uncommitted/staged changes, or a merge in progress?
git status --porcelain | wc -l        # expect 0
git rev-parse -q --verify MERGE_HEAD >/dev/null 2>&1 && echo "mid-merge" || true

# which remote is the upstream milvus-io/web-content repo?
git remote -v
```

- **Resolve the upstream master**: find the remote whose fetch URL is
  `git@github.com:milvus-io/web-content.git` (or its https form). It may be
  named `origin` (when the checkout IS the upstream repo), `source`, or
  `upstream` (fork layouts). Fetch it and use **that remote's `master`** as the
  base for all doc work:

  ```bash
  # e.g. the remote is `source` in a fork layout; use `origin` when it is upstream
  git fetch source          # or: git fetch origin
  git rev-parse source/master
  ```

  Define `BASE=source/master` (or `origin/master` when the checkout is the
  upstream repo itself) and use `$BASE` everywhere below instead of a
  hard-coded `origin/master`.

- **If the fork's `origin/master` differs from the upstream `master`**: rebase
  the current branch onto the upstream master **before** starting any doc edits,
  so the edits are based on the true latest content:

  ```bash
  # after confirming the working tree is clean:
  git checkout <current-branch>
  git rebase source/master   # or the resolved upstream master
  ```

  Only rebase when the working tree is clean; if the current branch has
  diverged on `API_Reference/` files and a rebase would conflict, **stop and ask
  the user** (edits would be based on stale content and the later
  `git checkout -b ... <upstream-master>` would fail).

- If the working tree is **clean** (and not mid-merge), and the base is the
  resolved upstream master: **Verify the target doc tree matches the base**
  before editing:
  `git diff --stat <upstream-master> -- API_Reference/<sdk>/<version-line>/`
  should be empty (or contain only your own prior uncommitted edits).
- If the working tree has **local changes**: **STOP and do not update.** Tell the
  user the update cannot run because the working tree has uncommitted changes —
  ask them to commit or stash them first, so the doc edits are not mixed with
  (and do not pollute) their work. Do not pull and do not proceed.
- If the upstream master cannot be fetched (no network / no remote): note it and
  fall back to the current checkout.

### Step 0b — Fetch the SDK repo into sdk-tmp/ (once per run)

Clone the SDK repo from GitHub into the gitignored `sdk-tmp/sdks/` directory (relative to the repo root — **not** the system `/tmp`) as a
partial, no-checkout clone (commits + trees only; blobs download on demand).
Reuse it if it already exists.

```bash
SDK_URL_BASE=https://github.com/milvus-io
SDK_TMP_DIR=sdk-tmp/sdks

# $1 = SDK repo name, e.g. milvus-sdk-cpp
prepare_sdk() {
  local dir="$SDK_TMP_DIR/$1"
  if [ ! -d "$dir/.git" ]; then
    git clone --filter=blob:none --no-checkout "$SDK_URL_BASE/$1.git" "$dir"
  fi
  # Always refresh tags/commits even when the clone already exists, so
  # "latest" resolution sees releases cut since the last run.
  git -C "$dir" fetch --tags --force origin
}

prepare_sdk <sdk-repo>
```

All later `git -C ...` commands for that SDK run inside `sdk-tmp/sdks/<sdk-repo>`.
Remove the clone when the work is done:

```bash
rm -rf sdk-tmp/sdks/<sdk-repo>
```

### Step 1 — Determine the versions

1. Identify SDK + version line (e.g. `milvus-sdk-cpp`, `v3.0.x`).
2. Read `API_Reference/<sdk>/<version-line>/About.md` — the compatibility table
   shows the currently documented SDK version (e.g. `v3.0.1`).
3. List tags to find the new release:

```bash
git -C sdk-tmp/sdks/<sdk-repo> tag --sort=-v:refname | head
```

4. **Validate the target version.** Within one version-line directory the docs
   always describe the **latest patch**, so the target must be **newer** than the
   currently documented version. If the user asks for a version that is older
   than or equal to the documented one (e.g. docs at `v3.0.5`, user says
   `v3.0.0`), STOP and clarify — do not run a backwards diff or downgrade
   `About.md`. Explain that:
   - the version-line dir tracks the latest patch, so an older patch is not a
     valid target for this directory;
   - if they actually mean a different release line (e.g. `v2.6.x`), that is a
     **different directory** (`API_Reference/<sdk>/v2.6.x/`), and confirm before
     touching it;
   - if they want a brand-new line, confirm the directory name (e.g. `v3.1.x`)
     and that a matching SDK tag exists.

5. **Resolving "latest"** — when the user says "latest" (no explicit version),
   derive the target from the SDK repo itself:

   ```bash
   # newest release tag for the CURRENT version line (tags are ground truth;
   # cross-check GitHub Releases if a release exists but a tag is missing).
   # For Go, filter to the client/* namespace — the milvus repo also carries
   # server tags (v3.0.1, v2.6.24, ...) that must not win the "latest" race:
   git -C sdk-tmp/sdks/<sdk-repo> tag --sort=-v:refname \
     | grep '^client/' | head -1          # Go only; otherwise drop the grep
   ```

   Then compare with the documented version from About.md:
   - **Prefer stable tags.** Filter out pre-releases (`-beta`, `-rc`, `-alpha`,
     `-preview`) when resolving "latest"; if the newest tag for a line is a
     pre-release, ask the user whether to document it (e.g. Go's 3.0 line only
     has `client/v3.0.0-beta`).
   - target newer than documented → proceed with the diff;
   - target equals documented → **skip this SDK** and report "already up to date";
   - target belongs to a different/newer line → confirm the directory name before
     creating it.
   - For **"update all SDKs to latest"** (or a single SDK "update X to latest"):
      iterate every SDK section in
      `.skills/update-milvus-sdk-docs/references/sdk-map.md`, run the above per SDK,
      and decide **per SDK** whether it actually changes:
      - **already current** (documented version equals the latest stable tag) →
        **no branch**, report "already up to date";
      - **reconciliation requested and no omissions/errors found** → **no branch**,
        report "no changes needed";
      - otherwise (a newer version exists, or fixes were found) → this SDK gets
        **its own branch** `sdk/<name>-<version>-doc` with the changes.
      There is **no single all-SDKs branch**. Each changed SDK is committed on
      its own branch; only those branches are pushed (and, if requested, get
      their own PR). For `milvus-sdk-node` (no version pin in About.md) and
      `milvus-sdk-csharp` (preview tags), ask the user before assuming what
      "latest" means. Honor **exclusions**: if the user says "all SDKs except
      <sdk>" (e.g. "更新所有sdk到latest，除了go sdk之外"), drop that SDK from the
      iteration and report it as excluded.
   - **Validate `About.md` version links** resolve to a real tag; a link to a
     nonexistent tag (e.g. `client/v3.0.0` that was never cut) is a
     reconciliation finding to fix.

### Step 2 — Diff and extract API changes (deterministic)

Diff the two tags restricted to the SDK's **public API surface** (paths per
`.skills/update-milvus-sdk-docs/references/sdk-map.md`):

```bash
git -C sdk-tmp/sdks/<sdk-repo> diff --stat <old-tag>..<new-tag> -- <public-api-path>
git -C sdk-tmp/sdks/<sdk-repo> diff <old-tag>..<new-tag> -- <public-api-path>
```

Categorize each changed symbol:

- **Deprecated API generation scope**: before adding deprecated descriptions,
  resolve which API generation the source symbol and target page belong to. Scan
  only the client/request/response surface documented by that page. For example,
  a current `MilvusClientV2` reference must not describe deprecated methods from
  the legacy C++ `MilvusClient`; a Java `v2/` page must not describe deprecated
  legacy Java V1 methods. If the doc tree has explicit `v1/` and `v2/` subtrees,
  audit each subtree against its own generation. If the tree documents only V2,
  skip V1-only deprecated symbols instead of adding them as aliases or notes.
- **Builder/getter surface**: new/changed request parameters and methods. The
  naming pattern differs **per SDK** — C++ uses `WithXxx`/`SetXxx`/`AddXxx`,
  java uses Lombok `@Builder` (an added `private` field = a new builder method),
  Python uses new `def` params, Go uses new `XxxOption` members. Always use the
  per-SDK extraction commands in `.skills/update-milvus-sdk-docs/references/sdk-map.md` — do NOT assume every SDK
  exposes `WithXxx` methods.
- **Enum values**: added/removed enum entries (e.g. `IndexType`, `DataType`).
- **Doc-comment changes**: only prose was rewritten — decide whether the page
  description should be refreshed.
- **Client-code breaking changes**: removed or renamed public symbols, changed
  input/builder parameter types or requiredness, removed/renamed result accessors
  or result shapes, and sync-to-async changes. Record these for the `About.md`
  **Breaking Changes** section (see Step 3) only when existing calls require
  code changes or now fail. Do not list additions, internal changes,
  performance improvements, deprecations that remain callable, or behavior
  changes that leave previously valid calls valid.
- **Internal-only additions**: new symbols not exposed through public request/response
  or client methods (e.g. C++ `BloomFilter.h` is an internal cache type) — **skip**,
  do not create a page unless it surfaces in a public API.
- **Blacklisted symbols**: symbols on a per-SDK blacklist (see
  `.skills/update-milvus-sdk-docs/references/sdk-map.md`) are never documented — e.g. Go
  `Client.GetService()`. **Skip** them: never create or update a page for them.
- **Response/result changes**: modified output members.

### Step 2b — Cross-check the merged PRs between the tags

A `git diff` misses whole features that land as new request classes, new client
methods, or new result fields — especially for java (Lombok `@Builder`, and
large release windows where features land across minor versions). Always
cross-check the PRs merged between the two tags:

```bash
# tag dates, to bound the PR window
OLD_DATE=$(git -C sdk-tmp/sdks/<sdk-repo> log -1 --format='%ad' --date=short <old-tag>)
NEW_DATE=$(git -C sdk-tmp/sdks/<sdk-repo> log -1 --format='%ad' --date=short <new-tag>)

# merged PRs in that window (search with a merge-date range, then paginate)
# so active repos don't drop changes past the first 100 results.
gh pr list --repo milvus-io/<sdk-repo> --state merged \
  --search "merged:${OLD_DATE}..${NEW_DATE}" --limit 100 \
  --json number,title,mergedAt
# if 100 results returned, paginate with --page 2, 3, ... until fewer than 100
```

For every API-relevant PR (titles like "feat:", "support", "add ...", "align ...
parity"), inspect its diff (`gh pr diff <n> --repo milvus-io/<sdk-repo>`) and
verify the docs cover its new public surface: new enum values, new request
fields, new client methods (e.g. async variants, `searchAsync`), and new result
fields. Ignore PRs that only touch tests, Javadoc, telemetry, or internal
machinery.

### Step 3 — Map changes to pages

Follow the page-mapping rules for the SDK in `.skills/update-milvus-sdk-docs/references/sdk-map.md`. The general
shape: operation pages ↔ request/operation classes; type pages ↔ public types;
`About.md` ↔ version stamp + compatibility table + install commands + severe
client-code breaking changes.

Produce a change list: `page → what changed`.

**New public API → create a new page by default.** `API_Reference/` is organized
as one page per API, so a newly added public operation/method/class/type gets its
own new page automatically (no need to ask the user). Exceptions:
- **new enum values** → add to the existing enum page (do NOT create a page per
  enum value);
- **new request parameters/fields and nested request/response subtypes** →
  document them on the existing operation/owner page; never create a nested
  subtype page;
- **operation response/result wrappers** → document the wrapper and its members
  under the operation page's `**RETURN TYPE:**` / `**RETURNS:**`; do NOT create
  a standalone page merely because the operation returns it. This includes
  `XxxResponse`, `XxxResult`, and async task-handle types such as `XxxTask`.
  A wrapper member may reference an important reusable **top-level**
  domain/model type (for example `FieldData`); that referenced type may get its
  own dedicated page and must be linked. A nested request/response subtype is
  expanded on the owner/operation page instead.
  This applies even when the same wrapper is returned by several operations —
  sharing alone does not make a response wrapper eligible. Only **global,
  cross-cutting response/status types** surfaced across the API surface (for
  example the C++ `Status`) earn a standalone page, placed in `Client/` or
  their owning category.
- **third-party / shared-library types** → skip (no page). Only types **defined
  in the SDK's own source code** are eligible for standalone pages. Protobuf/grpc
  generated types, pandas/numpy containers, `nlohmann::json`, JDK/.NET stdlib
  classes, ORM framework types, etc. appear only as plain type annotations and
  are never documented as pages. The same applies to **pure type aliases over
  stdlib/generic containers** (e.g. `type Properties = Record<string, string |
  number | boolean>`) — an alias that adds no SDK-specific structure has no
  standalone-page value and stays inline as a plain annotation;
- **module-level constants and named string/int values** → skip (no page).
  A constant such as `IDEMPOTENCY_KEY_HEADER = "Idempotency-Key"` (pymilvus),
  a documented HTTP header name, a default timeout value, etc. is a plain value,
  not a type, and gets no standalone page even when exported in the package's
  `__all__`. Document it inline in the parameter/prose that uses it (e.g. the
  `headers` parameter description of the operation that accepts it);
- **single-page non-allowlisted types** → expand inline. A type referenced by
  only ONE operation page, and any nested request/response subtype that is not
  explicitly allowlisted, does not get a standalone page — document its members
  on the owner page inside `**RETURNS:**` / `**PARAMETERS:**` sections instead.
  Standalone type pages are reserved for top-level types **defined in SDK
  source** that are either **global/cross-cutting response or status types**
  (see the wrapper rule above) or **domain data types shared across multiple
  pages** — and never for API-specific response wrappers. The explicit Java V2
  allowlist (`CollectionSchema`, `FieldSchema`, `StructFieldSchema`,
  `Function`, `MetricType`, and `IndexType`) overrides source nesting. This
  rule is enforced strictly (see Steps 9 and 10 in Reconciliation mode): a
  multi-referencer eligible type is materialized as a standalone page with its
  inline expansions replaced by links (Step 9), and a non-allowlisted nested or
  single-referencer standalone page is folded and deleted (Step 10) —
  regardless of how or why it was created;
- **deduplicate inline expansions** → when a standalone page is created for a
  type that operation pages previously expanded inline (see Step 9), replace
  those inline member expansions with a link to the new page and delete the
  expanded content. Keeping both duplicates the same information and lets the
  two copies drift apart. This applies to the type's own member documentation
  only — **operation-specific value lists** (valid property keys, enum values
  valid for a given call, per-operation defaults) stay in the operation page
  even when a standalone type page exists;
- **internal-only symbols** → skip (no page);
- **Zilliz Cloud-only capabilities** (e.g. `session()` / `MilvusClientSession`
  / `MilvusClientV2Session` and their `close()` handle) → skip (no page) and
  retire any that exist. This tree documents self-hosted Milvus only; Zilliz
  Cloud-only pages are owned by the Zilliz Cloud docs team. Remove the pages,
  their client method-list entries, and all cross-references (see Ground rules).
- **blacklisted symbols** (per-SDK blacklist in `references/sdk-map.md`, e.g. Go
  `Client.GetService()`) → skip (no page);
- only ask the user when a new symbol does not fit the one-page-per-API shape.

When an operation/request page references an eligible type that has a
dedicated page (including the Java V2 allowlisted nested types), the change
list must include adding the relative link to that type page. Non-allowlisted
nested types link to their same-generation owner page.

When reconciliation creates a new dedicated type/enum page, immediately run a
whole-tree reference sweep for that type and add links to every markdown
description, parameter type, return type, or response member that names it.
Do not decorate names inside code fences or Request Syntax blocks; if a code-only
example introduces the type, link the nearest markdown description that explains
the parameter or response member.

**Client-code breaking changes → `About.md` Breaking Changes.** Map a change to
the `## Breaking Changes` section only when upgrading requires callers to modify
existing client code or handle a new failure for code that previously worked.
The SDK repository's `CHANGELOG.md` is the **authoritative source** for what
counts as a breaking change in a given release: document the releases whose
CHANGELOG entries list breaking changes, and add no Breaking Changes entry for
a release whose CHANGELOG lists none. Do not ask the user to adjudicate.
Examples include input/builder parameter types changing, a parameter becoming
required or newly rejected, a public method/class/type being renamed or deleted,
sync methods becoming async, and consumed result accessors or shapes being
removed or renamed. Create the section immediately after `## Compatibility` if
it is absent. Group entries by the release that introduced the break. Keep the
section action-oriented: name the breaking change, the version that introduced
it, the affected public API or input contract, and the required caller update.
Routine additions, internal changes, performance improvements, still-callable
deprecations, relaxed validation, and behavior changes that leave existing calls
valid do not belong in this section.

**Follow the SDK's directory convention for new type pages.** The convention
differs per SDK — always match the SDK's existing tree (see the per-SDK
page-mapping rules in `references/sdk-map.md`):
- **Shared exception / status / return-code types** (a type thrown or returned
  by many operations, e.g. java `MilvusClientException`, cpp `Status`,
  pymilvus `MilvusException`): give it a **dedicated type page** placed in the
  SDK's `Client/` category when one exists (java `v2/Client/`, cpp `Client/`);
  for SDKs without a `Client/` category (e.g. pymilvus, whose tree is
  `MilvusClient`/`ORM`/...), use a dedicated top-level category such as
  `Exceptions/`. Every reference to the type across the tree — `**EXCEPTIONS:**`
  bullets, error-handling sections, and parameter/prose mentions — must
  cross-link to this page (skip inline code spans and code fences).
- **java**: related-type clusters go in a **subdirectory named after the primary
  type**, main type at `<Type>/<Type>.md` (e.g.
  `Vector/FunctionScore/FunctionScore.md`, `Vector/Highlighter/Highlighter.md`,
  `Collections/Function/`); single standalone types are flat
  (`Vector/DataType.md`). So a `FunctionChain` cluster (+
  `FunctionChainArg`/`Expr`/`Op`/`Stage`/`ParamValue`) goes under
  `Vector/FunctionChain/FunctionChain.md` + sibling pages — NOT flattened.
- **cpp**: related-type clusters use the same subdirectory layout as java — the
  primary type goes at `<Type>/<Type>.md` and each related type gets **its own
  page** as a sibling (e.g. `Collections/Function/Function.md` +
  `RRFRerank.md`/`WeightedRerank.md`/`BoostRerank.md`/`DecayRerank.md`/
  `ModelRerank.md`; `Vector/FunctionChain/FunctionChain.md` +
  `FunctionChainStage.md`/`FunctionChainColumnRef.md`/...). Do NOT merge a
  related type into the primary page as a `##` section, and do NOT reduce
  related types to a one-line list.

### Step 4 — Update pages (generative, AI-edited)

For each affected page:

1. Read the current page in full — its prose is the baseline style to preserve.
2. Read the precise diff hunks for the symbols it documents.
3. Apply the **Doc style guide** below; keep unrelated prose untouched.
4. For **new pages** (a new operation/type that has no existing page): before
   writing, read 1–2 sibling pages in the same category (or the same operation
   shape in another category) as **style exemplars**, and mimic their voice,
   sentence patterns, heading flow, terminology, **and level of detail**. Existing
   pages are the ground truth for style — the style guide below only generalizes
   them.
5. **Match the existing verbosity.** Write at the same granularity as the page
   you are editing: a new `**REQUEST METHODS:**` entry should be about one
   sentence long, like its siblings; do not expand every code comment into a
   paragraph, and do not pad entries with extra explanation the existing page
   omits. If a code comment is far more verbose than the page's style, condense
   it to the page's conventions while keeping the factual constraints (e.g.
   "IDs and filter cannot be set at the same time"). After editing, the page
   should read as if the new content had always been there — a reader should not
   notice a density difference.
 6. Add "Since vX.Y.Z or later" notes for newly introduced features (follow the
    existing convention; skip if the SDK pages don't use such notes).
 7. For a new builder method, also update the `## Request Syntax` chain block to
    match reality.
 8. For each severe incompatibility, update the `## Breaking Changes` section as
    specified in Step 3. Keep API pages and this summary consistent: if a public
    symbol is renamed or removed, the dedicated page and all cross-links must move
    or be updated, and the required caller update must be stated in `About.md`.
 9. Place deprecated descriptions at the scope of the deprecated symbol. Put a
    page-top warning only when the operation or primary API documented by the
    page is itself deprecated. A deprecated request method belongs in the request
    method list; a deprecated response/result method or member belongs in that
    response/result object's `**METHODS:**` (or language-equivalent accessor
    list). Do not promote response/result deprecations to the top of an
    operation page.
 10. **DQL examples** that insert data and then immediately query/search/get: pass
    `consistency_level="Strong"` to the DQL call so the freshly inserted data is
    visible and the example returns results, with a comment noting Strong is used
    to guarantee output and that production can use Bounded etc. Do NOT use
    `flush()` for this (see "Example code: DQL insert-then-query must use Strong
    consistency" under the Doc style guide).
 11. **Preserve `doc:block` markers** (see
    [Reserved markers](#reserved-markers-docblock)): if the page carries
    `<!-- doc:block:start id="…" -->` pairs, a rewrite must re-add them at the
    equivalent regions with the same ids — the SDK sources do not contain
    them, so a wholesale overwrite silently drops them otherwise.

### Step 4b — Compile-verify the code snippets (mandatory)

After updating pages, run the bundled compile-level verifier so every *complete,
compilable* code block is actually compiled with the SDK's language toolchain.
This catches real syntax and API errors that the static pass (Step 5) cannot see
(e.g. a stray backslash before a Go raw string backtick, a missing comma in a
Python keyword argument list, a missing `entity` import).

```bash
python3 .skills/update-milvus-sdk-docs/scripts/verify-snippets.py API_Reference/<sdk>/<version-line>/ [--language <lang>] [--verbose]
# verify every SDK at once:
python3 .skills/update-milvus-sdk-docs/scripts/verify-snippets.py --all --verbose
```

Behavior and conventions:

- **Which blocks are compiled**: only *complete* blocks — ones that carry a full
  import/setup and a runnable body. Partial fragments (bare method signatures,
  isolated type definitions, `Request Syntax` option chains, one-liner
  expressions, indented function-body excerpts) are **skipped**, not failed; they
  cannot compile standalone and are already covered by the static signature pass.
  Per-language completeness heuristics live in `verify-snippets.py`
  (`is_complete_block`); review them if a language's doc style changes.
- **Focused fragments vs real errors**: a complete block that fails *only*
  because it references variables the page assumes are defined (`client`,
  `milvusAddr`, `limit`, `schema`, `jobID`, ...) is treated as a **context-dependent
  fragment** and skipped — it is not an API error. A failure that names a
  nonexistent symbol, a type mismatch, or a syntax error is a **real finding** and
  must be fixed.
- **Per-language toolchain / dependency resolution**:
  - `python` → `python3 -m py_compile` (no deps needed).
  - `go` → builds against a **local** `sdk-tmp/sdks/milvus` checkout extracted at
    `client/v3.0.0` via `git archive` (with `replace`), using
    `GOPROXY=https://goproxy.cn,direct` for transitive deps and
    `GOTOOLCHAIN=go1.25.8`. The setup dir `sdk-tmp/snippet-verify/go/` is reused
    so subsequent runs are fast.
  - `node` → `node --check`.
  - `java` → `javac -proc:none` (SDK jars on classpath if available).
  - `cpp` → `g++ -fsyntax-only` with the SDK include path
    (`sdk-tmp/sdks/milvus-sdk-cpp/src/include`).
  - `rust` → `cargo check`.
  - `bash` (REST) → `bash -n`.
- **Exit code** is non-zero when any compilable snippet failed. Report a per-file
  pass/fail/skip summary and fix every real finding before proceeding.
- **Prerequisites**: Step 0b (SDK clone in `sdk-tmp/sdks/`) and the language
  toolchain must be present; if a toolchain is missing, the verifier reports the
  SDK as skipped rather than failing.

### Step 5 — Validate (deterministic)

Run these before calling the work done:

```bash
# leftover old version literals (About.md now shows the new version)
grep -rn "3\.0\.1" API_Reference/<sdk>/<version-line>/   # adjust for the actual old version

# broken relative links / empty files / misplaced anchors
# (check every edited page's relative links resolve to an existing .md)

# signature consistency: every WithXxx/SetXxx that exists in the new tag and is
# documented on the page appears exactly once; page mentions nothing that does
# not exist in the new tag

# structural format compliance (every operation page, esp. after a full-tree
# RETURNS reformat):
#  - operation page filename and first-level title match the public API name
#    in the SDK's native convention (e.g. Rust add_collection_field ->
#    add_collection_field.md + "# add_collection_field()")
#  - has exactly one operation-level `## Example`; an inline-expanded type must
#    not carry its own nested `## Example`
#  - has **RETURN TYPE:** + **RETURNS:** + accessor code block + **METHODS:**
#  - no '*Result<' as the first RETURNS line
#  - no empty member bullets (bullet whose next non-blank line is another bullet)
#  - bare mentions of dedicated-page types are linked (grep \bDataType\b etc.
#    outside code fences, inline spans, existing links, and (*...*) headers)

# reserved doc:block markers: no changed page loses a marker pair vs the
# upstream base resolved in Step 0; every pair is balanced, standalone,
# and fence-safe
python3 .skills/update-milvus-sdk-docs/scripts/check-doc-block-markers.py API_Reference/<sdk>/<version-line>/ --diff <upstream-master>
```

Report results explicitly. Fix anything flagged before proceeding.

### Step 6 — Publish

- SDK reference Markdown is consumed directly by milvus.io — no
  generate-en / localization step. A PR merged to `master` triggers
  `.github/workflows/master.yml`, which fires a `prod-deploy` dispatch to
  `milvus-io/milvus.io`.
- Push to the `preview` branch to deploy to the preview site instead.
- **Clobbering risk**: `.github/workflows/publish-ref-docs.yml` is
  **schedule-disabled** (no more weekly Feishu runs; only manual
  `workflow_dispatch` remains), so it no longer overwrites manual edits. If the
  user ever re-enables it, warn that its PR would regenerate `API_Reference/`
  from Feishu and overwrite manual edits.

### Step 7 — Push to remote / open PR (optional, only when the user asks)

Perform this step **only** when the user's instruction explicitly says to push
to the remote or open a PR (e.g. "提交到远程仓库", "提交 PR"). Otherwise stop at
the local edits and present them for review.

1. **Check `gh` is authenticated**:

   ```bash
   gh auth status
   ```

   If `gh` is not logged in, do NOT push. Tell the user pushing requires
   `gh auth login`, and provide the local branch + commit commands instead.

2. **Create a branch only for SDKs that actually changed.** Base it on the
   **upstream master resolved in Step 0** (the `milvus-io/web-content`
   remote's `master` — `source/master`/`upstream/master` in a fork layout, or
   `origin/master` when the checkout IS the upstream repo), NOT on the current
   branch and NOT on a fork's `origin/master`, so the doc branch never carries
   skill/AGENTS files or other unrelated commits:
   `sdk/<sdk-name>-<version>-doc` where
   `<sdk-name>` is the SDK's **project name** — i.e. its directory name under
   `API_Reference/` (`milvus-sdk-cpp`, `milvus-sdk-java`, `milvus-sdk-go`,
   `milvus-sdk-node`, `milvus-sdk-csharp`, `pymilvus`, ...) — and `<version>` is
   the plain version without the `v` prefix (e.g. `3.0.2`):

   ```bash
   git fetch source            # or the upstream remote from Step 0
   git checkout -b sdk/milvus-sdk-cpp-3.0.2-doc source/master
   ```

   The uncommitted doc edits carry over from the current working tree (the
   `API_Reference/` files are identical between your branch and the upstream
   master); the skill/AGENTS files that live only on your current branch are
   left behind, which is what we want. Verify with `git log --oneline -1` that
   the new branch is rooted at the latest upstream master.

   For an **"update all SDKs to latest"** (or "update X to latest") run, each SDK
   that has real changes gets **its own branch**; SDKs already current, or with
   no omissions/errors to fix (when reconciliation was requested), get **no
   branch** and are simply reported. There is no `sdk/milvus-sdk-all-doc` branch.
   Only branches actually created are pushed; if the user asked for PRs, open one
   PR per created branch.

   **SDKs were already processed one at a time** (see the Workflow header) — by
   the time you are here, the working tree holds only the current SDK's edits.
   Commit them with `git add` **scoped to this SDK's directory**:

   ```bash
   git add API_Reference/<sdk-A>/        # ONLY this SDK's directory
   git commit -sm "..."
   git push -u origin sdk/<sdk-A>-<ver>-doc
   # open PR if requested
   ```

   Then move on to SDK-B **without destroying uncommitted work**: `git checkout
   <upstream-master>` (which carries over uncommitted changes that don't
   conflict). NEVER use `git reset --hard` between SDKs — it would erase SDK-B's
   edits if they are not yet committed.

   Because each branch is created with `git checkout -b ... <upstream-master>`,
   which carries over *all* uncommitted working-tree changes, `git add` must
   always be scoped to the SDK's own directory — otherwise edits would leak
   into the wrong branch and PR.

   The `sdk/` prefix is a ref namespace on `origin` (like the `auto/` weekly
   branch namespace) — do NOT create a bare branch named `sdk`, and do NOT use
   short names like `cpp` (use the full project name).

   **If the branch already exists, never overwrite it silently.** `git checkout
   -b <name>` fails when the local branch exists, and a plain push refuses to
   overwrite diverged remote history — treat that as a signal to stop and check:
   - branch exists **locally**: check whether its commits are already merged into
     `master` (`git log master..<branch> --oneline`). If empty → the work was
     merged; delete the stale local branch (after confirming) and re-create
     fresh. If it has unmerged commits → check whether an **open PR** exists for
     this branch (`gh pr list --repo milvus-io/web-content --head <branch>`):
     - open PR covering the same target version → **reuse the branch**: checkout
       it, apply any missing fixes (e.g. reconciliation additions) on top, commit
       (amend keeps one commit), push to the same branch so the open PR updates.
       Do NOT overwrite or create a new branch.
     - no open PR, or the user prefers → **ask the user** whether to reuse,
       overwrite (force), or pick a new branch name.
   - branch exists **only on remote**: if its commits are fully merged into
     `master`, deleting the remote branch and pushing a fresh one is safe but
     destructive — **ask the user first** (e.g. `gh pr status`/`git ls-remote
     origin <branch>` to confirm merge state), then delete + re-push. If the
     remote branch is unmerged or diverged, do NOT force-push without explicit
     user approval.

3. **Stage and commit only the doc changes** for this SDK (never `git add .`) as
   a **single commit** with a title and a description body, **signed off**:

   ```bash
   git add API_Reference/<sdk-version-dir>/
   git commit -sm "Update milvus-sdk-cpp docs to v3.0.2" \
     -m "- Bump About.md version pin to v3.0.2
- Add WithIDs/SetIDs to Vector/Query.md
- ..."
   ```

   Title format: `Update <sdk-project-name> docs to v<version>`. The body lists
   the concrete per-page changes made in this update (derive it from the actual
   edits; the bullets above are a template, not a fixed list).

   For an **"update all SDKs to latest"** run, each changed SDK is committed on
   its **own branch** with its own per-SDK title (e.g. `Update milvus-sdk-cpp
   docs to v3.0.2`); SDKs with no changes get no branch and no commit.

   Always pass `-s` (`--signoff`) so the commit carries a `Signed-off-by:`
   trailer and passes GitHub's DCO check. The committer email must be verified
   on GitHub — if `git config user.email` is not the account's verified email,
   tell the user before committing.

4. **Push**:
   - If the user has **push access to `origin`** (e.g. the repo admin/contributor
     case): `git push -u origin sdk/milvus-sdk-cpp-3.0.2-doc`.
   - **External contributors (fork-and-pull)**: they cannot push `sdk/...` to
     `milvus-io/web-content`. Detect this (e.g. `git push --dry-run` failing, or
     `gh api repos/milvus-io/web-content -H "Accept:..."` returning 403), then
     push to their **fork** remote instead and open the PR with
     `--head <owner>:sdk/milvus-sdk-cpp-3.0.2-doc`. Ask the user which remote is
     their fork if ambiguous.

5. **Open a PR** (only if the user asked for a PR):

   ```bash
   gh pr create --base master --head sdk/milvus-sdk-cpp-3.0.2-doc \
     --title "Update milvus-sdk-cpp docs to v3.0.2" \
     --body "Documentation update for milvus-sdk-cpp v3.0.2."
   ```

   For a fork-based PR, use `--head <fork-owner>:sdk/milvus-sdk-cpp-3.0.2-doc`.
   Return the PR URL.

### Step 8 — Clean up task artifacts (run at the end of every task)

Before finishing, remove the temporary files **this run created**, while
**keeping reusable caches** so future runs stay fast. This is mandatory for
every run, whether or not the user asked for a push/PR.

- **Remove per-run clones and scaffolding** — anything this run created that
  another run cannot reuse:
  - the SDK clones from Step 0b: `rm -rf sdk-tmp/sdks/<sdk-repo>`;
  - per-run verification projects created by your own harness / runner
    (e.g. a `sdk-tmp/<sdk>-verify/` Maven project, `sdk-tmp/venv-pymilvus-<ver>/`,
    extracted example `.src` files, results `.tsv`/logs) — delete them unless
    you deliberately left a named reusable harness;
  - intermediate scratch files you wrote during the run (draft payloads,
    temp scripts, extracted-snippet dumps) — if they live under `sdk-tmp/`
    and are not meant to be reused, remove them.
- **Keep reusable caches** so the next run is not slower:
  - `sdk-tmp/sdks/` itself (the parent dir and any OTHER SDK clones not touched
    this run) — only remove the per-SDK clones this run fetched/used;
  - `sdk-tmp/snippet-verify/` — the Step 4b verifier's setup dir is explicitly
    reused (`...is reused so subsequent runs are fast`), leave it;
  - toolchain/cache dirs created outside the repo (e.g. `~/.m2`, `~/.cache`)
    are outside the repo and are left untouched.
- **Verify before stopping**: `git status --short` must show **only** the
  intended doc changes (plus skill/AGENTS files if on a skill branch) and no
  stray files; `git check-ignore sdk-tmp/` confirms leftovers are ignored, but
  clean them anyway since they consume disk.
- **Never delete other users' or unrelated run artifacts** that you did not
  create in this task. When in doubt about whether a `sdk-tmp/` entry is
  yours to remove, leave it and mention it in the run summary instead.

## Reconciliation mode (audit and backfill existing pages)

This is the **core execution of the unified workflow** — every run, whether the
user said "对账"/"reconcile", "更新"/"update", or "检查格式"/"check format",
executes the steps below in the fixed order defined in
[Unified workflow](#unified-workflow): deterministic Steps 1–14 + Pass 1
response-surface audit first, then the Step 15/16 format sweep, then Pass 2
prose audit, then the final zero-violation validation. Use it when the user
wants the existing pages verified against a tag — e.g. before bumping a version
line, or because docs were hand-written and may be missing or wrong.

### Pass 1 — Deterministic gap report (cheap, zero hallucination)

For every operation page, extract the documented builder/getter surface and
compare it against the actual class at the target tag. Use the side-A/side-B
extraction commands for the SDK in `.skills/update-milvus-sdk-docs/references/sdk-map.md`. **Include inherited
members from base classes** (e.g. for C++: `RequestBase.h`,
`CollectionRequestBase.h`, `DMLRequestBase.h`, `DQLRequestBase.h`,
`SearchRequestBase.h`, `IndexRequestBase.h`, ...), not just the header that
shares the page's name.

Report three categories. **Before reporting anything, filter out blacklisted
symbols** — per-SDK blacklisted functions (see
`.skills/update-milvus-sdk-docs/references/sdk-map.md`, e.g. Go `Client.GetService()`)
are intentionally undocumented. Never backfill them as "missing". If an existing
page documents a blacklisted symbol, flag it for removal in the review summary
and confirm with the user before deleting it.

- **Missing on page but present in code** → add, following the style guide.
- **Present on page but absent in code** → remove, or keep with a deprecation note
  (confirm with the user).
- **Signature mismatches** → parameter names/types/defaults differ between page and
  header; fix to match the code.

Also check, **one category at a time** (fix and verify each before moving to
the next). The reconciliation checklist is the full **Steps 1–16** below —
Step 15 (section heading forms) and Step 16 (multi-type page hierarchy /
member ownership) are **part of every reconciliation run**, not only of format
checks, so member-ownership and heading-form violations are caught and fixed
during 对账 as well:

**Step 1 — Enum values on type pages**: verify every enum type page lists all
variants from the SDK source (name and value). Add missing values, remove
values absent from the source.

**Step 2 — Request parameter coverage**: verify each operation page's
documented request parameters match the request class properties at the target
tag. Add missing properties, remove properties absent from the source.

**Step 3 — Response member coverage**: verify each operation page's documented
response members match the response class properties at the target tag. Add
missing members, remove members absent from the source.

**Step 4 — Method signature accuracy**: verify each documented method
signature matches the source. Fix name/type/default mismatches.

**Step 5 — Standalone type page eligibility**: apply the explicit
dedicated-type allowlist first. Every type in the "Dedicated type pages" list,
including `BoostRanker` and the Java V2 nested
`CreateCollectionReq.CollectionSchema`, `.FieldSchema`,
`.StructFieldSchema`, `.Function`, `IndexParam.MetricType`, and
`IndexParam.IndexType`, remains standalone despite source nesting and reference
count. Next, non-allowlisted nested request/response subtypes default to inline
owner-page documentation, even when multiple pages mention them. For remaining
top-level types, types defined in SDK source and shared across ≥2 pages should
have standalone pages; single-page types should be expanded inline in their
referencing operation page (no standalone page). Third-party types and pure
stdlib aliases should never get pages. Module-level constants and named
string/int values (e.g. `IDEMPOTENCY_KEY_HEADER`) are plain values, not types,
and never get standalone pages either — document them inline in the
parameter/prose that uses them. Non-allowlisted nested or
single-referencer standalone pages are folded unconditionally (Step 10).
Execution: allowlisted and eligible shared types are materialized and inline
expansions replaced by Step 9; non-allowlisted nested and single-referencer
standalone pages are folded by Step 10. Run
`audit-java-protected-type-pages.py` to verify the explicit protected set,
including the `Highlighter`/`LexicalHighlighter`/`SemanticHighlighter` split.
Record the fully qualified owner and allowlist status for every nested
candidate.

**Step 5b — Public type inventory coverage (orphan-type scan)**: the
`(*T*)`-annotation scan (Step 9) only catches types that pages *reference*, so a
public type that the docs merely *mention* — or never mention at all — slips
through. Close that gap deterministically. Build the complete inventory of
public top-level types defined in the SDK source at the target tag (from the
SDK's public API surface listed in `references/sdk-map.md` — structs/classes/
enums/interfaces/records/dataclasses; exclude third-party/proto/wire types,
internal/private symbols, module-level constants, and pure aliases over
stdlib/generic containers). Cross-reference every inventory entry against the
whole doc tree: page titles, `#`/`##`/`###` type headings, `(*T*)` annotations,
code-fence declarations, and prose. Classify each entry:
- **documented** — a dedicated page, a `##`/`###` type section, an inline
  expansion that names the members, or the request/option class of an operation
  page;
- **mentioned but not documented** — appears only in prose or a bare annotation
  (e.g. an `impl From<X> for Y` note, a builder/getter return type, a base-type
  mention) with no member coverage → resolve by expanding it inline on the page
  that documents the surrounding/owner type, or give it a page when it has ≥2
  reference sites;
- **zero coverage** — the type name occurs nowhere in the tree → resolve by
  documenting it on the page that surfaces the API returning/consuming it.
Step 5 may not be marked complete while any inventory entry is not documented;
record the resolution (page vs inline, and where) for each entry in the run
summary. Typical zero-coverage catches: `LexicalHighlighter`/`SemanticHighlighter`
surfaced only through `From<...>` impls, base types named in prose, and
conversion/builder-only types.

**Step 6 — Enum format**: use the cross-SDK canonical enum format in the doc
style guide for every expanded enum: one-sentence scope description, native
declaration, `**Constants:**`, and one multi-line bullet per value. Language
changes only the declaration fence and value qualifiers; it does not change the
Markdown scaffold or heading.

**Step 7 — Cross-links**: every reference to an eligible type with a dedicated
page must use a relative markdown link within the same API generation. Run a
whole-tree bare-mention scan that skips code fences, inline code spans, existing
links, headers, signatures, declarations, and inline source-like type
expressions. A Markdown link must not alter the rendered source signature: keep
`- **Schema** (*const CollectionSchema&*)` verbatim and put
`See [CollectionSchema](CollectionSchema.md).` in the description beneath it.
The same rule applies to request fields, response members, getters/accessors,
constructor parameters, enum variants, and type-page declarations. Also run a
Markdown link-syntax audit so forms such as `[Type]](path.md)` fail the run,
then repair them to `[Type](path.md)`. Run a generation-isolation link scan: a
`v1/` page must not link to a `v2/` page, and a `v2/` page must not link to a
`v1/` page. Same-named generation-specific types must remain resolved and linked
only inside their own generation; when a non-allowlisted nested type has no
same-generation owner page, expand it on the same-generation owner page instead
of borrowing the other generation's page.

**Step 8 — Misplaced type pages**: a type page in the wrong category
directory should be moved to its owning category, updating every relative
link to and from the moved page.

**Step 8b — Operation page filename and title**: verify that each operation
page's filename and first-level title match the SDK's public method/API name
using the SDK's native naming convention. For Rust, `add_collection_field`
must be `add_collection_field.md` with the title `# add_collection_field()`;
for C++/Go, `CreateCollection.md` may use `# CreateCollection()`, and Java may
use `describeAlias.md` with `# describeAlias()`. Rename mismatched pages,
correct mismatched titles, and update every relative link to and from the
renamed page. Type pages (enums, structs, response-model pages) follow the
type's source name and are not affected by this step. Never defer renames or
title corrections to a later dedicated pass: if a format check finds a
mismatch—even a whole-tree naming-convention gap—fix the pages immediately
and include the link updates in that check.

**Step 9 — Missing/absent inline expansions**: apply the explicit allowlist
first. Every type in the "Dedicated type pages" list requires a dedicated page
and links to that page; this includes `BoostRanker` and the Java V2 nested
`CollectionSchema`, `FieldSchema`, `StructFieldSchema`, `Function`,
`MetricType`, and `IndexType`. Next, a non-allowlisted nested request/response subtype referenced
by any number of pages is expanded on its owner page; references on other pages
link to that owner page and are not counted as references to a separate type.
After those rules, an eligible top-level type/enum/struct referenced by ≥2
pages must have a standalone page, and every operation page that currently
expands it inline must link to that page instead. If the standalone page does
not exist yet, create it first (extracting the members/values from the existing
inline expansion), then replace each inline expansion with a relative link to
the new page. If the page already exists, just replace the stale inline
expansions with links. Reuse existing page content when extracting — do not
rewrite the members from memory.
After creating a new page, run the whole-tree reference sweep (see "When
reconciliation creates a new dedicated type/enum page" above) to link every
mention of the type.

**Detect every inline-expansion form.** Inline expansions are NOT limited to
the `(*T*)` annotation + nested-member-bullets form used by C++/Rust/Go. The
C# tree documents a type inline with a **bold `**T**`** type name (or a bare
`T` in the prose/signature), a code sketch listing the members with `// ->
type` annotations, and a `**PARAMETERS:**` / `**METHODS:**` member block —
with NO `(*T*)` annotation at all. When scanning for "type X is expanded
inline on page P" (Step 9 eligibility, Step 10 dedup, and the both-inline-and-
page check), recognize each SDK's native inline form:
- `(*T*)` annotation followed by indented member bullets (C++/Rust/Go/Java).
- `**T**` (or bare `T`) + code sketch + `**PARAMETERS:**`/`**METHODS:**`
  member block (C#). Do NOT treat a `[T](T.md)` link or a bold mention that is
  immediately followed by a `](` link as an inline expansion by itself — but do
  count it as inline when the same member block (code sketch + PARAMETERS)
  documents the type, as in the C# operation pages.
The dedicated-page eligibility rules above are per-type, not per-format: a
**top-level response wrapper/envelope** (`BulkImportResp`, `XxxResp`,
`XxxResponse`) that the operation pages already expand inline must never keep
a standalone page — fold it and delete the page even when several operations
share it. A **response subtype** (e.g. `SingleResult` under `SearchResp`,
`HighlightResult`) referenced by multiple pages does keep a standalone page and
is linked, not inline-expanded. Only global/cross-cutting status/response
types (C++ `Status`, Java `MilvusClientException`), multi-page reusable
domain types, and **a single top-level response class that a whole endpoint
family shares** get standalone pages. The last exception covers the bulk-import
REST endpoints in C# (`BulkImportResp`), Rust (`BulkImportResponse`), and C++
(`BulkImportResponse`): every endpoint of the family returns the same envelope,
so it keeps one standalone page under `DataImport/` and the operation pages
link to it — the per-endpoint-unique top-level response wrappers stay folded
inline as usual. A scanner that reports zero inline
expansions for a tree with documented `**PARAMETERS:**` member blocks is
missing that SDK's inline form — fix the scanner before proceeding.

**Step 10 — Unnecessary standalone pages**: fold and delete a standalone page
when it is a non-allowlisted nested request/response subtype, or when it is a
top-level type whose only referencer is a single operation page. Never fold a
type listed under "Dedicated type pages"; this protected set includes
`BoostRanker` as well as the Java V2 nested `CollectionSchema`, `FieldSchema`,
`StructFieldSchema`, `Function`, `MetricType`, and `IndexType`. A listed type
is not folded merely because its only external referencer is its owning
wrapper/operation page, and any duplicate inline expansion is replaced by a
link to the listed page. For the
non-allowlisted top-level single-referencer case, fold the page into the
operation page's `**RETURNS:**` / `**PARAMETERS:**` sections. This is
unconditional for non-allowlisted pages: it applies regardless of why the page
was created, including pages created by a prior reconcile or a previous
 migration, and pages that were shared across pages at an earlier SDK version
but are referenced by only one page at the target tag. If the target tag makes
a previously-shared type single-referenced, fold it too. A standalone page that
documents a module-level constant / named value (not a type) is folded
unconditionally — inline the value into the operation page that uses it and
delete the page. The exemptions are
global/cross-cutting response or status types, eligible top-level types that
ARE referenced by ≥2 pages at the target tag, and the explicit allowlist. After
folding, delete the standalone page and re-point every relative link to the
owner page. When the target is an operation
page, omit the standalone page's type-local `## Example`; the operation page
keeps only its own operation-level `## Example`. Inline type expansions in
operation pages must never introduce nested `## Example` sections or
standalone-page import-only blocks; rely on the operation/client page's
existing top-level imports.

**Post-fold verification is mandatory before deleting the standalone page.**
A fold is complete only when the owner page contains, under a labeled type or
member (the folded type's name must appear in the owner page), **actual member
entries** — field/member bullets or a declaration block naming each member with
its type — for the folded type, **not** a one-line summary or a bare link that
just renames it. Run the "Scripted batch edits" completeness check against the
owner page before and after the fold:
- the folded type's name is present in the owner page (as a heading, a member
  label, or a named type reference);
- every member of the folded type that the standalone page documented appears
  in the owner page's inline expansion (match by member name);
- no member list was replaced by a summary sentence, a bare `See <page>.` link,
  or a link that points at a page being deleted.
Only when all three hold, delete the standalone page. If any member is missing
from the expansion, finish the expansion first and re-check. This check applies
to every fold in Step 10 (nested subtypes, single-referencer top-level types,
and orphaned pages folded into their owner), regardless of how the fold was
performed.

**Step 12 — Error-reporting convention**: verify that each operation page
uses the correct error-reporting convention for its SDK. SDKs that return a
Status/result object (e.g. C++, Go, Java) should use `**ERROR HANDLING:**`,
while SDKs that throw exceptions (e.g. TypeScript) should use
`**EXCEPTIONS:**`. Never mix the two conventions within the same tree —
a Status-returning SDK must not have `**EXCEPTIONS:**` sections, and an
exception-throwing SDK must not have `**ERROR HANDLING:**` sections. When
checking, also verify that the section content matches the convention: a
Status-returning SDK's error handling should describe the returned status
codes and messages, not list thrown exception types.

**Step 11 — About.md format compliance**: verify the About page against the
canonical structure:
- **Version pin**: the install command's version matches the target tag (e.g.
  `--version 3.0.0`, not a stale version).
- **Compatibility table**: has a row for the current version line pointing to
  the target tag; older version-line rows are retained for users on legacy
  Milvus servers.
- **Section ordering**: Installation → Quick Start → Compatibility →
  Breaking Changes (conditional) → Contributing → License.
- **Breaking Changes section**: present only when the CHANGELOG for the target
  release lists breaking changes; each entry names the release that introduced
  the break and the required caller update. A release with no CHANGELOG
  breaking-change entry has no Breaking Changes entry here.
- **License link**: uses the absolute GitHub URL to the SDK repository's
  LICENSE file (e.g. `https://github.com/milvus-io/milvus-sdk-csharp/blob/master/LICENSE`),
  not a relative `(LICENSE)` link that 404s inside the web-content repo.
- **Quick Start**: has exactly one `## Example` section; the example code is
  copy-paste runnable (correct property names, correct method signatures from
  the target tag).

**Step 13 — Example relevance**: verify that every `## Example` / `## Examples`
code block on a page demonstrates **the API or type that the page itself
documents**, not a different API. A page is relevant to its example if the
example's imports, constructor calls, and method calls name the page's
documented symbol (the operation method for an operation page; the class
constructor, its member methods, and its returned type for a type/class page).
When the example is irrelevant — e.g. a `VolumeBulkWriter` page whose example
only exercises `VolumeManager`/`VolumeFileManager` (page is `VolumeBulkWriter`),
or a type page whose example calls a sibling/helper class instead — **rewrite
the example** so it exercises the documented API: construct the documented
type (with the parameter names and defaults from the target tag), call its
member methods, and demonstrate the documented return value. Preserve the
page's existing example scaffolding where it is already on-topic (import
pattern, `# include-start <tag>`/`# include-end` markers, setup steps), and
match the sibling pages' verbosity. After rewriting, re-run the compile-level
verifier (Step 4b) so the new example still compiles. **Every standalone type
page — including plain enum pages — must carry a `## Example` that demonstrates
the documented type or enum** (e.g. `DataType.md`, `IndexType.md`,
`MetricType.md`, and `ConsistencyLevel.md` all carry examples). A standalone
type or enum page found without a `## Example` is a violation: add one that
constructs the documented type or uses the enum values in a realistic API call
(parameter names and defaults from the target tag), matching sibling pages'
verbosity. Inline type expansions on an operation page are the exception and
must NOT carry their own `## Example` (see Step 10).

**Step 14 — Example heading cardinality**: the `## Example` / `## Examples`
heading must match the number of examples actually under it. Count the fenced
code blocks and any `###`-level named sub-examples inside the heading's section
(the section ends at the next `## `-level heading, or end of file). If the
section holds **two or more** code blocks or named sub-examples, use the plural
**`## Examples`**; if it holds exactly **one**, use the singular **`## Example`**.
Renormalize any heading that disagrees with its section (e.g. a single-block
section titled `## Examples` becomes `## Example`; a multi-block section titled
`## Example` becomes `## Examples`). Do not blanket-convert every `## Examples`
to `## Example` or the reverse — the heading follows the count. Ignore
non-standard variants outside this exact heading form (e.g. `## **Examples**`,
`### Examples`) unless the tree's own convention normalizes them; flag them in
the run summary instead.

**Step 15 — Section heading forms**: normalize every section heading to the
canonical form for its kind, so the same section reads identically across all
SDK trees:
- **Request-syntax block**: `## Request Syntax` (sentence-case `Syntax`, a
  `##`-level Markdown heading) — never `## Request syntax`, `## REQUEST
  SYNTAX`, or `### Request Syntax`.
- **Parameter / method / return / error sections**: bold uppercase
  with a trailing colon — `**PARAMETERS:**`, `**REQUEST METHODS:**`,
  `**BUILDER METHODS:**`, `**RETURN TYPE:**`, `**RETURNS:**`,
  `**EXCEPTIONS:**`, `**ERROR HANDLING:**`, `**METHODS:**` —
  never a `##`-level heading (`## PARAMETERS`,
  `## METHODS`), and never mixed-case or missing-colon variants
  (`**Parameters:**`, `**Methods:**`, `**Exceptions:**`, `**Returns**`,
  `**REQUEST METHODS**`). Renormalize every variant of a canonical section to
  its uppercase-with-colon form. The error-section heading itself stays
  language-specific (Step 12): `**EXCEPTIONS:**` for
  pymilvus/java/node/csharp, `**ERROR HANDLING:**` for go/cpp — do not flatten
  it to a generic form.
- **Enum constant heading**: `**Constants:**` is the one canonical mixed-case
  exception (mandated by the canonical enum format below) — never convert it to
  `**CONSTANTS:**` and never use `## Constants`, `**VALUES:**`, `**FIELDS:**`,
  or `**VARIANTS:**`.
- **Example heading**: `## Example` / `## Examples` per Step 14.

Convert conversions in both directions: a Markdown-heading section
(`## PARAMETERS`, `## METHODS`) becomes the bold uppercase-with-colon form;
a bold mixed-case form (`**Methods:**`, `**Exceptions:**`,
`**Request syntax:**`) becomes the canonical `**METHODS:**` /
`**EXCEPTIONS:**` / `## Request Syntax`. Preserve the section's content
exactly; only the heading line changes.

**Step 16 — Multi-type page hierarchy (member ownership)**: when a page
documents the page-title type plus inlined nested/helper types (for example
`BulkWriter` + `BulkWriterOptions` + `FlushEvent` + `Formatter`), each
`##`-level section must belong to exactly ONE type, so that a reader — including
an LLM that parses headings — cannot misattribute members across types. Verify
and fix:
- The page-title type's own members (methods, properties, events) are grouped
  under a section that names that type: directly under `# <Title>` before the
  first nested-type `##` heading, or under `## Constructor` / `## Methods` /
  `## Properties` (or the language-equivalent). They must never appear inside a
  section headed by a nested type's name.
- Each inlined nested/helper type has its own `## <Type>` heading, and only that
  type's members appear in its section (`**FIELDS:**` / `**METHODS:**` /
  `**PARAMETERS:**`). A member whose value is itself a nested subtype is expanded
  as indented bullets directly beneath that member (for example the `flush`
  event carries `files` / `rowCount` / `chunkIndex` nested under it) — never as
  a sibling member block under another type's heading.
- `**RETURNS:**` describing the page-title type's return sits in the page-title
  type's section (immediately after its own members), never after a nested-type
  section where a reader would attribute the return to that nested type.
- **Detection heuristic**: for a page with two or more `##`-level sections, walk
  each `## <Type>` segment in document order and collect the member bullets it
  contains. If a segment headed by a nested type carries members that belong to
  the page-title type (or to another type), reorder the page so each section
  contains only its own type's members and the page-title type's member block
  precedes the first nested-type section. If a `## <Type>` section holds only a
  summary sentence while its members are documented elsewhere under a different
  heading, move those members under the correct `## <Type>` heading.
- **Operation-specific value lists vs. type members**: when a member's nested
  bullets are a value list valid only for a particular call or operation (for
  example `params` under a search request carrying `radius` / `range_filter` /
  `max_empty_result_buckets`), they are NOT members of the member's declared type
  (such as `keyValueObj`). State that ownership explicitly in the member's
  description — e.g. "These are the keys accepted in the search `params`; they
  are not members of `keyValueObj`" — so a reader (including an LLM) does not
  mistake the operation-specific keys for members of the declared type. Do not
  silently rely on indentation alone to convey this.
- **Inline-expanded nested struct members must name their owning type**: when a
  request/response member expands a nested struct's members inline — a parent
  bullet such as `- **Groups** (*const std::vector<PrivilegeGroupInfo>&*)`
  followed by that struct's member bullets (`- **Name** (*const std::string&*)`,
  `- **Privileges** (*const std::vector<std::string>&*)`) — the parent
  description must name the nested type and state that the following bullets are
  its members, e.g. "Each entry is a `PrivilegeGroupInfo` with the following
  members." or "The following members belong to `SegmentInfo`." Naming the type
  only in the member's type header (the `(*const ...&*)` annotation) or in a bare
  `See [Type](Type.md).` link does NOT satisfy the rule: a label-only parser (an
  LLM that reads bullet lists without tracking indentation depth) would otherwise
  attribute the nested bullets to the parent member or the response wrapper
  instead of the declared type. Field-style bullets (`- **Name** (*Type*)`)
  are the most ambiguous; method-style bullets (`- Fields() (*Type*)`) are
  clearer but the ownership sentence is still required when the parent
  description does not already attribute them. The rule is satisfied by a
  `### <Type>`-style section that groups the members under the type's own heading
  (e.g. `ListRowPolicies`' `### RowPolicy`) or by a description that already
  states the ownership. Apply it to every inline-expanded nested struct level
  (`Groups` → `PrivilegeGroupInfo`, `Result` → `SegmentInfo`/`QuerySegmentInfo`,
  `Desc` → `CollectionDesc`, `Schema` → `CollectionSchema`, ...), for every SDK,
  in both reconciliation (对账) and format-check runs. The rule is most acute in
  directly-exposed member trees where nested bullets are field-style — cpp struct
  members (`PrivilegeGroupInfo`, `SegmentInfo`, `GrantItem`), pymilvus dict keys
  (`fields` → the per-field dict), node response objects (`results` →
  `SearchResultData`), go struct fields, csharp `{ get; }` properties — and also
  applies to method/accessor trees (java `getXxx()` bullets, rust accessor
  bullets, cpp getter bullets) when a nested subtype is expanded inline instead of
  on its own page.
- **Reused bold label for two scopes (cross-SDK, condition-triggered)**: when a
  page uses the SAME bold section label for two different scopes — request
  parameters vs. response members — the two sections must be distinguishable by
  their enclosing context alone, so a label-only parse (an LLM that groups by
  section label without tracking position) cannot merge them into one list. This
  is the node-tree pattern (`**PARAMETERS:**` under `## Request Syntax`, then
  `**RETURNS:**`, then a second `**PARAMETERS:**` for response members; go,
  pymilvus, and csharp reuse `**PARAMETERS:**` the same way but are anchored by a
  distinct `**RETURN TYPE:**` heading). The trigger is per-tree: it applies
  wherever the same label is actually reused for two scopes, regardless of SDK.
  Trees that already use distinct labels or anchors per scope — cpp
  (`**REQUEST METHODS:**` vs. `**METHODS:**`), java (response members are
  `getXxx()` bullets under `**RETURNS:**`), rust (`**RETURN TYPE:**` +
  `**METHODS:**`), csharp (`**RETURN TYPE:**`/`**PARAMETERS:**`) — satisfy this
  rule inherently and need no change. Where the rule triggers, verify each
  response-member section keeps an unambiguous anchor: a shape code block
  naming the members that follow, and/or a sentence stating the returned type
  (e.g. "This method returns a promise that resolves to a **ResStatus**
  object."), so a label-only reader can still tell the second `**PARAMETERS:**`
  belongs to the response, not the request. Add such an anchor where it is
  missing.
 - Applies to every multi-type page — folded types from Step 10, operation pages
   that expand request/response subtypes inline, and enum-plus-related-type pages
   — across all SDKs. The heading hierarchy must be unambiguous before the page
   passes.

Steps 15 and 16 are enforced in **both** reconciliation (对账) runs and format
checks; a reconciliation run that skips them is incomplete.

After completing all steps, run a final validation: 0 broken links, 0
orphaned pages, 0 format violations, and produce a per-page change summary.

#### Response surface (output members)

Pass 1 must ALSO reconcile the **response side**: for every operation page,
extract the public members of the response/result class the operation returns at
the target tag and compare them against the page's return description. This
catches pages that describe the request surface but silently omit the returned
object's fields (e.g. C++ `DescribeRoleResponse` was missing entirely, along
with its `RoleDesc`/`GrantItem` members). The response class lives in a
**different location per SDK** (see the per-SDK "response" note in
`.skills/update-milvus-sdk-docs/references/sdk-map.md`):

- **cpp** → `src/include/milvus/response/<category>/XxxResponse.h` plus the
  nested `types/*.h` it returns (e.g. `DescribeRoleResponse` → `RoleDesc.h` →
  `GrantItem`). Extract public getters (`const Xxx& Member() const`).
- **java (V2)** → `io/milvus/v2/service/<group>/response/*Resp.java`
  (e.g. `DescribeCollectionResp.java`). Lombok `@Data` means an added/removed
  `private` field = an added/removed output member. **Document response members
  as getter methods only** (`` `getXxx()` ``), never the raw Lombok fields —
  users access response data exclusively through getters. For deprecation,
  audit the public getter declaration: a `@Deprecated` private backing field is
  not sufficient to mark its public getter as deprecated unless the getter also
  carries `@Deprecated` or its Javadoc explicitly says it is deprecated.
- **rust** → `src/v2/response/<category>.rs` (`pub struct XxxResponse`).
- **csharp** → `Milvus.Client/` result classes (`SearchResults.cs`,
  `MutationResult.cs`, `RoleResult.cs`, `UserResult.cs`, ...). Extract public
  getter properties (`public Xxx Member { get; }`).
- **go** → `client/milvusclient/results.go` + `client/entity/*.go` output
  types (`ResultSet`, `InsertResult`, `UpsertResult`, `DeleteResult`, ...).
- **node** → `milvus/types/Response.ts` and the per-operation type files
  (`milvus/types/Search.ts` → `SearchRes`, ...).
- **pymilvus** → most operations return plain dicts/lists, so the response
  surface is the documented return type itself; only bulk-writer / typed
  responses carry a class to audit.

Report missing/extra/mismatched output members in the same three categories as
the request surface. Add missing members following the response-description
format in the **Doc style guide** below.

### Pass 2 — AI prose audit

Existing docs were originally transcribed from code comments, so typos and
imprecise wording flowed from the code into the docs (e.g. both
`QueryRequest.h` and `Vector/Query.md` contain "only avaiable when expression is
empty"). For each page, feed the AI:

1. the current page Markdown (its prose is the style baseline),
2. the doc comments for the corresponding class/methods at the target tag (use
   `git show <tag>:<path>` per `.skills/update-milvus-sdk-docs/references/sdk-map.md`),
3. the **Doc style guide** below,
4. for new pages, 1–2 sibling pages from the same category as style exemplars,

and ask it to correct: factual errors vs. implementation, typos, wrong defaults,
outdated constraints, and to flag (but not silently fix) code comments that are
themselves wrong. Never invent APIs that are not in the code.

**Duplicate content**: when a page describes the same symbol twice (e.g. the
same `WithXxx` method listed under both a brief `METHODS:` entry and a
verbose expanded section), do **not** delete immediately. Compare the two
occurrences first: which one is more accurate, more detailed, and better
written (richer parameter breakdown, clearer examples, closer to the source
comments at the target tag)? Keep the better one — even if it is the longer,
expanded version — and only then remove the redundant/worse duplicate. If one
copy is strictly better and the other adds nothing, delete the inferior copy.
If the two differ in fact or detail, merge the best parts into the kept copy.
When the kept copy is the shorter one, consider preserving the valuable
expansion (e.g. a nested sub-parameter list) as supplementary detail under it
rather than discarding it outright, and flag the choice in the per-page review
summary for the user to confirm.

**When doc comments are sparse or missing**, derive the description from, in
order of preference:
1. the actual code implementation (method body, parameter names/types, defaults,
   control flow);
2. the docs for the **same operation in another SDK** (e.g. pymilvus/java pages)
   — they often describe the same server-side behavior;
3. sibling pages in the same SDK tree.

For **response/output members** (found missing in Pass 1), write them in the
same nested `- **response** (*XxxResponse*)` format the tree already uses (see
the **Doc style guide** below), deriving member descriptions from the response
class's getters/fields and the same-operation page in another SDK. Do not
invent members that are not in the response class at the target tag.

Structure (signatures, parameter lists, return types) stays reliable because it
is code-derived and validated. For **semantic** claims that cannot be confirmed
from code, other SDKs, or existing pages, mark them as "to be confirmed" in the
review summary instead of asserting them — do not fabricate default values,
side effects, or constraints.

Prioritize pages touched by the version diff first, then run the rest in batches.
Report a per-page summary of every correction for review.

## New SDK bootstrap mode

Use when the user asks to create the initial doc tree for an SDK that has no
`API_Reference/<sdk>/` directory yet (e.g. rust, or a future SDK). This mode
scaffolds a tree whose **structure and style match the existing SDK trees**.

1. **Confirm scope with the user**: which SDK, which version line (e.g.
   `v3.0.x`), and which existing SDK to use as the **structure template**
   (pick the closest match — e.g. for rust use `milvus-sdk-cpp` or
   `milvus-sdk-java`).
2. **Add an `sdk-map.md` entry** for the new SDK first: repo name, public API
   surface paths, tag format, page-mapping rules, verify commands. (The SDK
   must have a released tag; resolve the target version.)
3. **Clone the SDK repo** (Step 0b) and inventory its public API from the target
   tag's source.
4. **Scaffold the tree**: `API_Reference/<sdk>/<version-line>/` with `About.md`
   (intro, compatibility table, install commands) and the category/operation/
   type pages following the template SDK's layout and one-page conventions.
5. **Generate each page** from the new SDK's source, matching the template's
   style, verbosity, and page shapes (see the **Doc style guide** and the
   template's own pages).
6. **Validate**: version pins, cross-links, signature consistency, and that the
   page set matches the SDK's public API.
7. **Report** the tree for review; push/PR only when the user asks (per Step 7).

Bootstrap a single SDK per run, and confirm with the user before creating pages
whose API semantics are uncertain from the source alone.

## Doc style guide

- Titles: `# <Operation>()` for operations, `# <Type>` for classes/types.
- **Canonical section heading forms** (applied by format-check Step 15 — keep
  every page, and every SDK tree, on these exact forms):
  - `## Request Syntax` — sentence-case `Syntax`, `##`-level Markdown heading
    for the request-syntax/chain block. Never `## Request syntax`, `## REQUEST
    SYNTAX`, or `### Request Syntax`.
  - `**PARAMETERS:**`, `**REQUEST METHODS:**`, `**BUILDER METHODS:**`,
    `**RETURN TYPE:**`, `**RETURNS:**`, `**EXCEPTIONS:**`,
    `**ERROR HANDLING:**`, `**METHODS:**` — bold, all-uppercase,
    trailing colon. Never a `##`-level heading (`## PARAMETERS`, `## METHODS`)
    and never mixed-case or missing-colon variants (`**Parameters:**`,
    `**Methods:**`, `**Exceptions:**`, `**Returns**`, `**REQUEST METHODS**`).
    The one mixed-case exception is `**Constants:**` for enum value lists
    (see "Canonical enum format").
  - `## Example` / `## Examples` — cardinality per Step 14.
  - The error-section heading stays language-specific (see below):
    `**EXCEPTIONS:**` for pymilvus/java/node/csharp, `**ERROR HANDLING:**`
    for go/cpp, none for rust.
- Language tags: code blocks use `cpp` (or the SDK's language) — never leave it
  blank or wrong. For the TypeScript-based node SDK, use `javascript` for
  runnable examples and `## Request Syntax` blocks, and `typescript` for
  type-declaration blocks (enum/interface/type/`const X = ... as const`), so an
  `interface`/`enum` declaration is never shown inside a `javascript` fence.
- **Member-list entry format — signature on the bullet, description on the next
  indented line. Unified across every member list — `**METHODS:**`,
  `**REQUEST FIELDS:**`, `**REQUEST METHODS:**`, `**BUILDER METHODS:**`,
  `**PARAMETERS:**`, `**RETURNS:**` member bullets, enum constants, and nested
  members.** List each entry as `` - `name(args) -> Ret` ``, `` - `name()`
  (*Type*) ``, `` - `NAME: Type` `` (constant/field), or `` - **Name** (*Type*) ``
  on its own bullet line, leave a blank line, then indent the description by
  four spaces on the following line(s). Do NOT inline the description on the
  same line joined by an em-dash (` — `) — for example
  `` - `set_capacity(capacity) -> Result<()>` — sets ... `` is the anti-form.
  The Rust `Client/CacheConfig.md` type page is the model; any page whose method
  descriptions sit on the same line as the signature (the rust
  `Client/ConnectConfig.md` form before it was normalized) must be rewritten to
  the CacheConfig form whenever a run touches it.
- **No trailing hyphen on member signature bullets.** A bullet's signature line
  must NOT end with a redundant hyphen (` -`). Write `` - `database_name()`
  (*&str*) `` and `` - **Name** (*string*) ``, never `` - `database_name()`
  (*&str*) - `` or `` - **Name** (*string*) - ``. This applies to method bullets
  and field-style bullets alike, at every nesting depth. A page whose signature
  bullets end with ` -` (as the rust `Collections/describe_alias.md` `**METHODS:**`
  bullets did before they were normalized) must be fixed whenever a run touches
  it.
- Operation pages: `## Request Syntax` block shows a chained-builder example; the
  `**REQUEST METHODS:**` list uses `- \`WithXxx(...)\`` + a short description.
- `**PARAMETERS:**` for constructor/type params; `**RETURNS:**` describes the
  return type.
- **Error-section heading is language-specific — pick it to match the SDK's
  error model, never blindly copy `**EXCEPTIONS:**`.** Some languages express
  failures as returned errors/status instead of throwing, so `**EXCEPTIONS:**`
  is wrong for them:
  - **Go** → `**ERROR HANDLING:**`. Go returns `error` values that callers
    check (`err != nil`); it has no exceptions. The Go tree uses
    `**ERROR HANDLING:**` on every operation page.
  - **Rust** → no separate error heading. The `Result<T, Error>` return already
    carries the failure; state "Returns an `Error` if the operation fails." in
    `**RETURNS:**` (the rust template below is the model).
  - **Python (pymilvus) / Java / Node** → `**EXCEPTIONS:**`. These SDKs
    raise/throw (pymilvus raises, java throws, node throws `Error`/gRPC
    `ServiceError`), so the heading is accurate.
  - **C++** → `**ERROR HANDLING:**` — operations return `Status`/`Error`, so the
    section names error handling even where a method can also throw.
  - **csharp** → `**EXCEPTIONS:**` linking `Client/MilvusException.md`.
- **Reconciliation: every operation page whose API can throw must carry the
  language-appropriate error section** (`**EXCEPTIONS:**` or `**ERROR HANDLING:**`,
  per the bullet above). If a reconciliation audit finds an operation page with
  no error section while the underlying API can fail (an RPC method that throws
  or returns an error), add the section and link the SDK's shared
  exception/status/return-code type page (see the shared-type rule above).
  Exceptions to the rule: pure-local, non-failing methods (e.g. an SDK version
  getter), class/constructor pages, and type pages. In C# the error section
  appears before `## Example` on every RPC operation page.
- One page per operation / per class. Refer to related types with relative links.
- **Imports/includes/dependencies go at the very top of an example.** Any
  statement that pulls in a dependency — Java/Python/Node `import`, Go `import`,
  C++ `#include`, Rust `use`, csharp `using`, etc. — must appear at the top of
  the example block, before any executable code (client setup, variable
  declarations, comments that introduce them, or the operation itself). Never
  interleave `import`/`include`/`using`/`use` lines with statements in the middle
  of an example. In Java and other languages that require imports before type
  declarations, a mid-block `import` is a compile error for anyone who copies
  the snippet, and the same problem breaks snippet verifiers that hoist imports.
  When assembling an example from a setup prelude plus an operation body, keep
  the prelude's imports and the body's imports merged into a single leading
  import block — do not leave the body's imports after the prelude's statements.


### Example code: DQL insert-then-query must use Strong consistency

Examples that insert data and then immediately query/search/get (any DQL
interface — `query`, `get`, `search`, `hybrid_search`, `query_iterator`,
`search_iterator`, and the ORM equivalents) must return the just-inserted data.
Under the default **Bounded** consistency level, a query issued right after an
insert is not guaranteed to see the new rows, so a copy-pasted example prints an
empty result — which contradicts the documented expected output.

Rule: in these examples, pass **`consistency_level="Strong"`** to the DQL call
that follows the insert, and add a short comment noting that Strong is used so
the freshly inserted data is immediately visible and the example returns
results, and that in production you can choose a consistency level (for example,
**Bounded**) that fits your scenario. Do **not** call `flush()` (or
`flush_all()`) to force the data to disk just to make a DQL example produce
output — `flush()` belongs only on pages that are specifically about
`flush()`/`flush_all()`/`get_flush_state`/`get_flush_all_state`.

Affected pages (apply in every version line directory, e.g. pymilvus `v2.6.x`
and `v3.0.x`):
- `MilvusClient/Vector/query.md`, `get.md`, `search.md`, `hybrid_search.md`,
  `query_iterator.md`, `search_iterator.md`;
- `ORM/Collection/query.md`, `search.md`, `hybrid_search.md`,
  `query_iterator.md`, `search_iterator.md`;
- `ORM/Partition/query.md`, `search.md`.

Where the DQL call's signature documents `consistency_level` as a named
parameter (e.g. ORM `search()`), pass it as a named argument; where it is
accepted through `**kwargs**` (e.g. MilvusClient `query()`/`get()`/`search()`,
iterators, `hybrid_search`), pass it as a keyword argument. Also update any
hard-coded expected-output comments so they match what actually runs with Strong
consistency (verify against a live Milvus server — see Step 4b/5), including
search distances, which differ by metric type (e.g. COSINE vs IP).

### Request/response member rendering

When documenting or folding request/response types, follow the owner's access
model:

- **Request types** expose user-configurable inputs. Document setters or Lombok
  builder setters; do not document getters, `toString()`, or internal conversion
  methods.
- **Response types** expose observable outputs. Document getters and boolean
  accessors such as `isEmpty()`; do not document setters, builders, or
  `toString()`.

Derive descriptions first from the target-tag source comments on the type and
members, then from method behavior and defaults in code. Describe only
user-visible members and observable effects. Do not expose private fields,
builder internals, proto conversion details, tests, or other implementation
machinery.

`About.md` must satisfy the canonical structure and use the latest released line
version. A newly introduced component such as a Spring Boot starter may receive
its own concise description. Derive Breaking Changes directly from the release
CHANGELOG without independently verifying each upstream change; ordinary
changelog behavior changes need not be reflected outside API descriptions. The
comments and defaults in the latest target-tag code are authoritative when
updating descriptions.

**PR merge policy**: never merge a PR automatically. Opening, pushing, updating,
and commenting may be performed when requested; merging is always a human
reviewer action.

### Dedicated type pages & cross-links

Every important reusable domain/model class, struct, interface, or enum gets
its own dedicated type page, and every reference to it links to that page.
Keep links in explanatory prose, not inside source-derived signatures or
declarations. For a bullet such as
`- **Schema** (*const CollectionSchema&*)`, preserve the member declaration
exactly and place `See [CollectionSchema](CollectionSchema.md).` in the indented
description below it. Do not render
`- **Schema** (*const [CollectionSchema](CollectionSchema.md)&*)`. This
applies to request parameters, response members, getters/accessors, constructor
parameters, enum variants, and type-page declarations across SDKs.
Operation response/result wrappers and non-allowlisted nested request/response
subtypes are the exception: they are documented inline on their owner/operation
page and do not get standalone pages. **java is the model for both the
domain-type page set and the placement.** A base type/interface and its
implementations remain separate dedicated pages; for example, `Highlighter`,
`LexicalHighlighter`, and `SemanticHighlighter` are never merged into one page
merely because they are related or an implementation is referenced from its
interface page. **Exception — TS discriminated unions (node)**: the node SDK's
`Highlighter` is a TypeScript union (`LexicalHighlighter | SemanticHighlighter`),
not an inheritance hierarchy. Per the per-SDK convention in `references/sdk-map.md`
(milvus-sdk-node), document a TS union on ONE page — `# <Union>` plus a `## <Member>`
section per member — and never split it into per-member pages. The Java
"never merged" rule above targets Java V2's inheritance model and does not apply
to node unions.

- **Dedicated type pages** — each eligible type gets a one-page-per-type page.
  This is an explicit protected allowlist, not merely source-nesting or
  reference-count inference. In Java V2, `CreateCollectionReq.CollectionSchema`,
  `.FieldSchema`,
  `.StructFieldSchema`, `.Function`, `IndexParam.MetricType`, and
  `IndexParam.IndexType` must have dedicated pages even though they are nested
  in source. Top-level examples include `FunctionType`, `DataType`,
  `SegmentState`,
  `CompactionState` / `CompactionType` / `CompactionTaskState`,
  `ResourceGroupConfig`, `Highlighter`, `LexicalHighlighter`, `SemanticHighlighter`,
  `FunctionScore`, `EmbeddingList`, `LoadState`,
  `ConsistencyLevel`, `IndexParam`, `FieldOp`, `FieldOpType`, `BulkFileType`,
  `BulkInsertState`, `LocalBulkWriter`, `RemoteBulkWriter`, `VolumeBulkWriter`,
  `AggregationBucket`, `AggregationHit`, `SearchAggregation`, `TopHits`,
  `FunctionChain`, `FunctionChainArg`, `FunctionChainExpr`, `FunctionChainOp`,
  `FunctionChainStage`, `FunctionParamValue`, `BoostRanker`, `DecayRanker`,
  `ModelRanker`, `RRFRanker`, `WeightedRanker`, and the ORM classes `Collection`,
  `Partition`, `Role`. Enum values live in the one enum page — do NOT create a
  page per enum value.
  Per-SDK reusable data models may also qualify; for example, C++ and Rust can
  give the shared `FieldData` data-container type its own page.
- **Place type pages in their owning category directory** (java model): the page
  lives under the category the type belongs to, e.g.
  `Collections/CollectionSchema/CollectionSchema.md`, `Collections/DataType.md`,
  `Vector/FunctionScore/FunctionScore.md`, `Vector/Highlighter/Highlighter.md`,
  `Management/IndexType.md`, `ResourceGroup/ResourceGroupConfig.md`, and
  bulk-writer types under `DataImport/`. Do NOT hoist a single type page to the
  SDK root or a generic top-level directory (pymilvus's
  `MilvusClient/FunctionScore.md` and `MilvusClient/EmbeddingList/...` placement
  is the anti-pattern to avoid). Follow the per-SDK directory convention in
  `references/sdk-map.md` (java and cpp nest related-type clusters under the
  primary type, ...). Reconciliation moves existing
  misplaced type pages into their owning category (see Reconciliation Pass 1).
- **Link every reference**: anywhere an operation/request/response page names a
  type that has a dedicated page — a request parameter type, a return type, a
  member/function type in a RETURNS list, or a prose mention — link it with a
  relative `.md` link (e.g. `[CollectionSchema](../Collections/CollectionSchema/CollectionSchema.md)`,
  `[DataType](DataType.md)`; go `*[entity.Collection](Collection.md), error*`;
  cpp `[DataType](DataType.md)`). Do not leave a referenced type as bare text
  when its page exists.
- **Creating a type page triggers a reference sweep**: after adding a dedicated
  class/struct/enum page, search the SDK tree for the type name outside code
  fences. Link markdown parameter descriptions, response member descriptions,
  getter/setter descriptions, and prose mentions to the new page. Code fences stay
  as plain code.
- **Link request-parameter types too.** When a request's parameter/member
  (documented under `**BUILDER METHODS:**` / `**REQUEST METHODS:**` /
  `**PARAMETERS:**`) uses an enum or class that has a dedicated type page, link
  the type name in the parameter's description. (The Request Syntax block is a
  code block, so its type names stay as plain code — only the markdown
  description gets the link.) Java example: `idType(DataType idType)` →
  "…Defaults to `DataType.Int64`. See [DataType](DataType.md)";
  `collectionSchema(CollectionSchema collectionSchema)` →
  "…See [CollectionSchema](CollectionSchema/CollectionSchema.md)";
  `indexParams(List<IndexParam> indexParams)` →
  "…See [IndexParam](../Management/IndexParam.md)";
  `consistencyLevel(ConsistencyLevel consistencyLevel)` →
  "…See [ConsistencyLevel](ConsistencyLevel.md)". pymilvus's
  `create_collection` (links `DataType`/`CollectionSchema`) is the reference;
  do not leave a referenced enum/class as bare text when its page exists.
- **Where the link goes**: keep the type as code in parameter/member *headers*
  (`` - `field: Type` `` and `` - `member()` (*Type*) ``) — do NOT wrap the
  `` `field: Type` `` code span or the `` (*Type*) `` return-type header in a
  link. Add the link in the following description as "See [Type](relative.md)."
  (java `IndexParam` → "…See [IndexType](IndexType.md)" and pymilvus
  `create_collection` are the model). In plain prose, replace the bare type name
  directly with the link (`[DataType](DataType.md)`); skip code fences, inline
  code spans, existing links, and the type page's own name.
- **Create missing pages on the way**: when an important reusable domain/model
  type is referenced by a request or by a response/result member, and it has no
  page yet, create its dedicated type page (see Step 3), then link to it. Do not
  use this rule to create a page for the response/result wrapper itself.

### Canonical enum format

All SDKs use the same Markdown scaffold for a standalone or expanded enum.
Only the declaration fence, value syntax, and qualifiers are language-specific:

1. A one-sentence scope description.
2. A fenced declaration using the SDK's language tag.
3. `**Constants:**` — use this exact heading, not `VALUES`, `FIELDS`, or
   `VARIANTS`.
4. One bullet per value. Keep the public name exactly as written in source, add
   a language-appropriate qualifier outside the bold name when useful, leave a
   blank line, and indent the description by four spaces. Never collapse the
   bullet name and description onto one line.

````markdown
# DataType

Defines the logical type of a schema field.

```<language>
<native enum or constants declaration>
```

**Constants:**

- **Bool** (1)

    A boolean value.

- **Int64** (5)

    A 64-bit signed integer.
````

For variants that carry data, keep the source constructor in the bold label —
for example, `- **Int(i64)**` for Rust. For nested expansions under a request
field or response accessor, indent the description, declaration, heading, and
bullets consistently so the whole enum explanation remains part of that member.
Do not add a type-local `## Example` section to an inline expansion in an
operation page; examples belong only in the operation page's top-level
`## Example`.
When reconciling an existing enum page, normalize `**VALUES:**`,
`**FIELDS:**`, `## Constants`, and `**VARIANTS:**` to this scaffold.

### Response/output member description format

Every operation page documents its return in two steps: a `**RETURN TYPE:**`
heading that names the type, and a `**RETURNS:**` block that describes the value
and — when the return is a compound object (struct / dict / response class) —
lists its members. Do not move this material to a standalone response/result
page. If a response/result member returns an important reusable domain/model
type, link that type's dedicated page from the member's description instead of
duplicating its full members inline; never embed the link in the member's
source-derived type expression. The four SDK example docs (pymilvus / java / go / cpp
`describeCollection`) are the canonical reference. **Pick the list style by how
the returned type exposes its state:**

- **Directly exposed members — go, node, pymilvus, csharp**: the returned
  struct/class exposes its fields, interface members, dict keys, or `{ get; }`
  properties directly. Show the struct/object shape in a code block, then list
  the members under `**PARAMETERS:**` as `- **<Member>** (*<type>*)` bullets
  (go's `describeCollection` example is the model).
- **Encapsulated — java, cpp, rust**: the returned struct/class hides its state
  behind member functions (getters/accessors). List the getters/accessors only —
  never the raw members/fields. For cpp/rust, show the struct plus its member
  functions in a code block, then list the functions under `**METHODS:**` as
  `` - `<member>()` (*<type>*) `` bullets. For java, list the `*Resp*` getter
  methods directly under `**RETURNS:**` as `` `getXxx()` `` bullets (no
  `**METHODS:**` heading; see the java (V2) template below).

**Placement of deprecated response/result members:** document a deprecated
getter/accessor in the same member list as its replacement — cpp/rust
`**METHODS:**`, Java getter bullets, or the equivalent direct-member list. Mark
the method itself as deprecated and state the replacement. Do not put this
deprecation at the top of the operation page unless the operation itself is
deprecated. For example, in a `Query()` page, a deprecated `QueryResults`
method belongs under the `QueryResults` methods, not beside the `# Query()`
title. For Java, deprecation must be present on the public getter declaration
or in that getter's Javadoc; a deprecated private backing field alone is not
enough.

Canonical template — exposed members (go model):

````markdown
**RETURN TYPE:**

*<ReturnType>*

**RETURNS:**

<one-sentence description of the returned value>.

```go
type Collection struct {
    ID   int64
    Name string
    ...
}
```

**PARAMETERS:**

- **ID** (*int64*)

    The unique identifier of the collection.

- **Name** (*string*)

    The name of the collection.
````

Canonical template — encapsulated (java/cpp/rust):

````markdown
**RETURN TYPE:**

*Result\<DescribeCollectionResponse\>*

**RETURNS:**

<one-sentence description>. Returns an `Error` if the operation fails.

```rust
DescribeCollectionResponse
    description()             // -> &CollectionDesc
        get_collection_name() // -> &str
        get_schema()          // -> &CollectionSchema
            get_fields()      // -> &[FieldSchema]
```

**METHODS:**

- `description()` (*&CollectionDesc*)

    The collection description.

    - `get_collection_name()` (*&str*)

        The name of the collection.

    - `get_schema()` (*&CollectionSchema*)

        The collection schema.

        - `get_fields()` (*&[FieldSchema]*)

            The fields declared on the collection.
````

Rules:
- Members under `**PARAMETERS:**` are field-style `- **<Member>** (*<type>*)`
  bullets; functions under `**METHODS:**` are method-style
  `` - `<member>()` (*<type>*) `` bullets. Nested members/functions indent
  further. The type names match the SDK's own response class at the target tag.
- **Expand nested struct/class members recursively** (the C++ `describeCollection`
  example is the model: `response` → `Desc`/`CollectionDesc` → `Schema`/`CollectionSchema`
  → `Fields`/`FieldSchema` → ...). When a member/function's type is itself a struct,
  class, or response type (e.g. `CollectionDesc`, `CollectionSchema`, `FieldSchema`,
  `CollectionInfo`, `ReplicaInfo`), list that type's own members/functions
  underneath it, indented further — down the whole chain, not just one level. Do
  this for every SDK, not only C++.
- **Every nested expansion names its owning type** (see Step 16): a parent member
  that expands a nested struct's members inline must say so in its description —
  e.g. "Each entry is a `PrivilegeGroupInfo` with the following members." — so the
  nested bullets are attributed to the declared type and not to the parent member
  or the response wrapper. Do not rely on the type header annotation or on
  indentation alone; state the ownership in the parent's description prose.
- **Bound the recursion so it terminates while still covering the whole chain**:
  - **Cycle guard**: if a member/function's type is an ancestor already in the
    current expansion chain (self-referential, e.g. Rust `AggregationBucket` has
    `sub_groups() -> &[AggregationBucket]`), stop at a one-sentence description
    and do not recurse into it again.
  - **Leaf-stop types**: do not expand types whose surface is mostly data-access
    conversion or generic containers — e.g. Rust `FieldData` (≈40 `as_*`
    accessors), `Ids` (enum), `HashMap`/`String`/`Value`. Keep a one-sentence
    description. Dedicated-page types are linked, not expanded (see below).
  - Expand until every leaf is a scalar, an enum variant, a std container, or a
    dedicated-page type.
- **Always link a member/function type that has a dedicated type page** — a leaf
  enum or scalar (e.g. cpp `([DataType](...))`, go `*[entity.Collection](Collection.md)`),
  **or a schema/record type** — with a relative `.md` link when it is an
  eligible top-level type. For Java V2, link a nested subtype to its owner page
  and keep its member expansion there. Do not leave an eligible referenced type
  as bare text when its page exists, and do not re-expand an eligible
  dedicated-page type's full member list inline where the SDK tree links it.
- Show the return object's shape with a language-idiomatic code block before the
  member list: a Go `struct`, a Node TS interface or object literal, a Rust
  struct with its accessors, a pymilvus example `dict`, a Java class with its
  getters. Keep the block to the type shape only — no filler.
- One sentence per member/function, no padding.

**Per-SDK templates:**

- **go** — `**RETURN TYPE:**` is `*<Type>, error*` (e.g. `*entity.Collection, error*`).
  `**RETURNS:**` is a sentence; show the returned `struct` definition, then list
  the exported fields under `**PARAMETERS:**`. Failure is documented under
  `**ERROR HANDLING:**` (not `**EXCEPTIONS:**` — Go returns `error` values, it
  does not throw exceptions).

  ````markdown
  **RETURN TYPE:**

  *entity.Collection, error*

  **RETURNS:**

  The collection description including schema, fields, and properties. Returns an error if the operation fails.

  ```go
  type Collection struct {
      ID   int64
      Name string
      ...
  }
  ```

  **PARAMETERS:**

  - **ID** (*int64*)

      The unique identifier of the collection.

  - **Name** (*string*)

      The name of the collection.
  ````

- **node** — the heading is `**RETURNS:**` on its own line and the type follows on
  the next line (matching the other SDK trees), `**RETURNS:**` then
  `*Promise<XxxRes>*`, followed by a sentence, an optional TS interface block,
  then the interface members under `**PARAMETERS:**` (e.g. `describeCollection` →
  `Promise<DescribeCollectionResponse>` with `schema`, `collectionID`, ...).

  ````markdown
  **RETURNS:**

  *Promise<DescribeCollectionResponse>*

  This method returns a promise that resolves to a **DescribeCollectionResponse** object.

  **PARAMETERS:**

  - **schema** (*CollectionSchema*)

      The schema of the collection.

  - **collectionID** (*string*)

      The internal collection ID assigned by Milvus.
  ````

- **pymilvus** — `**RETURN TYPE:**` is `*dict*` (or the typed return); `**RETURNS:**`
  is a sentence optionally followed by an example `dict`; the dict keys are then
  documented under `**PARAMETERS:**` (e.g. `describe_collection` →
  `collection_name`, `fields`, `properties`, ...).

- **csharp** — `**RETURN TYPE:**` is the `*XxxResult*` class; `**RETURNS:**` is a
  sentence; the `{ get; }` properties are documented under `**PARAMETERS:**`.

- **java (V2)** — `**RETURN TYPE:**` is the `*XxxResp*` class. `**RETURNS:**` is a
  sentence ("A **DescribeCollectionResp** object that contains detailed
  information ..."), then the `*Resp*` class's **getter methods** listed directly
  under `**RETURNS:**` as `` `getXxx()` `` bullets (no `**METHODS:**` heading —
  the java tree nests them under `**RETURNS:**`). **List getter methods only** —
  never the raw Lombok fields/members, because users access response data
  exclusively through getters. When a getter's return type has a dedicated
  page—including the Java V2 allowlisted nested types—link it. When it is a
  non-allowlisted Java V2 nested subtype, expand it on the operation page or
  link explicitly to the owner page named in the qualified type.

- **cpp** — the operation fills an out-param `response` and returns `Status`, so
  there is **no** `**RETURN TYPE:**` heading: `*Status*` is the first line of
  `**RETURNS:**`. Show the response class's getter methods in a code block, then
  document them under `**METHODS:**`.

  ````markdown
  **RETURNS:**

  *Status*

  Returns a status indicating whether the operation succeeded.

  ```cpp
  DescribeCollectionResponse
      Desc()               // -> const CollectionDesc&
          CollectionName() // -> const std::string&
          Schema()         // -> const CollectionSchema&
              Fields()     // -> const std::vector<FieldSchema>&
  ```

  **METHODS:**

  - `Desc()` (*const CollectionDesc&*)

      Get collection description.

      - `CollectionName()` (*const std::string&*)

          Get name of the collection.

      - `Schema()` (*const CollectionSchema&*)

          Collection schema.

          - `Fields()` (*const std::vector<FieldSchema>&*)

              Fields schema array.
  ````

- **rust** — `**RETURN TYPE:**` is `*Result\<XxxResponse\>*`; `**RETURNS:**` is a
  sentence; show the response struct's accessors in a code block, then document
  them under `**METHODS:**`.

  ````markdown
  **RETURN TYPE:**

  *Result\<DescribeCollectionResponse\>*

  **RETURNS:**

  A **DescribeCollectionResponse** containing detailed information about the specified collection. Returns an `Error` if the operation fails.

  **METHODS:**

  - `description()` (*&CollectionDesc*)

      The collection description.

      - `get_collection_name()` (*&str*)

          The name of the collection.

      - `get_collection_id()` (*i64*)

          The numeric ID of the collection.

      - `get_schema()` (*&CollectionSchema*)

          The collection schema, with field definitions and the primary key.
  ````

- **csharp** — `**RETURN TYPE:**` is the `*XxxResult*` / `*XxxResp*` class;
  `**RETURNS:**` is a sentence and the C# `{ get; }` properties (both the V1
  result classes and the V2 `Milvus.Client.V2` `*Resp` types) are documented
  under `**PARAMETERS:**` as field-style bullets.
- **Verbosity**: match the sibling pages — one sentence per member, no padding.
  Do not expand every code comment into a paragraph.
- Match the tone, sentence patterns, terminology, **and verbosity** of existing
  sibling pages — before writing new content, study 1–2 sibling pages as style
  exemplars (Google developer-style, concise). New entries should be about the
  same length as their siblings (typically one sentence per request method); do
  not expand every code comment into a paragraph or pad entries with explanation
  the existing pages omit. Do not introduce a new voice or jargon the existing
  pages do not use. Do not add code comments or commentary to the Markdown
  itself.
- Keep `About.md` compatibility table and install commands accurate for the new
  version (watch for `v`-prefix vs plain version differences between SDKs).

### About.md — canonical structure

Every SDK's `About.md` (root of `API_Reference/<sdk>/<version-line>/`) follows
the same canonical structure so the SDK landing pages are consistent across
languages. This applies both when bumping an existing SDK's version and when
bootstrap-creating a new SDK's doc tree.

````markdown
# About <SDK>

One-sentence positioning: "The <lang> SDK of Milvus" + a link to the SDK
repository on GitHub.

## Installation

The package-manager install command pinned to the documented version, e.g.:

- python: `pip install --upgrade pymilvus==v3.0.1`
- go: `go get -u github.com/milvus-io/milvus/client/v3`
- node: `npm install @zilliz/milvus2-sdk-node` (or `yarn add`)
- rust: `cargo add milvus-sdk-rust@3.0.2`
- java: Maven/Gradle coordinates with the version literal
- cpp/csharp: install-from-source / `dotnet add package` with the version

## Quick Start

A MINIMAL runnable example. **The operation flow MUST be identical across
every SDK's About page** so readers get the same end-to-end picture in any
language. Use exactly this sequence:

1. **Connect** to the Milvus server (uri `localhost:19530` / `127.0.0.1:19530`,
   token `root:Milvus`).
2. **Create a collection** with exactly two fields:
   - `id` — Int64, primary key;
   - `vector` — FloatVector, dimension **3**.
3. **Insert one row** with vector `[1, 2, 3]`.
4. **Create an index** on `vector` with **AUTOINDEX / COSINE**.
5. **Load** the collection.
6. **Search** for `[1, 2, 3]` with **limit = 1** and
   **ConsistencyLevel = Strong**.
7. **Drop the collection**.
8. **Disconnect / close** the client.

Keep it short (roughly 20-40 lines of code, no surrounding prose beyond a
one-sentence intro); move any lengthy walkthrough to the user guide. The goal
is a copy-paste snippet a reader can run in under a minute — NOT a full
tutorial.

## Compatibility

The Milvus-version ↔ recommended-SDK-version table (present in every SDK
About page). Milvus proto is backward compatible — later SDK versions can work
with earlier Milvus servers, because the protocol only ever adds fields and
never removes them; the table lists the recommended SDK version validated for
each Milvus version.

## Breaking Changes   <!-- conditional; include only for client-code breaking changes -->

### <release>

- <What changed, which public API or input contract it affects, and how existing
  callers must update their code.>

## Contributing (optional)

Short community/feedback section with links (Slack, GitHub issues,
CONTRIBUTING guideline).

## License

`[Apache License 2.0](https://github.com/milvus-io/<sdk-repo>/blob/master/LICENSE)` —
absolute URL to the SDK repository's LICENSE file. A relative `(LICENSE)` link
resolves inside the web-content repo (where no LICENSE file exists next to the
docs) and 404s.
````

Notes:

- **Keep the Quick Start minimal AND identical across SDKs.** The example flow
  is fixed (Connect → Create collection → Insert → Create index → Load →
  Search → Drop → Disconnect), with the same field/dimension/vector/limit/
  consistency choices on every About page; only the language-specific code
  differs. Do not drop or reorder steps (e.g. do not omit Insert just because
  a search-only snippet is shorter). (The node About page was previously a
  200+-line tutorial — do not reproduce that.)
- **Order matters**: Installation → Quick Start → Compatibility → Breaking
  Changes (conditional) → Contributing → License. Compatibility comes after
  Quick Start because getting the reader running is more important than the
  version matrix; Breaking Changes belong immediately after Compatibility so an
  upgrade-bound reader sees required changes before community details.
- **Keep it consistent**: the same section headings (wording, casing) across all
  SDK trees; only the language-specific code blocks and package manager differ.
- `## Dependencies` is only needed where the SDK has notable runtime
  prerequisites (e.g. node needs `Node: v14+`); omit when there is nothing to
  list.
- `## Breaking Changes` is conditional. Add it only when an upgrade requires
  callers to modify existing client code or handle a new failure for code that
  previously worked—for example, an input parameter type changed, a parameter
  became required or newly rejected, or a method/class/type was renamed or
  deleted. Omit it when they do not. When present, place it immediately after
  `## Compatibility` and use an `### <release>` subsection for each affected
  release. Do not include non-breaking behavior changes, minor changes, or new
  features there.
- Watch the `v`-prefix convention per SDK (e.g. pymilvus uses `==v3.0.1` with a
  `v`; go links use `tree/client/v3.0.0/client`).

## Edge cases & decisions to confirm with the user

- **Removed/deprecated API**: an API **removed from the SDK source** is a
  breaking change by definition — **delete its page** and record the removal in
  `About.md` Breaking Changes (per the CHANGELOG rule above). An API still
  present but marked deprecated/`[Obsolete]` keeps its page with a deprecation
  note naming the replacement. Do not ask the user to choose.
- **V1/V2 isolation and deprecation scope**: when updating a V2 reference,
  never import deprecated V1-only methods as aliases or warnings. Audit the V2
  surface only; audit an explicit V1 reference separately if requested. V1 and
  V2 pages are independent surfaces and must not cross-link. Resolve same-named
  classes, enums, methods, and nested types against the source package/API
  generation that matches the page path; never substitute the other
  generation's implementation or documentation merely because names match.
- **New API placement**: new public APIs get a **new page by default** (one page
  per API); new enum values go into the existing enum page. Only ask the user
  when a symbol does not fit the one-page-per-API shape.
- **Internal types** (e.g. C++ `BloomFilter.h`): skip unless exposed publicly.
- **Blacklisted symbols**: per-SDK blacklisted functions (see `references/sdk-map.md`,
  e.g. Go `Client.GetService()`) must never be documented or backfilled; if a page
  documents a blacklisted symbol, remove it (confirm with the user first).
- **Legacy/private enum values**: ignore values that exist in the SDK but are not
  meant for public use. Notably, when a `DataType` enum contains a `String`
  value (e.g. `io.milvus.v2.common.DataType.String(20)` in milvus-sdk-java), do
  **not** document it — readers should use `VarChar` instead.
- **Scope**: confirm the user wants every SDK updated, or just one (e.g. C++).
- **New SDK with no doc tree**: creating the initial tree is handled by the
  **New SDK bootstrap mode** (above) — scaffold `API_Reference/<sdk>/` using an
  existing SDK as the structure template. Do not silently refuse, and do not
  fabricate pages from an SDK that has no released tag.
