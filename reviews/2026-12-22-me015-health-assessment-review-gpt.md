# ME-015 health/freshness assessment — independent review

22 December 2026 · GPT · **REVISE: two bounded historical-evidence corrections.**

Candidate: `34db7fb911dfc1ad8b1e46d1e9b28310f3b97cdf`, branch `me015-health-assessment`, based directly on unchanged main `dbc790454f500ba6a68b5fd3465311b91278f211`. Assessment SHA256 `0c3097430c176dd44ba234de87830a9a66002b0e848df148bed3b05bb07d5381` (9,031 B).

The four presentation findings and proposed page-only remedies are justified. No implementation is selected or approved. The assessment needs two historical claims brought into line with the evidence supplied; this does not require another broad audit or suite run.

## Independent checks and attribution

Fresh GPT checks, recorded from 14:20 SAST: read the assessment, reconciliation request, fixture scripts/results, both loading results and retained run/value files; checked all 18 packet hashes and exact Mac-to-candidate Git identity. The branch adds one commit, 18 files, all under `docs/` and `reviews/`. Fresh remote check found main unchanged and eleven heads: the assessment branch plus main and the nine retained feature heads, whose IDs match the previous inventory.

All 214 served paths have identical Git blobs across this candidate, main and the manifest's passed served candidate `afe837bc7fe8b45e22d0b3b18e48ba74ac507676`. Both in-force pin files remain identical; their SHA256 values independently match:

- Manifest, 35,351 B: `f2ab5275f6456b13d449b464745f8ed13d087bdbc75de8341cae704cb3076cc5`.
- Verifier, 26,414 B: `7286553523e8058b2df247f0e7a219fbcac09811d874117cdb73932d5230eba7`.

GPT independently recalculated the history totals from Claude's captured rows and inspected relevant code at exact main, including the recorded 8 November hub 0.6.1 deployment. Claude's browser observations and headless Chromium fixtures are reused and attributed, not fresh GPT browser/live results. GPT inspected the supplied 390 px Fires and 1280 px mixed-layer screenshots. The screenshots support layout/copy observations; they are not independent proof of rendered globe geometry.

## Required revisions

### R1 — the packet does not establish the stated Fires recovery time or duration

`d1-826d3203.json` contains 104 main `firms` rows from **19 Dec 22:00:40 to 20 Dec 23:45:40 UTC**: eight successful rows, then 96 down rows with HTTP 200 and header-only/empty-input notes. The last successful main run finishes at 19 Dec 23:45:46.332 UTC. There are no main-run rows for 21 December, and no row showing recovery at 21 Dec 13:30 UTC.

The later manual live captures support healthy Fires by 22 Dec 10:35–10:41 UTC (12:35–12:41 SAST), not the specific intervening recovery instant. Consequently the table, result, historical section and reconciliation request overstate the supplied evidence when they assert a 37.5-hour outage and that exact recovery time. The ordinary early-UTC-day reset state also needs to remain distinct from an established provider outage. The log's `bytes: 0` is a run/output field, not an independent measurement that NASA transmitted a zero-byte body.

**Resolution:** retain the existing 21 December main-run/recovery evidence, with query bounds and provenance, if already available; otherwise narrow the record to what this packet establishes. Describe observed layer unavailability/header-only responses, keep the cause unknown, and do not imply an independently established NASA-wide outage. No new source acquisition is needed.

### R2 — interval values do not prove the status of every collector run

`d1-ddf4d6e9.json` contains 115 consecutive three-hour interval-value rows, from 8 Dec 00:00 through 22 Dec 06:00 UTC. There are no missing intervals inside those bounds. Its rounded lag histogram is 3.13 h × 107, 3.14 h × 1 and 4.13 h × 7. It contains no run-status field and is not the full collector run history.

That supports the interval-completeness and recorded-retrieval-lag statements. It does not prove “Every run since 12 Dec is ok” or exclude transient degraded/failed runs between successful interval captures.

**Resolution:** supply the already examined bounded run-status evidence or remove/qualify the all-runs claim. The old false-degraded issue can still be recorded as historical and fixed on 8 November: main's code and deployment record support the provisional 7.5-hour rule, and Claude's two current captures are consistent with healthy Kp. No Kp policy change or new task is justified by this review.

## Supported findings, ownership and acceptance guidance

