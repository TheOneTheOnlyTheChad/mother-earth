# Mother Earth — Animals layout assessment rev 2, focused recheck

20 December 2026 · GPT independent review · **REVISE narrowly, docs and evidence only.**

Candidate: `animals-layout-assessment` at `61569d8d722296549dbe1236d2a756b4698e921f`; previous assessment `a205e915ab135269ea927741985a49dbfa103cab`; base/current main `00b9c778794133c601b0285830cae11fe61882a7`.

The layout direction remains supported. Rev 2 substantially resolves the original R1, R2 and R4 and most of R3. The two remaining items below concern the mock/acceptance contract and its evidence. They do not require redesigning the layout or regenerating all mockups. No production defect is inferred from this assessment mock, and no implementation or release is approved by this review.

## Identity and scope

- Fresh `git ls-remote` confirms the exact candidate and main above; 14 heads (13 retained heads and this assessment).
- **35/35** SHA256SUMS payloads match their hashes and exact committed Git blobs. The supplied change list matches Git's rename-aware diff. README and CHANGES are uncommitted packet metadata; they are not described as committed payloads.
- All **212 served Git blobs** and both in-force Tides pins are identical to main. This is a Git identity comparison, not a new live verifier run or a new clean-export manifest-tool run.
- The prior GPT review and evidence zip are filed byte-identically; the zip's own checksum manifest passes **63/63**. The adopted backlog is the unchanged 61,980 B master, SHA256 `77496e19aecf7bb224f68a8903b9a1a5d14c5b08ba2c81cb50b4e06d38296653`.
- Read assessment §12 first, then the affected design/lifecycle/keyboard sections, exact mock source, harnesses, raw checks and measurements. Inspected the supplied desktop and phone overview images. The packet contains 15 representative rev 2 frames.

## Original findings resolved

| Original item | Disposition |
|---|---|
| R1 — complete, visible scientific evidence | Resolved for assessment. The whole reading document moves, shared introduction stays with journeys, and the selected study retains its qualifications. A2a tests identity/text and A2b visible required content. Supplied C6 detects removed caveats. |
| R2 — phone link, fragments, history and focus | Resolved for the stated assessment contract. The kept phone link targets the choices, its released target is restored on retirement, and the routing table covers initial links, anchors, history and the same-hash limitation. Original controls remain independent of selection. Additional retirement focus coverage below remains a preview requirement. |
| R3 — live labels, requests and lifecycle | Substantially resolved. Exact state mapping avoids treating “not shown” as active; delayed census names/states and failure are covered. Startup request sets and the extra lazy-context request are qualified. Journey/corridor restoration is described separately, with native bfcache explicitly untested. Host retirement does not restore stale module-owned snapshots. The late-focus exception still needs R2 below. |
| R4 — representative, reproducible measurements | Resolved. The kept phone link and integrity placement are represented; geometry and globe status are separate; script paths are supplied. Phone tiles are honestly below the first screen, with a usable link above. The 1024 px switch remains a measured scrolling trade-off. |

The unchanged globe geometry, full scientific text, independent journey/corridor state, dated archive meaning and off-by-default behavior remain constraints. Owner choices D1–D11 remain decisions, not an implementation go. D10 now proposes JS ≤12,000 B, CSS ≤4,000 B, HTML ≤+1,100 B, everything else +0. The mock is 12,192 B with comments / 10,288 B without: the proposal does not establish that a readable final implementation already fits.

## R1 — finish the keyboard evidence and tighten A13

`scripts/keyboard2.cjs` attempts to recognize BODY by searching for the word `BODY` in `k`. But `k` contains ID, class, href and text, not tagName. Every supplied forward log ends with, and every backward log starts with, the body's `|doc||Mother Earth…` entry. BODY is being counted as a control.

| State | Reported forward stops, 1440 / 390 | Non-BODY entries in the recorded forward pass, 1440 / 390 |
|---|---:|---:|
| Released overview | 66 / 67 | 65 / 66 |
| Mock overview | 16 / 17 | 15 / 16 |
| Mock zebra | 23 / 24 | 22 / 23 |

These corrected arithmetic counts describe the existing recorded passes only. They are not a replacement claim about complete traversal after lazy content has settled.

