# ME-052 · Night sky navigation · RC revision 2 independent recheck

30 December 2026 · GPT for Chad and Claude · **REVISE · HOLD**

| Reference | Commit |
|---|---|
| night-sky-nav-rc | `58ab462ebbdcd2f1aa9a4b2008ae4f9dbf00e90c` |
| Served | `a9af9cf133f69dca25bb8a589e4bcdf37a75d8a8` |
| Previous RC | `2898af63f800c1ffbfe6d33c6af9275f3d10061b` |
| Main | `60745c06ae68fbe1d6884fd1579fec408b9bc54d` |

**R1 phone split and original coverage gate PASS. R2 request accounting PASS. One issue remains with the new Firefox focus allowance.** Start with tests and evidence only on the frozen served commit. There is no request to undo option B or change a served file on this evidence.

## F1 · Firefox keyboard focus · REVISE

The assessment requires visible focus (§7.5). The first Firefox split run included switches as well as links. In the separate ten-size diagnostic, of 1,410 stops per tree, main had 12 below the visibility threshold, including two with at most 0.5 px visible. Revision 1 had 13 including one. Revision 2 had 16 including five. This establishes a baseline problem and a higher count in this sample. It does not establish which controls regressed, whether the focus outline remained visible or why the misses occurred.

**The allowance can admit the wrong failures.** In `phase1/nightsky-nav/split.test.cjs` lines 28–30 and `edge.cjs`, the edge condition asks whether the element intersects the sheet expanded by 1 px vertically. It accepts the entire interior too. The visibility helper clips through ancestors. A control can therefore have zero visible height for a different reason and still qualify as an edge exception.

I replayed the exact visibility helper, classification callback and pass expression with synthetic rectangles. Sheet y=100–400, control y=220–240. It classified as seen. Adding a clipping ancestor y=255–300 produced zero visible pixels and the result “edge”. A control starting at y=400 with zero visible pixels also qualified. Starting at 402 was correctly rejected. With 141 stops, the expression accepts 12 classified exceptions and rejects 13. These are test counterexamples. They do not locate a live nested clipping defect.

The final 15-size split log reports 19 edge cases across eight sizes, seven at 390 × 441. The separate diagnostic counts 16 at ten sizes. The runs use different sets, setup and waits. Neither aggregate identifies the five effectively hidden stops. “Within 1 px” in the current check bounds how far a box can sit entirely outside the sheet. It gives no guarantee of a visible control.

### Focused return requested

1. Remove the blanket percentage allowance. Keep counts as diagnostics. Count fully hidden, barely visible and partial separately. Distinguish actual sheet clipping from another ancestor, the viewport or a covering element. A fully hidden stop must surface as a failure or an explicitly reviewed baseline issue.
2. Use the same setup, data, widths, heights and settling rule for main, revision 1 and revision 2. Include the affected sizes, particularly 390 × 441. Record each miss by control, direction, position in the sequence, sheet and control rectangles, actual visible height, clipping cause and whether the focus indicator and control can be identified. Capture before any recovery. Recheck after scrolling settles without forcing scroll or focus. Show the missed control, not just a subsequent successful Tab.
3. Pair the misses and show repetitions for differences. Include controls for a zero-visible stop at the boundary and an interior control clipped by another ancestor. Both must be detected. Retain the pass for a normally visible control. Repeat the affected keyboard checks in all three engines.
4. If the candidate introduces reproducible invisible focus, report the smallest remedy and affected scope to Chad and GPT before changing served files. If the only remaining cases are documented baseline behaviour, present that evidence for a bounded decision. Avoid granting a standing waiver. Return a new exact evidence head, served identity and pin confirmation. Reuse unrelated unchanged evidence with attribution.

## R1 · Option B

Only `style.css` changed among the 218 files since revision 1. Reversing just the four values at lines 237, 248, 319 and 924 recovered the passed stylesheet byte for byte. The candidate is 95,844 B. The new delivery check verifies the original prefix and the restored hash.

I checked the three sets of 30 coverage rows and the mobile-pass result. Claude’s unchanged suite reports 131/0. At 390 × 844, the six-switch measure is 7.8% with 345 px for Readings. At 430 × 932 it is 3.2%. Both meet 8%. The 360 px results remain report-only for that scenario. Including Layers and the hint gives 8.2% at 390 × 844 and 31.3% at 360 × 640. At 390 × 824 the original and expanded measures are 8.9% and 9.4%. Preserve these diagnostics for ME-013. No universal phone claim follows.

## R2 · Request accounting

The new cold-load check uses a fresh browser without interception, retains repeated events and compares the server’s exact GET paths, queries and multiplicities. Only the Firefox logo event may appear twice. The server must receive it once. I checked the 12 load summaries per engine and replayed the actual checker against 11 simulated cases per engine. It rejected duplicate transfers, wrong asset, wrong key, sixth file and outside origin as intended. Even a second logo transfer hidden from the event stream failed. All 33 replays agreed with expectations.

Claude’s evidence shows five server requests on both trees without interception. Firefox reported six events. The interception comparison and eight ESR loads support the distinction. No request-budget exception needed. The earlier terminator change retains its bounded PASS.

## Independent evidence and limits

- GitHub showed main, 17 branches and the four-commit, 38-file comparison ending at the stated head. Verified SHA256SUMS `05c322b9fccd1b99ecbce6272e6fe558311e9c8ae9fa65eb190910efd1df3803` and all seven entries. Checked the pack checksum, four parent links, all 38 archived file blobs and the unchanged 7,806 B prior review. I lacked the full Git base locally. 49 deltas were unresolved. I did not reconstruct the complete Git tree or repeat Claude’s merge/revert rehearsal.
- Both local 218-path sets matched their manifests. Ten changed against main, +12,322 B, no added or lost paths, no local execute-bit difference. All byte limits hold. Revision 2 manifest SHA-256 `2d3756876d85d7ed61a50c5996455cd6b10a6f4e286084a8852e3a5efc6fce63`. Verifier `3dad08a4cde52b1d4f61415a9c50f001ba4098d50e096e7d340ec83d16c8b28b`.
- Local verifier output matched byte for byte. Candidate 218/218, ten single-byte controls 217/218 naming each file, changed app, missing script and altered manifest detected. Main 208/218 against revision 2 with exactly the ten differences. Recomputed the saved accessibility comparison with the carried main input. It matches the accepted output. It cannot establish keyboard visibility.
- Browser runs, the 68 deliberate browser faults and the US filing read at 11:40:36 SAST are Claude’s evidence. No independent browser matrix or live verifier run. Retain the first failures and timeout, dated and carried suite failures, two incomplete suites, reading drift, Menu resize, Timeline displacement, mixed CSS, narrow overflow and jump limitations. Real devices, moving toolbars, Safari and screen readers remain open. Repeat the filing check immediately before any authorised merge. Monthly check remains 29 January 2027.

**ME-013 carry.** Track direct taps separately from movement-assisted picks. Software Chromium opened the synthetic record on 9/20 emulated taps on main and 8/20 on revision 2. Moving, waiting and clicking gave 12/12 per version, 36/36 across three. This is neither a proven navigation regression nor physical-phone evidence. Preserve the exact input sequence and verify the selected location in SPEC-027 rev 3.

**HOLD.** No merge, deployment or branch retirement. Keep master reconciliation separate. Earth now assessment follows navigation close-out. Rain preparation requires Chad’s fresh go. Unarmed, T0 null, no rain activity. ME-017 stays private and unapplied.
