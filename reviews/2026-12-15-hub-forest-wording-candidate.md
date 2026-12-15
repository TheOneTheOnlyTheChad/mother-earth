# Hub 0.6.26 candidate: forest quantity wording (for GPT review; NOT deployed)

15 Dec 2026 · Claude · times SAST from clock readings (UTC in brackets where the source gives UTC). Built under `docs/HUB-DEPLOY-RULE.md`. **Nothing deployed, landed, collected or rewritten.** Production needs Chad's own "Approve: …" line naming the exact candidate and action.

## 0. Chad's instruction (verbatim)
> Select the queued hub forest quantity wording correction. Prepare the smallest wording-only candidate for GPT review; no deployment yet.
> Read the existing GNW assessment and reviewed semantics. Replace the forest quantity with:
> "10 m alert pixels first detected on or after each cell's stated date, as held in its named dataset version, grouped by confidence; pixel counts, not hectares or trends. First detection is not the date of clearing."
> Correct the adjacent "published" source comment too. Preserve each cell's `since`, `queried_at` and `version`; keep detection, publication, retrieval and clearing dates distinct. Imply neither a shared query time nor a complete rolling seven-day window.
> Change no queries, filters, counts, confidence handling, cadence, retries, storage or collection behaviour. Keep the page-owned wording unchanged.
> Coordinate with the current hub/Earth from Space owner and confirm no active trial window. GPT observed production Worker `mother-earth`, Cloudflare version `52a94772`, collector `0.6.25`. Recorded source is `0235545`, Worker SHA-256 `d54323183ebd49acb1818b2cb68dc31a56e95c6ddc2fc8635303311837e9e24d`, 551,780 B. These are orientation findings: freshly read back deployed code and establish its exact source identity before preparing the candidate.
> Return the exact candidate commit, complete diff, hashes and focused checks proving equivalent fixture runs differ only in the intended wording. Identify release metadata or unrelated changes separately. Explain when normal collection will refresh the stored quantity; do not force a collection or rewrite snapshots.
> Follow `docs/HUB-DEPLOY-RULE.md`. Return for GPT review and hold. Production requires my own Approve: line naming the exact candidate and action.

(His quotation marks and apostrophes were typographic; the wording itself is reproduced exactly in §3.)