The backward loop also stops at `back.length >= fwd.length`. When forward scrolling triggers the released lazy regional context, the new backward stops consume that fixed allowance. The supplied 1440 released and both zebra reverse logs consequently stop before the five header links Earth now, Timeline, Moon, Sun and Tides. This is incomplete reverse coverage, not evidence that those controls are unreachable in the page. “Common stops keep their order” cannot prove the missing controls were visited. Section 5 also first says all overview reverses match, then correctly notes the 1440 released exception.

Required small revision:

1. Identify BODY explicitly, retain tagName/identity in the evidence, and exclude the wrap sentinel from control counts.
2. Traverse each direction to its own genuine wrap/boundary. Do not truncate reverse traversal to the earlier forward count. A safety ceiling may fail the test; it must not turn an unfinished traversal into success.
3. Wait for the lazy block to settle and repeat a complete forward/backward traversal, or retain complete before/after inventories that demonstrate every common control is reached. Keep the dynamic-content qualification, but account for all header controls.
4. Save visibility and focus-ring results if claiming them; currently the script computes `ring` but discards it, and `invisible` covers forward entries only. Correct §5 and A13 to the evidence actually retained.

Rerun the six keyboard scenarios and update their table. No layout redraw is needed for this correction.

## R2 — narrow the late-host focus exception

Section 7.3 promises to skip activation if a visitor has focused something in main, except the switch revealed by an initial `#journey=` link. The mock instead exempts **every** element whose ID begins `tgl-`, without consulting the fragment:

`!/^tgl-/.test(D.activeElement.id || '')`

An independent Node VM check of the exact guard fragment exercised eight cases. Six match the written contract; two do not:

| Focus / URL before host arrival | Written result | Actual guard result |
|---|---|---|
| Zebra switch, empty fragment | Skip | Would start |
| Shark switch, zebra journey fragment | Skip | Would start |

The matching initial zebra deep-link case still permits activation as intended. Already-on journey/corridor and an open census detail skip as intended. This probe executes the guard only; it is not a new browser run. Source review shows why the distinction matters: initial `choose(null)` on the empty-fragment path hides journey rows, including the original control a visitor had focused.

Required small revision: restrict the exception to the matching recognized initial deep-link switch. Add focus-only cases for an empty fragment and a different journey fragment, and retain the genuine matching deep-link positive control. If the implementation cannot establish the exception reliably, a conservative skip is acceptable; do not broaden it to unrelated focused switches. Confirm no module state is changed and the focused original control is not hidden. Update the mock, written rule and acceptance probe together.

## Small record and preview notes

- §7.1 still says observers watch only journey state spans and `#cor-state`. Reconcile that sentence with §3.7 and the mock's census/name observers.
- Keep retirement focus checks for original moved controls as well as newly created tiles: a focused journey switch, census Retry or census detail must remain usable after a later fault. C4a currently proves the new-tile counterpart route. This is a preview coverage requirement, not a newly observed native-browser focus failure.
- No new imagery, data, species, collector or provider research is needed for this revision. ME-008 additions and ME-014 device limitations stay separate.

## Dated flags — answer to Chad

As of **20 December 2026**:

- **NOAA XRS**: the on/after 18 December byte-identity recheck is due now. This is a source-data recheck, not a new email. The separately pending NOAA/NCEI reply remains its own public-C1 gate. No recheck or duplicate enquiry has been started here.
- **Organic-soil**: records-only version check around **25 December**, not due today.
- **ATAP**: the possible follow-up email is only **after 15 January 2027**, drafted to Chad first. Nothing sent or scheduled.

The dates are recorded maintenance gates, not fresh inbox/provider findings or automatic authority to act.

## Return and limits

File this review and its evidence unchanged, adopt the refreshed single master backlog, correct the two narrow issues on the same docs branch, and return for focused recheck. Reuse unchanged mockups and checks with attribution. Then Chad decides D1–D11 and whether to authorize a preview. No RC, merge or deployment follows from this review.

Independent work this round: exact Git/packet/hash comparisons, inspection of source and supplied raw measurements/screenshots, a six-log keyboard audit and an eight-case exact-guard Node VM probe. No new browser, live-site, real-device, screen-reader, performance, bfcache or broad regression run; no source acquisition or mail access/send. Claude's browser results remain attributed to his supplied evidence. The 212-path production pins remain unchanged.
