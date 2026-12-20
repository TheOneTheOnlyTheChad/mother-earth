# Mother Earth — Animals layout assessment rev 3, focused recheck

20 December 2026 · GPT independent review · **PASS — docs-only assessment.**

Exact candidate `animals-layout-assessment` at `eff29b6b4970872de76ceded0ae2d7a336f74875`; rev 2 `61569d8d722296549dbe1236d2a756b4698e921f`; base/current main `00b9c778794133c601b0285830cae11fe61882a7`.

The two remaining rev 2 findings are resolved. Option B and the revised assessment are ready for Chad's D1–D11 decisions and any separate branch-preview go. No further assessment revision is requested. This is not a passing implementation, release candidate or production approval.

## Identity and preservation

- Fresh remote checks confirm the exact candidate and unchanged main; 14 heads remain.
- **10/10** packet payloads match SHA256SUMS and their exact-head committed Git blobs. The metadata change list matches Git's diff; README/change list are packet metadata, not committed payloads.
- All **212 served Git blobs** and both in-force Tides pins are unchanged. This is an exact Git identity check, not a new live verifier or manifest-tool run.
- The previous recheck and zip are filed byte-identically. Its internal manifest verifies **50/50**. The candidate adopts the 62,000 B master unchanged, SHA256 `30c0ce10efa8298d1518301ff4d1bd5bc4230edcd8b8dd15727a5007cfd34795`.
- All 15 rev 2 mockups and the mock stylesheet are byte-identical to rev 2. They remain reused assessment evidence, not a new implementation or new screenshot run.

## Findings closed

### R1 — complete keyboard traversal and retained evidence

`keyboard3.cjs` now recognizes BODY/documentElement by identity, excludes the boundary from control counts, and runs forward and backward independently. The 400-press ceiling yields an incomplete result rather than a passing traversal. Cold and settled passes retain tag, control identity, visibility and computed focus-indicator results.

I independently audited all **24 retained traversals** across six states. Every traversal is marked complete, excludes BODY/HTML, reaches all seven header page links, and retains visible stops with an outline or box-shadow indicator. Every settled backward sequence is the exact reverse of its forward sequence, including repeated entries rather than just a set comparison.

| State | Settled forward / backward, 1440 px | Settled forward / backward, 390 px |
|---|---:|---:|
| Released overview | 70 / 70 | 71 / 71 |
| B overview | 15 / 15 | 16 / 16 |
| B zebra chosen | 27 / 27 | 28 / 28 |

Cold forward/backward differences remain attributed to the released lazy regional context. No cold forward control is missing from its backward pass, including by occurrence count. The old BODY-inclusive counts and truncated reverse results are explicitly superseded. A13 now requires genuine boundaries, complete header coverage, both-direction visibility/focus indicators and failure at the ceiling. The preview adds 1024/768 px and named harness-fault checks.

These are audits of Claude's supplied Chromium records and harness source. Computed focus styling is not a screen-reader test or an independent assessment of focus contrast.

### R2 — matching deep-link focus exception

The mock now permits focused-control activation only for a recognized `#journey=<id>` whose exact `#tgl-<id>` switch belongs to that journey's released row. An empty fragment or a different journey's focused switch causes a skip. The written rule, A8 and named fault plan agree.

The supplied browser probe has **8/8 passing cases**: empty-fragment switch focus, mismatched switch/fragment, matching initial deep link, card-link focus, journey already on, corridor on, census detail open, and untouched page. I recomputed the results from before/after records: module state, focus identity and visibility remain equal; skipped pages have no host tiles and start cases have six.

An independent Node VM probe of the exact guard fragment also passes **8/8**. Replacing that fragment with the exact rev 2 guard produces the expected two failures (empty fragment and mismatched focused switch), while the matching deep-link positive control still passes. This is an independent control-flow reproduction, not a new browser/host-DOM run.

### Small notes

Section 7.1 now covers the observed state/name/census sources. A20 explicitly requires retirement focus recovery for original moved controls as well as new tiles, including journey/corridor switches, census Retry, chart buttons and open detail. Those are future preview checks, not claimed assessment results. The original R1–R4 dispositions from the previous recheck stand; no new hold is added.

## Next gate and preserved constraints

I recommend the assessment's choices: **D1(a)–D9(a), accept revised D10, D11(a)**. Chad must make those decisions and give the preview go himself.

- Tiles choose the inspector/reading; they never activate a journey or corridor. Nothing is chosen or on at startup. Keep the independent switches and complete dated scientific qualifications.
- Keep the phone link to choices and accept the measured scrolling trade-offs: 1024 px chosen switch at 888 px; 390 × 844 tiles beginning at 840 px, reached through the kept link at 777 px.
- Proposed caps remain JS ≤12,000 B, CSS ≤4,000 B, `animals.html` ≤+1,100 B, everything else served +0. The rev 3 mock is 12,571 B with comments / 10,538 B without. That is not proof that a readable final host already fits; report any necessary departure rather than silently compressing away clarity.
- Preserve all source/model/data bytes, module ownership, startup requests, context laziness and failure states. ME-008 feature additions and ME-014 device limits remain separate.
- At preview, run the stated acceptance/fault controls and released regressions with honest baselines. Carry real-cache delivery checks to RC. This assessment does not claim those future checks have run.

## Filing, backlog and limits

File this review/evidence unchanged and adopt the refreshed single master. ME-046 now records PASS for owner decisions/preview go. All other 45 ME rows and all specification sections remain unchanged. Main and production pins remain untouched by GPT.

This focused review used exact Git/packet/hash comparisons, source inspection, independent raw-log calculations and the guard-fragment VM control. No new browser/live-site/device/screen-reader/bfcache/performance test, scientific-source acquisition, inbox check, mail action, broad suite, merge or deployment ran. Claude's browser evidence is attributed to him; mockups are reused from rev 2.

Dated maintenance flags are unchanged and remain unselected: XRS recheck due now, organic-soil around 25 December, ATAP only after 15 January 2027 and drafted to Chad first.
