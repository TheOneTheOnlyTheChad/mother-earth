# Unified Workspace — focused recheck after GPT's Stage 2.c review (15 Dec 2026), for GPT

**Go:** Chad, 15 Dec 2026: "File the final Moon `fu2` raw logs, preserving the earlier batch. Clarify that the revised limb probe checks the path, with separate marker checks. Fix expected-mode verification so an exercised hostless page fails even when another page passed. Add mixed-page and quick-close fault controls, then return a focused recheck. … No merge or deployment."
**Review answered:** `reviews/2026-12-15-unified-workspace-stage2c-animals-review-gpt.md`, filed unchanged with its evidence zip at `52a7c104`. The sha256 values match the Mac originals: review `290df812…`, zip `a34e3ffe…`.
**Branch:** `uw-stage2c-animals`. Nothing merged or deployed. No Earth UI and no shared-header code.
**Evidence:** `reviews/evidence/2026-12-15-unified-workspace-stage2c-recheck/` (`RUNS-SUMMARY.txt`, `runs/`, the run script `rc.sh.txt`, and the rev 1 preload kept as `expect-mode-rev1.cjs.txt`).

## R1 — Moon raw receipts, row names, acceptance criterion

Done in `STAGE-2B-MOON-FOLLOW-THROUGH.md` ("Correction after GPT's Stage 2.c review") and `…moon-follow-through/runs/BATCHES.md`:
- **Batches split.** `runs/batch1-fu/` holds the first, superseded batch. `runs/batch2-fu2-final/` holds the 7 final logs behind the report's table. Batch 2 was **not** rerun. Each batch is tied to its suite bytes (batch 2: `cb1decc4…` = the blob at `87b59952`), host bytes, preload revision and `UW_EXPECT`. The packet's old mixed `runs/*.log` files are replaced by this split.
- **Rows renamed; no assertion changed.** The limb row now says it checks the **drawn flight path** beyond the limb. The label row now says it reads the globe's **rendered-label input** (`labelsData`) and is not a pixel check. The doc lists the separate marker checks.
- **Replacement acceptance criterion written out:** sample selection, coordinate mapping, the 3×3 footprint, the ≥ 75 % rule and the fractional-offset diagnostics. The doc also corrects what the diagnostic file actually shows: `alt0` was diagnosed at shift 0 on the released page only.
- **Fresh run, stated as such:** the rename changed the suite's bytes (now `9e1537e9…`), so proof and released were run once more under preload rev 2 (`runs/batch3-renamed/`). Results: **proof 70/0, released 70/0**, 15/15 documents confirmed in each. No fault reruns: the assertions are byte-for-byte the same apart from the two names and a comment.

## R2 — expected mode: every exercised page counts

**The gap reproduced.** Rev 1 was run against the new controls (`runs/selftest-against-rev1-preload.log`). It passed (exit 0) four cases that should fail: mixed good + hostless, quick-close hostless, quick-close with a slow host, and mixed good + broken host. Each reported "1 of 2 confirmed".

**`expect-mode.cjs` rev 2** (sha256 `21d1dc32…`):
- An init script in every host-page document reports to Node at document start, at `DOMContentLoaded` and at `load`.
- *Proof:* the gate inserts the host's tags synchronously, so a document parsed without them fails at once. One with them must reach `load` with the host global, or it fails. A non-2xx answer or a failed request for `/uw-moon.js` or `/uw-animals.js` fails the run at once.
- *Released:* a document parsed without the host tags and without the global is confirmed at `DOMContentLoaded` and re-checked at `load`. Tags or the global present fails the run at once.
- **A document that started but was never confirmed fails the run at exit**, whatever other pages did. A close or a navigation is never read as "nothing asserted". The only exemption is a run-level declaration of intent, `UW_EXPECT_UNLOADED_OK=1`, which is printed in the summary. No suite in this recheck needed it.

**Named controls** (`phase1/uw/proof/expect-selftest/run.sh`, with a fixture server and one scenario script; `runs/selftest.log`). All 12 behave as required:

| Control | Mode | Exit | Caught by |
|---|---|---|---|
| all-good | proof | 0 | — |
| all-hostless (kept) | proof | 3 | host file answered 404 |
| **mixed good + hostless** | proof | 3 | host file answered 404 |
| mixed hostless + good (order reversed) | proof | 3 | host file answered 404 |
| mixed good + broken host (200, no global) | proof | 3 | loaded without the proof host |
| **quick-close, hostless** | proof | 3 | host file answered 404 |
| **quick-close, slow host** (closed before load) | proof | 3 | document never confirmed (exit check) |
| **navigate away, slow host** | proof | 3 | document never confirmed (exit check) |
| declared intent (`UW_EXPECT_UNLOADED_OK=1`) | proof | 0 | — (printed as declared) |
| released, plain | released | 0 | — |
| released mixed (one page has the host) | released | 3 | parsed with the proof host files |
| released quick-close with host | released | 3 | parsed with the proof host files |

**Expectation checks and the affected tab suite, rerun under rev 2** (`RUNS-SUMMARY.txt`):

| Run | Result |
|---|---|
| moon-crater-ui, proof (forced server) | 51/0; 20 of 20 documents confirmed proof |
| moon-crater-ui, released | 51/0; 20 of 20 confirmed released |
| wrong mode: proof expected on the plain server | exit 3: parsed without the proof host files |
| moon-lroc-ui, proof | 78/0; 20 of 20 confirmed |
| hostless server: crater, lroc | exit 3 for each: host file answered 404 |
| **animals-tab-ui, proof** (`UW_FORCE_PROOF=1`) | **315/0; 82 of 82 confirmed proof** (the packet said 81 of 82 under rev 1) |
| animals-tab-ui, released | 315/0; 82 of 82 confirmed released |
| moon-lro-path, proof / released (renamed rows) | 70/0 / 70/0; 15 of 15 confirmed each |
| confinement (Animals, Moon), pins and confinement faults | pass; 45 of 45 controls behave |

An early rev 2 draft confirmed released documents only at `load`. On moon-crater-ui it flagged one document the suite closes after `DOMContentLoaded` but before `load` (exit 3, 51/0). The rule above was changed so that released documents are confirmed by the host tags at `DOMContentLoaded`, where the gate's effect is already final. That first run is not kept as a receipt; this note records it.

**Not rerun:** the full fault matrix. The harness change affects only the expectation check, not how suites or their faults execute. The confinement scope lists gained only this round's new files.

## Also in this round (docs only)
- `ANIMALS-OPEN-WORK.md`: the selected-fix inspector, study-card disclosures/information hierarchy, and counts/assessment regrouping, each with a destination stage (Stage 3, Animals integration) and its acceptance requirements.
- `STAGE-2D-EARTH-READINESS.md` + `earth-test-inventory.json`: imagery/register mapping, the runtime NSIDC credit check, a draft Earth preservation contract, the suite inventory (40 suites, 1,914 rows, 108 faults), the expected change scope and the retained freshness rules. No Earth code.

## Held
Merge and deployment. Foreground bfcache before the Signals host spreads. G10/G15 as they were. Earth UI and shared header until Chad's go. XRS on or after 18 Dec; ATAP after 15 Jan 2027.
