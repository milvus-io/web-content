const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const {
	slugifyHeading,
	extractAnchors,
	getAnchorLinks,
	findBrokenAnchors,
	diffBrokenAnchors,
	parseCliArgs,
} = require("../../check-link");

test("catches leaked Feishu #share- anchors even on existing target pages", () => {
	const page = `
# IVF_SQ8

## Index building params

See [Index building params](ivf-sq8.md#share-BwprdWFCjoMBtMxorO0cWrUPnjb)
and [IVF_PQ](ivf-pq.md#share-MA6SdYG0io3EASxoSpyc7JW3nvc).
`;
	const anchorMap = new Map([
		["ivf-sq8.md", extractAnchors(page, { fragmentsDir: null })],
		["ivf-pq.md", extractAnchors("# IVF_PQ\n\n### PQ\n", { fragmentsDir: null })],
	]);

	const broken = findBrokenAnchors("ivf-sq8.md", page, anchorMap, {
		fragmentsDir: null,
	});
	assert.equal(broken.length, 2);
	assert.match(broken[0].reason, /#share-/);
	assert.match(broken[1].reason, /#share-/);
});

test("catches broken cross-page and same-page #anchor links", () => {
	const pageA = `
# Page A

## Overview

See [missing cross-page](page-b.md#Nonexistent-Section)
and [missing same-page](#Does-Not-Exist)
and [valid cross-page](page-b.md#Build-index)
and [valid same-page](#Overview).
`;
	const pageB = `
# Page B

## Build index
`;
	const anchorMap = new Map([
		["page-a.md", extractAnchors(pageA, { fragmentsDir: null })],
		["page-b.md", extractAnchors(pageB, { fragmentsDir: null })],
	]);

	const broken = findBrokenAnchors("page-a.md", pageA, anchorMap, {
		fragmentsDir: null,
	});
	assert.deepEqual(
		broken.map((b) => b.link),
		["page-b.md#Nonexistent-Section", "#Does-Not-Exist"]
	);
});

test("supports GitHub and milvus.io heading slug variants, explicit IDs, and filter tabs", () => {
	const target = `
# Demo

## Index-specific search params

## Sort Search Results by Scalar Fields | Milvus 3.0.x

## Overview

## Overview

## Custom Heading {#custom-anchor}

<div class="alert note" id="standalone-deployment-note">note</div>

<div class="filter">
  <a href="#standalone">Milvus standalone</a>
  <a href="#cluster">Milvus cluster</a>
</div>
`;
	const anchors = extractAnchors(target, { fragmentsDir: null });

	const caller = `
- [a](target.md#Index-specific-search-params)
- [b](target.md#index-specific-search-params)
- [c](target.md#Sort-Search-Results-by-Scalar-Fields--Milvus-30x)
- [d](target.md#Overview)
- [e](target.md#Overview-1)
- [f](target.md#custom-anchor)
- [g](target.md#standalone-deployment-note)
- [h](target.md#standalone)
- [i](target.md#cluster)
`;
	const anchorMap = new Map([
		["target.md", anchors],
		["caller.md", extractAnchors(caller, { fragmentsDir: null })],
	]);

	const broken = findBrokenAnchors("caller.md", caller, anchorMap, {
		fragmentsDir: null,
	});
	assert.deepEqual(broken, []);
});

test("ignores multipleCode tabs, filter tabs, fenced code blocks, and HTML comments", () => {
	const page = `
# Tabs Test

<div class="multipleCode">
  <a href="#python">Python</a>
  <a href="#go">Go</a>
  <a href="#javascript">NodeJS</a>
</div>

<div class="filter">
  <a href="#helm">Helm</a>
  <a href="#kubectl">Kubectl</a>
</div>

\`\`\`markdown
[not a real link](other.md#broken-in-code)
\`\`\`

<!-- [commented out](other.md#broken-in-comment) -->
`;
	const links = getAnchorLinks(page, { fragmentsDir: null });
	assert.deepEqual(links, []);
});

test("diffBrokenAnchors separates newly introduced errors from pre-existing warnings", () => {
	const baseBroken = [
		{ link: "legacy.md#old-broken", targetId: "legacy.md", fragment: "old-broken", reason: "missing" },
	];
	const currentBroken = [
		{ link: "legacy.md#old-broken", targetId: "legacy.md", fragment: "old-broken", reason: "missing" },
		{ link: "new.md#share-abc123", targetId: "new.md", fragment: "share-abc123", reason: "leaked" },
	];

	const { added, preExisting } = diffBrokenAnchors(currentBroken, baseBroken);
	assert.deepEqual(added.map((x) => x.link), ["new.md#share-abc123"]);
	assert.deepEqual(preExisting.map((x) => x.link), ["legacy.md#old-broken"]);
});

test("slugifyHeading handles punctuation, spaces, and pipes", () => {
	const slugs = slugifyHeading("Upsert ARRAY fields in merge mode | Milvus 2.6.17+");
	assert.ok(slugs.includes("upsert-array-fields-in-merge-mode--milvus-2617"));
	assert.ok(slugs.includes("upsert-array-fields-in-merge-mode-milvus-2617"));
});

test("parseCliArgs parses --diff and --check-anchors", () => {
	assert.deepEqual(parseCliArgs(["--diff", "origin/v3.0.x"]), {
		diffRev: "origin/v3.0.x",
		checkAll: false,
	});
	assert.deepEqual(parseCliArgs(["--check-anchors"]), {
		diffRev: null,
		checkAll: true,
	});
});

test("check-link.js CLI runs cleanly against repository", () => {
	const repoRoot = path.resolve(__dirname, "../..");
	execFileSync(process.execPath, [path.join(repoRoot, "check-link.js")], {
		cwd: repoRoot,
		stdio: "pipe",
	});
});