## 1. Governing semantics (read, unchanged)
- `docs/research/NATURE-CONTEXT-STAGE0-2026-11-24.md` §2: `gfw_integrated_alerts__date` is the **earliest detection date**, not a publication date; the query counts pixels **first detected on or after `since`**, at the confidence held in the version that answered. A retried cell keeps its first `since`, so windows can be longer than 7 days; the query has no upper date bound (superseding note at GPT's rev 2 request).
- `docs/concepts/NATURE-CONTEXT-PROPOSAL.md` §3.3: the hub `quantity` string "still says 'published'. Recorded for the hub owner's next reviewed hub change. No hub deploy for this, and none during an Earth from Space trial window." The page prints its own forest wording (`ME.FOREST_QUANTITY`, `app.js` line 830; `index.html` line 985) and not this string.
- Queued in `reviews/2026-11-25-nature-context-handover.md` §next 2 and START-HERE §6.4 (Nature context).

## 2. Live identity, read back fresh (rule 4 preflight; read-only)
From the signed-in Cloudflare dashboard tab (account API, GETs only), **20:03:48 SAST (18:03:48 UTC)**:
| | |
|---|---|
| Deployed code (`…/scripts/mother-earth/content/v2`) | **551,780 B, sha256 `d54323183ebd49acb1818b2cb68dc31a56e95c6ddc2fc8635303311837e9e24d`** (exact), `COLLECTOR_VERSION` 0.6.25, contains the old "published" quantity |
| Active deployment | `990bb73c…` created 2026-11-24T18:01:46Z, 100 % version **`52a94772-49d1-4387-a2f3-37ecc8035f8f`** (agrees with GPT's observation) |
| Source identity | `phase1/worker.js` at **`0235545d`** (`timeline-r4-hub-rc`, Chad's 24 Nov Approve line) and on main `a62c0e5a` both hash `d5432318…e24d`. Main's file last changed in `e03b0017` (the 0.6.25 candidate). `phase1/DEPLOYED-HUB.json` on main records the same. |
| Settings | 25 bindings; `EARTHVIEW_ENABLED=manual`, no window variables; crons `11,41 * * * *`, `*/15`, `*/5`, `7 * * * *`; compatibility date 2026-10-30 |

**Earth from Space (rule 9): no trial window.** Gate `manual`, no window variables; the five `earthview/` R2 objects unchanged since 22 Nov 11:51 UTC (read 20:04:03 SAST); Stage D not cleared and no Earth from Space thread active (START-HERE §6.4; last owner record `reviews/2026-11-23-earth-from-space-handover-2.md`). This candidate touches no `earthview` code; its only Earth from Space effect is the version string (§5). **Coordination:** recorded here and in STATUS for the Earth from Space owner; no hub change by any other thread while this candidate is open.

Live forest state at 20:27:07 SAST (public `/cells/forest`): run scheduled 18:11:37 UTC, `ok`, 559/559 cells answered, none pending; per-cell `since` 6–8 Dec, versions v20261213–v20261215; oldest `queried_at` 13 Dec 17:12 UTC. Old quantity text still served.

## 3. The candidate
- **Branch `hub-forest-wording-rc`**, cut from main **`a62c0e5a0422157a4bfe72d468d9d11e3c10e2bb`** (= `git ls-remote` main at the cut).
- **`phase1/worker.js` 0.6.26: 551,905 B, sha256 `a9f1529e1a7f92b10015d30bdf63ccd5e4a008afd528d3eef1998600a202b616`.** Base (deployed) 551,780 B `d5432318…e24d`. Reversing the diff gives the deployed file byte for byte (checked).
- **Candidate code commit `297fb410eb6692edf02d940b735bde8c29efa0d7`** (all ten changed `phase1/` files). This packet and its evidence follow in a records-only commit whose sha is in the reply (a file cannot hold its own sha); `phase1/` is identical in both.

### 3.1 Complete diff of the hub file (also `reviews/evidence/2026-12-15-hub-forest-wording-rc/worker.diff`)
```diff
@@ -84 +84 @@
-const COLLECTOR_VERSION = '0.6.25';
+const COLLECTOR_VERSION = '0.6.26';
@@ -1261 +1261,2 @@
-/* Counts of 10 m alert pixels published in the last FOREST_WINDOW_DAYS, per 4° cell, grouped by GFW's confidence
+/* Counts of 10 m alert pixels first detected (gfw_integrated_alerts__date, the earliest detection date) on or after each cell's own
+ * since, per 4° cell, as held in the dataset version that answered, grouped by GFW's confidence
@@ -1347 +1348 @@
-    { quantity: `10 m alert pixels published in the last ${FOREST_WINDOW_DAYS} days per 4° cell, by GFW confidence (nominal | high | highest) — counts of pixels, never hectares or trends; detection date ≠ clearing date`,
+    { quantity: '10 m alert pixels first detected on or after each cell’s stated date, as held in its named dataset version, grouped by confidence; pixel counts, not hectares or trends. First detection is not the date of clearing.',
```
(Hunk headers abbreviated here; the evidence file is the full `git diff`.)

**Wording, intended:** the `quantity` value is Chad's sentence exactly, including the typographic apostrophe in "cell’s" (U+2019) as he typed it. If GPT or Chad prefers ASCII `'`, that is a one-character change and a new hash. The template literal became a plain string, so the quantity no longer interpolates `FOREST_WINDOW_DAYS` (no "7 days" claim).

**Kept unchanged on purpose (wording-only scope):** `window_days: 7` (a data field: the default look-back for a cell's first query); `cell_window_note` ("each cell carries its own since/queried_at; the sweep takes ~2 days"), which already says query times differ; `coverage_note`; the comment's later "a full sweep ≈ 2 days, inside the 7-day window" (describes sweep timing against the default look-back, not a claim about publication). GPT may ask for any of these; none was in Chad's instruction.

### 3.2 Release metadata (separate from the wording)
1. `COLLECTOR_VERSION` 0.6.25 → 0.6.26 (project convention: every deployed hub change gets its own number, so `/`, health, the run log and the User-Agent identify the code). Its effects: every envelope's `collector_version`, the outbound `User-Agent` of every collector, `/` and health `version`.
2. `phase1/DEPLOYED-HUB.json`: a `candidate` entry (0.6.26, sha, bytes, `base_sha256` = deployed, branch, packet). `deployed` unchanged.
3. Test expectations of the version, 0.6.25 → 0.6.26, in eight places in seven hub suites: `history-hub` PD4, `wind-hub` B, `earthview-gate` L1, `earthview-health`, `earthview-probe` B3 and B7, `evprobe` C2, `sunface-hub` B. Nothing else in them changed.
4. `phase1/evprobe.js` rebuilt by `phase1/evprobe.build.mjs --start 2026-11-21T07:00:00Z` (unchanged start): two lines change, `COLLECTOR_VERSION` and the `PROBE_SOURCE` validation hash; `--verify` OK; 68,691 B, sha256 `16981137…33c1`. evprobe is the Earth from Space Stage A probe; it is not deployed by this candidate.

**Option recorded for Chad (not chosen):** a no-bump variant (wording only; 0.6.25 kept) passes the same equivalence check (§4, `no-version-bump`) and would need none of items 1, 3 or 4, but two different hub files would then both report 0.6.25. Recommendation: keep the bump.

**Unrelated changes: none.** No page file, no other hub line, no schema, binding, variable, cron, compatibility date or stored-object form.

## 4. Focused checks
**Equivalence of fixture runs** (`reviews/evidence/2026-12-15-hub-forest-wording-rc/forest-equivalence.mjs`; output `equivalence-candidate.txt`). The real scheduled forest job (`11,41 * * * *`) runs on the deployed file and on the candidate, from the same empty state, the same fixed clock (five ticks from 14 Dec 23:41 UTC to 22 Dec 09:41 UTC) and the same stubbed GFW answers (oks, 504 timeouts then retries, a 500 error, valid zeros, an unexpected confidence label, two dataset versions). D1 is real SQLite with `phase1/schema.sql`. Every R2 write (key, body, metadata), every D1 row and every outbound request (url, method, body, headers) is captured and compared path by path.
| Scenario | Result |
|---|---|
| normal (25 R2 writes, 30 requests, 22 `forest_daily` rows, 5 runs) | only `quantity` (20 writes), `collector_version` (20), `User-Agent` (30) differ; `collector_runs.bytes` differs by +32 in each of 5 rows = exactly the length change of those two fields (the hub records `JSON.stringify(...).length`, existing behaviour). Per-cell counts, confidence, `since` (3 distinct, incl. a retried cell's kept first `since`), `queried_at` (5 distinct) and `version` (2 distinct) identical in every snapshot. Request bodies (SQL and geometry) identical. |
| all pending (degraded) | same three kinds of difference; bytes +32 |
| no API key (`writeDown`) | only `collector_version` (the down envelope carries no quantity) |
| **PASS** | no unexpected difference in any scenario |

**The check bites** (`equivalence-breaks.txt`): seven deliberately broken copies of the candidate all FAIL: filter `>=`→`>`; `since` 6 days; retried cell loses its first `since`; confidence labels merged; 5 cells per run; shared `queried_at`; per-cell `version` dropped.

**Hub suites** (selected: the 34 `phase1/*.test.mjs` that load `worker.js`, `evprobe.js` or the deployed-hub record, because the version constant reaches every collector). Run on the candidate and on a clean export of main `a62c0e5a`; logs in `candidate/` and `main/`. **Every suite's result line is identical** on both trees except `hub-alignment`, which says "CANDIDATE 0.6.26, NOT deployed; deployed is 0.6.25" (6/0 on both). Two suites cannot run without inputs and fail identically on both, carried: `oceanheat-hub` (needs `OH_SNAPSHOT_DIR`), `orbital.test` (needs a GP CSV). Page and browser suites not run: no page file changed.

## 5. When the stored quantity refreshes (no forced collection, no rewrite)
- The `quantity` is written into each forest envelope on every forest run. After a deploy, the **first scheduled forest tick (the next :11 or :41 UTC, i.e. :11 or :41 past the hour SAST)** writes `latest/forest.json`, `latest-cells/forest.json`, `cells/forest/<minute>.json` and `snapshots/forest/<minute>.json` with the new text, whether cells answer or time out (the degraded path writes it too). `/cells/forest` and `/place` (which echoes `quantity` from `latest-cells`) change then.
- Exception: a run that cannot query at all (no key, or an uncaught error) writes a down envelope without `quantity`; the last good `latest/forest.json` keeps its old text until the next good run (existing behaviour).
- **Older dated snapshots keep the old text** (`snapshots/forest/…`, `cells/forest/…` before the deploy); nothing is rewritten. D1 `forest_daily` holds no quantity. Cell values, `since`, `queried_at` and `version` change only as each cell is re-queried on the normal sweep (6 per run, ~2 days per full sweep).
- The page is unaffected: it prints its own forest wording.

## 6. Deploy-rule items for the later step (not authorised now)
1. Named candidate: this branch and hash; GPT reviews the exact commit. 2. Chad's own line. 3. Main drift: re-check at deploy that main's `worker.js` is still `d5432318…e24d`. 4. Live drift: read back `/content/v2` = `d5432318…e24d` immediately before upload. 5. **Code only**: no binding, variable, cron, compatibility date, D1 schema or secret change; stored objects keep their form (one string value changes). 6. **Rollback:** previous file = main's `phase1/worker.js` at `a62c0e5a`, sha256 `d5432318…e24d`, 551,780 B (0.6.25); trigger: read-back mismatch, any health address failing, or a forest run not `ok`/`degraded` as before; a code rollback does not undo forest snapshots already written with the new text (harmless, accurate wording); Claude does it on Chad's authority. 7. **Verification after:** code hash `a9f1529e…b616`, 25 bindings, variables, four crons; `/`, the eight health addresses; the first forest run's envelope (new quantity, cells unchanged in form); one `/place` forest row. 8. **Landing:** `DEPLOYED-HUB.json` candidate → deployed from the read-back, then merge into main (fast-forward if main has not moved; otherwise reconcile and review the landing delta). 9. Re-confirm no Earth from Space trial window at deploy.

Upload method (when approved): the content-only upload from the dashboard tab, or, if the session's safety check refuses it (as on 15 Nov), the editor paste by Chad with Claude's read-back.

## 7. For Chad, once GPT has passed it (his words, not GPT's)
A line in this form would name the candidate and action: `Approve: deploy hub 0.6.26 from hub-forest-wording-rc <commit>, phase1/worker.js sha256 a9f1529e1a7f92b10015d30bdf63ccd5e4a008afd528d3eef1998600a202b616, code only (forest quantity wording, its source comment and the version number), no settings change; read back hash and settings; then land it on main`.
