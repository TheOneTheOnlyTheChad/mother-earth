# Mother Earth — hub forest wording RC review

15 December 2026 · independent GPT review · completed 20:36:54 SAST

**PASS — candidate ready for Chad’s exact-candidate production decision.** No blocking finding. This review is not approval, a deployment, a landing or permission to run a collector.

## Exact identity and scope

- Branch: `hub-forest-wording-rc`.
- Reviewed records head: `92dbdaac07f2c2c7e606a2142d0a620a3c0d6318`.
- Code commit: `297fb410eb6692edf02d940b735bde8c29efa0d7`, parent `a62c0e5a0422157a4bfe72d468d9d11e3c10e2bb`.
- Candidate Worker: **551,905 B**, SHA-256 **`a9f1529e1a7f92b10015d30bdf63ccd5e4a008afd528d3eef1998600a202b616`**, collector 0.6.26.
- Base Worker: **551,780 B**, SHA-256 **`d54323183ebd49acb1818b2cb68dc31a56e95c6ddc2fc8635303311837e9e24d`**, collector 0.6.25.
- Input packet ZIP: 277,187 B, SHA-256 `8d6ecdd9acf2ae383084710a5525ad70c0fa4bcddd52f0edc9c2b8b6682431e4`.

Read the Mac packet and extracted evidence directly. All 74 SHA256SUMS entries available in the ZIP verify. Independently inspected GitHub’s exact code commit: ten phase1 files, 23 additions/13 deletions; the records commit has the code commit as parent and adds STATUS/review/evidence only. GitHub displays a large-commit truncation for the records diff; local evidence was read from the supplied packet, not inferred from hidden GitHub content.

## Wording and behaviour

Accepted quantity, exactly as present in the reviewed Worker:

> 10 m alert pixels first detected on or after each cell’s stated date, as held in its named dataset version, grouped by confidence; pixel counts, not hectares or trends. First detection is not the date of clearing.

It agrees with the previously reviewed provider semantics and the actual `date >= since` query. There is no upper-date filter or implied common retrieval time. The per-cell `since`, `queried_at`, dataset `version`, confidence groups and partial-coverage qualifications remain unchanged. Retrieval is not publication or clearing. Counts remain pixel counts, not hectares, trends, or evidence of cause.

The complete Worker difference is the quantity, the adjacent explanatory comment and the collector version. Reversing only these three substitutions reproduces the entire base Worker byte for byte. No query, filter, count, confidence, cadence, retry, storage algorithm or collection behaviour changes.

The disclosed version bump is accepted. Its effects on snapshot/health version labels and outbound User-Agent are release metadata. The other code-commit changes are the candidate entry in DEPLOYED-HUB.json, eight version expectations in seven tests, and the probe’s version/validation hash rebuild at its unchanged start time. GitHub’s complete ten-file code diff matches that inventory. No unrelated code change found. None of the ten phase1 paths overlaps the 199-path page release manifest. This is not a fresh live-page verifier run.

No change requested to `window_days: 7`: it remains the configured default look-back, while each cell’s `since` is authoritative for that query. The retained historical nominal sweep estimate and cell_window_note are not a guaranteed refresh SLA; neither establishes complete seven-day coverage. Do not expand this small correction into a collection redesign.

## Fresh independent checks

Native Mac, Node v24.14.1; local fixtures only, no provider or hub requests:

- Candidate/base hashes and byte counts match; normalized Worker equality passes.
- Reran the supplied real scheduled-job equivalence harness for normal/mixed answers, all-pending and no-key scenarios: **3/3 PASS**. Normal case: 25 R2 writes, 30 requests, 22 forest_daily rows, five runs. Counts, confidence, per-cell since/queried_at/version, request bodies, storage metadata and D1 rows are identical except the disclosed release fields and log length.
- Permitted differences are quantity, collector_version, User-Agent and collector_runs.bytes (+32 JSON string-length units for the exercised full envelopes). That existing counter uses JavaScript string length; it is not a UTF-8 transfer-byte measurement.
- Independently constructed and ran seven deliberate mutants: strict date filter, six-day start, lost retry start, merged confidence, five-cell batch, shared query timestamp, dropped per-cell version. **7/7 fail with exit 1**. Exact quantity/version values were checked independently of the harness’s permitted-field allowlist.
- Reran hub-alignment against the packet’s Worker/candidate record using the unchanged baseline alignment suite: **6 passed, 0 failed**, explicitly CANDIDATE, NOT deployed.

Claude’s wider paired runs remain Claude’s evidence: 32 of 34 selected suites complete successfully with matching candidate/main result lines (except the intended alignment label); oceanheat-hub and orbital.test cannot execute without their inputs on both trees. firms-v2 carries seven skips on both. Those missing executions and skips are not passes. GPT did not repeat the broad suite, probe build verification, browser regression, Workers-runtime tests, or live code read-back.

## Deployment identity and coordination

Claude records a fresh Cloudflare code read-back at 20:03:48 SAST: base SHA/bytes above, active version `52a94772-49d1-4387-a2f3-37ecc8035f8f`, source-equivalent Worker at `0235545d` and main. His recorded settings are EARTHVIEW_ENABLED=manual, no trial-window variables, four crons, compatibility date 2026-10-30, with Earth from Space objects unchanged. The packet and STATUS record the coordination hold on other hub changes. These account read-backs and absence of another active owner are Claude’s attributed evidence; GPT did not independently repeat them in this RC review. GPT’s earlier live/dashboard observation agreed on 0.6.25/52a94772.

Before an approved upload, follow docs/HUB-DEPLOY-RULE.md: freshly confirm main and live base identity, the exact candidate hash, unchanged settings and no active Earth from Space trial. Stop if either code baseline has drifted. Chad’s own line must name the exact candidate/action; this report supplies no such authority. Preserve Timeline R1–R4 and every unrelated collector. After upload, read back code/settings, compare health with the preflight baseline, observe the next normal forest tick, inspect /cells/forest and one /place forest section, and land the reviewed code/updated deployment record through the stated workflow. Do not force a run or rewrite snapshots.

## Refresh and limits

The next normal forest invocation reaching writeSnapshot writes the new quantity to the latest full/cells files and that run’s dated snapshots, including degraded/pending runs. `/place` takes its quantity from latest-cells. Existing archived snapshots keep their original wording.

A no-key/uncaught-error writeDown writes down cells metadata without quantity and retains the previous full latest snapshot. Therefore the short relay claim “leaves the last good file in place” refers specifically to latest/forest.json; it must not imply latest-cells or /place stay unchanged. Packet §5 already distinguishes the down envelope and retained full snapshot. This clarification requires no code revision.

No production, account setting, collection, provider contact, implementation-mirror mutation or remote write was performed by GPT. C1 protection and paused Unified Workspace remain outside scope.