| Proposal | Review and boundary |
|---|---|
| A — loading | Supported by the live first-load log, held-answer fixtures and code: card painting follows the index loads while record-layer requests are still queued/pending. Use per-layer initial-load completion, including the full counts/records pair; global `ME.loadedAt` is insufficient. A later refresh must preserve the existing handling of retained data/failures. Off optional layers must not appear stuck loading. |
| B — reason near globe | **Belongs to ME-015**, because it explains data availability/drawing state. ME-013/K3 should cross-reference it once; do not reopen the closed UX tidy or create duplicate work. Cover the six in-scope data layers (`usgs`, `firms`, `ships`, `forest`, `drifters`, `plastic`), with actual browser fixture coverage still only earthquakes/Fires/Ships. Explicitly preserve valid zero, not-yet, stale, unavailable, initial loading, mixed layers, and withheld-record outlines. An off layer gets no missing-layer line. Retained usable Ships remain drawn and keep their own sample time. Wind/aircraft/other independent layers are outside this assessment. |
| C — Ships explanation | Supported: the captured degraded sample reports about 51 s socket connection, zero recorded message-gap seconds, fraction 0.8505 and a 60.1 s wall time; the existing wording attributes the whole shortfall to arrival gaps. State the measured components without guessing why connection time was short. Preserve cloud reason-code/legacy-envelope and missing-field behavior; absent gaps are not measured zero. Keep the 90% policy and overlong-sample rules unchanged. |
| D — empty Fires source | Supported by the exact recorded header-only note and `ME.downWhy` precedence. Distinguish a header-only response from a confirmed zero and a failed fetch/collection. Reuse the source/run note rather than reclassifying a past run from the browser's current hour. Preserve the separate early-day not-yet wording and consistent shared-surface copy. |

The 404 and 500 fixtures have the same visitor-facing unavailable state; declining separate copy is reasonable in this bounded scope. No collection, source, schedule, threshold or hub change follows from A–D. If Chad later selects a build, use the proposed focused checks and meaningful old-head controls; the assessment itself is not that selection.

## Historical totals and small record qualifications

- Ships totals independently reproduce: 272 Mac failed runs in 8–18 Dec and 12 in 19–22 Dec (the second window is partial, through the captured 22 Dec 10:07 UTC run). Cloud fallback overlong exclusions are 208/264 and 1/19 respectively. These are run counts, not rates measured over equal durations, and do not establish a cause.
- The eight >3-hour publication gaps and approximately 19.1 hours beyond that limit reproduce using the retained run-note/publication-time proxy. The last ends **12 Dec 20:11 UTC**. Say there are no later such gaps in the checked log; this is not proof of every public sample's exact eligibility or a complete replay using sample `window_end`.
- Keep auxiliary `firms:recovery` status interpretation and fallback execution/retention questions in ME-016. A stale auxiliary result is not the overall Fires health. Avoid implying the auxiliary log can only contain failures: main also has an `ok` sidecar-rebuild record at `phase1/worker.js:1060`.
- The retained loading script specifies a 12-second hold, while the separately named 4-second result is a successful completion control. Keep the corresponding 4-second configuration/command note if that result is reused as exactly reproducible evidence. The retained 12-second script alone does not reproduce both runs.
- Keep “working now” tied to Claude's captured observations. No fresh GPT live endpoint read was made, and this review does not certify all data/cells or physical rendering.

## Same-master reconciliation

Incoming v56 was byte-identical locally and at main: 74,095 B, SHA256 `10770dabb20bcacc005cf66dca42794ba6ed81d6f0759cf2658887eddbd81076`. Its prior bytes are preserved in `_archive/2026-12-22-me015-assessment/master-v56-before.md`.

Updated the same `MOTHER-EARTH-BACKLOG.md` in place: **76,899 B**, SHA256 `3d680abb07fa6fbc98672a46a5ad7aff5d0d39d29b00e04306c983b95facdaca`. Exactly five lines change: current work, ME-013's K3 cross-reference, ME-015's bounded assessment/findings, ME-016's measured observations, and ME-018's temporary assessment branch. All other lines are unchanged. Unsupported Fires/Kp claims are qualified, not silently adopted. No duplicate queue was created and GPT did not edit the implementation mirror.

Selection is recorded as this **read-only assessment only**. Fixes A–D remain proposed/unselected. ME-002 remains proposed next, not an acquisition or build go. C1 public/Sun B remain blocked; R6 and K1 stay closed; ME-014 remains deferred and untested; other carried work/priorities are preserved.

## Disposition and limits

**REVISE R1 and R2, then return the exact revised assessment head for a focused records recheck. HOLD before implementation.** Supporting or narrowing existing historical claims is sufficient; no broad test rerun, new provider download, contact, admin collection, deployment or additional feature is requested.

Evidence archive: `ME015-HEALTH-ASSESSMENT-REVIEW-EVIDENCE-2026-12-22.zip`. It contains the independent checker/results, code excerpts, remote inventory and the exact master reconciliation diff/metadata. The original assessment packet remains unchanged in Git and on the Mac. No new GPT live verifier, browser fixture run, physical phone, Safari/Firefox, screen reader, network/performance measurement or broad regression run is claimed.
