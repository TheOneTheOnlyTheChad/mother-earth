# SIGNALS C5 branch preview — §6 second seismic station (II.MBAR.00.BHZ), for GPT's review

12 Dec 2026 · Claude · branch `signals-c5-build` from `signals-c5-assessment` `ac1e1dee5a2ee8f8dcbfd43a3cef819161dc1dc4` (main `9cb17b1` + C5 assessment rev 2.1 and acquisition records). **Preview only: no merge, no deployment, no further source download, no contact.** The C4 manifest and verifier stay in force. C1 untouched. The head is given in the hand-back and the next STATUS entry, because a file cannot hold its own commit sha. Times SAST.

## 0. Chad's go (12 Dec 2026, his words)
"Go ahead with the bounded C5 branch preview from `ac1e1dee5a2ee8f8dcbfd43a3cef819161dc1dc4`, under assessment rev 2.1 D1–D9. File GPT's reviews unchanged, including the existing R5 PASS, and complete the reproduction script during preparation. Preserve §6's existing assets and agreed caps. No further source downloads, merge or deployment. Keep C1 unchanged; return the exact preview head for GPT review."

## 1. Bottom line
- **Built exactly D1–D9:** a separate lazy comparison view inside §6 (own button, SRI-pinned module), two velocity envelopes (SUR and MBAR) with predicted marks and a delay table; observed triggers in records only. No MBAR spectrogram, spectra or audio (D3).
- **Binding caps met:** every open measured at **4 requests, 76,656 B (≤ 78,800 B)**; one absolute 20 s deadline from click to final reveal; `signals.html` +2,167 B (≤ 2,500); `sources.html` +2,187 B (≤ 4,000); `SOURCE.json` +3,715 B (≤ 4,000); comparison JSON 1,601 B (≤ 6,000).
- **One planning cap over, disclosed (P1 below):** module **17,455 B against the 14,000 B planning estimate**. Proposed cap 18,000 B. Not trimmed: the overage is the lifecycle guards and the required wording.
- **§6 preserved:** `signals-seismic.js` and all six SUR derivative files byte-identical to main; §6's loader line, SRI and cache key unchanged; §6 suites 80/0 and 53/0.
- **Tests:** builder 24/0 (new) and 23/0 (existing §6); comparison UI **76/0**; **all 26 deliberate breaks fail the suite**; historical gates 44/0; affected SIGNALS suites pass (§5).
- **GPT's reviews filed unchanged** (R5 PASS closure and acquisition PASS). **Reproduction script completed** (v2): all published keys compared, invariants fail the run, fresh output retained.

## 2. GPT's reviews filed unchanged (byte-identical to the copies in GPT's folder)
| File | Bytes | sha256 |
|---|---|---|
| `reviews/2026-12-12-signals-c5-assessment-r21-closure-gpt.md` (R5 PASS; batched saves accepted) | 4,181 | `6148f07bf3c1270c9f7c740ea3c473ae40a821af50401efcc172847656deb7d8` |
| `…/2026-12-12-signals-c5-assessment-r21-closure-gpt/SIGNALS-C5-ASSESSMENT-R21-CLOSURE-EVIDENCE-2026-12-12.zip` | 23,894 | `af0e49db…1008` (internal SHA256SUMS 3 OK) |
| `reviews/2026-12-12-signals-c5-acquisition-review-gpt.md` (acquisition PASS) | 8,327 | `13d803c5e16599723a577d8d4668c453056defee89382d3f4864c2f95dcdc9ac` |
| `…/2026-12-12-signals-c5-acquisition-review-gpt/SIGNALS-C5-ACQUISITION-REVIEW-EVIDENCE-2026-12-12.zip` | 261,005 | `c141d3d2…ec34` (internal SHA256SUMS 11 OK) |

**GPT's acquisition carry-forwards, and where each is met:** file the R5 PASS (above); complete the reproduction script (§6); the final builder establishes the served pins (§3, `--check` reproduces every served byte); measure the whole 4-file open ≤ 78,800 B (§4, measured in the browser, not summed by hand); note the MBAR P/S agreement of about 0.01 s and preserve unrounded values (§3: the comparison JSON keeps unrounded model times; displayed delays are rounded only at display).

## 3. What changed (served paths)
| Path | Change | Bytes | sha256 |
|---|---|---|---|
| `signals-seismic-compare.js` | **new** module, lazy, SRI `sha384-iecFWsTFTfhDn7vT6TeeM/0nNauOzHxWTUT7bm8QNHG6d/OWuctsvNdqweKodVAU` | 17,455 | `b2a139ac…2bb1` |
| `assets/signals/seismic/mbar-bhz-20230206T0115-vel-minmax-1s-R1.f32` | **new**, MBAR velocity envelope (3,600 × min/max float32) | 28,800 | `7e59c6f1…acac` |
| `assets/signals/seismic/mbar-bhz-20230206T0115-compare-R1.json` | **new**, schema `me-signals-seismic-compare-1` | 1,601 | `1b04784c…ba96` |
| `assets/signals/seismic/SOURCE.json` | `mbar` block added; existing keys unchanged | 9,944 (+3,715) | `914cab88…28b2` |
| `signals.html` | inside §6 after `#ss-view`: intro, button "Compare with a second station (4 files, about 0.08 MB)", status, view; credit names both stations; inline loader. **§6's own loader line unchanged** (`seismic_sri.mjs --check` OK) | 131,488 (+2,167) | `a2b0414f…3a47` |
| `sources.html` | new paragraph `#signals-seismic-mbar` (station, processing, limits, file pins) | 258,692 (+2,187) | `fd6b251f…f948` |

Unchanged against main (verified byte-for-byte): `signals-seismic.js` and the six SUR files (`…counts…i32`, `…data-R1.json`, `…grid-w102-R1.png`, `…vel-minmax-1s-R1.f32`, `…x800-R1.flac`, `…T0128-P-x800-R1.flac`).

**Manifest (dry run, not a release manifest):** `release_manifest.mjs` against the in-force C4 manifest (175 paths, `cc969bba…0a9e`) gives **178 paths: added 3, changed 3, removed 0**, exactly the table above (`reviews/evidence/2026-12-12-signals-c5-preview/c5-preview-manifest-dry-run.json`). The tool did not cover `assets/signals/seismic/` (the SUR files were in the manifest only through the base), so the new MBAR files would have been silently left out; coverage is extended now, with the C5 note, so the RC needs no separate tool change. The real manifest and pinned verifier are RC work, from a clean export of the frozen candidate.

**Not served:** builder `phase1/signals/build_seismic.py` (MBAR path added; SUR path untouched and proven byte-reproducing), `phase1/signals/seismic_compare_sri.mjs`, tests, records, evidence. **Data stay private:** the MBAR mseed and StationXML are on the Mac in `_source-data/signals-seismic-c5/` only; nothing from them is in Git beyond the derived envelope and comparison JSON.

## 4. Measurements (Claude, container Chromium, fresh, this tree)
| Item | Measured | Cap (§9 / D8) | |
|---|---|---|---|
| Every comparison open | **4 requests, 76,656 B** | exactly 4, ≤ 78,800 B (binding) | within |
| Module `signals-seismic-compare.js` | **17,455 B** | ≤ 14,000 B (planning) | **over by 3,455 B → P1** |
| SUR envelope (independent pinned fetch) | 28,800 B | 28,800 B exactly | equal |
| MBAR envelope | 28,800 B | 28,800 B exactly | equal |
| Comparison JSON | 1,601 B | ≤ 6,000 B | within |
| Deadline | one absolute 20 s, click to final reveal; one whole-attempt retry inside it on network failure only | as R2 | as specified |
| `signals.html` growth | 2,167 B | ≤ 2,500 B | within |
| `sources.html` growth | 2,187 B | ≤ 4,000 B | within |
| `SOURCE.json` growth | 3,715 B | ≤ 4,000 B | within |
| §6 module / first open | unchanged (51,834 B; 5 requests) | ≤ 55,000 B; ≤ 210,000 B | unchanged |
Compressed transfer on Pages not measured (not assumed). *Disclosed correction:* my first test measured `signals.html` growth in characters (2,163) rather than bytes; it now measures bytes (2,167), and `sources.html` and `SOURCE.json` growth are now asserted too (15b, 15c), which they were not before.

## 5. Test results (fresh, this tree; logs in `reviews/evidence/2026-12-12-signals-c5-preview/logs/`)
**C5 builder** (`SIGNALS_SEISMIC_SRC=… python3 phase1/signals/test_build_seismic_compare.py`): **24/0**. `--check` reproduces all nine §6 files with both blocks; refusals for short, gapped, overlapping, wrong-station, wrong-rate, +100 µs jitter, masked, non-finite and late data; permissible trimming accepted; the removal flags pinned (`zero_mean=False, taper=False`, pre-filter 0.004/0.008/8.0/9.5 Hz, no water level); **`BREAK=double-taper` refused ("does not reproduce the SUR envelope")**, since the shared correction must reproduce §6's committed SUR envelope byte for byte; an independent reprocessing equals the served MBAR envelope; SUR marks reproduce §6 within 0.01 s; MBAR P/S, delays and the association rule.
**§6 builder** (`test_build_seismic.py`): **23/0**, unchanged.

**Comparison UI** (`phase1/signals-seismic-compare-ui.test.cjs`): **76/0**. Pins and SRI; §6 bytes against main; static wording; first open (4 requests, sizes, shown all at once); shared scale default and labelled per-trace toggle; one-second-bin readout naming the bin in each station's own t₀ (own-t₀ fixture: "Mbarara 01:25:00.500–01:25:01.500 UTC"); predicted marks only, no observed trigger drawn; faults (tampered MBAR or SUR envelope, 404, schema, one and two network failures); deadline (module 12 s + body 10 s → fails at 20 s); late module (arrives at 21 s → does nothing); delayed body after close (aborted); delayed hash after reopen and after close (no stale commit); prepared view hidden and inert until one reveal (MutationObserver with old values); hidden page and pagehide while loading stop it.
**Deliberate breaks:** all **26** make the suite fail (`logs/compare-ui-break-sweep-summary.txt`). *Disclosure:* in the first sweep `late-module-commits` passed: the break did not remove all three of the loader's guards, so a late module still did nothing and the test had nothing to catch. The break now removes the generation and deadline checks in `onload` and the script removal, the late module does open, and test 11b fails as it must. The sweep was run before 15b/15c were added; those additions only add assertions.

**Existing suites on this tree:** `signals-seismic-ui` 80/0; `signals-seismic-targeted` 53/0; `signals-ui` 66/0; `signals-nav` 3,886/0; `signals-overview-ui` 46/46; `smoke-fixes` 114/0 (with `serve-core-on.py`); `signals-animals-ui` 108/0; `signals-bandplan-ui` 80/0; `signals-c8-solar-ids` 29/0; `signals-gw-ui` 179/0; `signals-infrasound-ui` 122/0; `signals-iono-activated` 55/0; `signals-iono-ui` 38/0; `signals-landsat-ui` 95/0; `signals-radio-ui` 35/0; `signals-radioastro-ui` 57/57; `signals-schumann-ui` 153/0; `signals-schumann-longterm-ui` 111/0; `signals-solar-ui` 76/0; `signals-sound-ui` 87/0; `signals-soundscape-ui` 80/0; `signals-spectral-ui` 87/0; `signals-swelldir-ui` 82/0 (after T1); `historical-gates` 44/0; `brand-ui` 2,204/0; `freshness-wording-ui` 156/0.
**Not passing, none caused by C5 (each also checked on main `9cb17b1`):**
- `signals-spectral-oli-ui` 84/1: 0d A13 page-growth cap measured against its own old base; **fails identically on main** (14,884 B there). Carried test debt, not touched.
- `signals-iono-disabled`: NOT RUN by design on an activated tree (as on main).
- `signals-magnetic-ui`: needs a private source file not in this container (setup, as on main).
- `kept-ui` 18/3: World View checks against the live hub; **fails identically on main**.

**T1 — C4's frozen page gates (tests only; the same treatment the C4 preview gave C13).** `signals-swelldir-ui` 0g (page growth ≤ 3,500 B) and 0j (page outside the C4 panel, loader and cache key equals the released page) measured *this tree* against C4's base `74c07b5`, so any later page change fails them by construction (here: 80/2 before the change; both pass on main). They now live in `phase1/signals/historical-gates.cjs` as gate `swelldir`, measured from Git objects on C4's reviewed pair: served candidate `ec8c2f88` over base `74c07b56`, released by merge `fbafe04b` (first parent `02648daf`, second the RC head `b6af5058`; base checked as an ancestor of the candidate). **Assertions and the 3,500 B cap unchanged; measured growth 1,871 B, the reviewed value.** Two fault controls (`swelldir-0g-over`, `swelldir-0j-other`) each fail exactly their own check, in the gate test and through the swelldir suite (81/1); the shallow-clone control covers the new gate. The suite prints this tree's growth (4,038 B) for information only. Raised for GPT: this is a test-mechanism change outside the comparison view, made by precedent; it can be split out if preferred.

## 6. Reproduction script (GPT's carry-forward, completed)
`reviews/evidence/2026-12-12-signals-c5-preview/c5_acquisition_check.py` (sha256 `897eb6df…66e9`) supersedes the subset script in the acquisition evidence, which stays as filed. It recomputes every published key of the acquisition results (all except run and environment), fails the run on any broken invariant (including the SUR byte-identity proof and MBAR envelope = served derivative), and writes fresh output. Run in Claude Science's cloud kernel (ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1): **exit 0; published keys 14, compared 12, differing none, missing none; no invariant failed.** Fresh output retained: `c5-acquisition-checks-v2.json` (8,852 B, `70dfc930…744a`).

## 7. Points for decision
- **P1 — module cap (Chad).** Measured 17,455 B against the 14,000 B planning estimate (the estimate came from the overview module, which has no network lifecycle). Proposed: **module ≤ 18,000 B**. The binding open cap (≤ 78,800 B in 4 requests) holds either way: 2,144 B headroom now (76,656 B), and 1,599 B if the module grew to the proposed cap (18,000 + 28,800 + 28,800 + 1,601 = 77,201 B).
- **P2 — reopen traffic (GPT).** §8.3 reads "every open costs four requests". A first open costs exactly 4. **Reopening after Close in the same page costs 3** (the module is already loaded and is not fetched again; the three data files are fetched, pinned and hash-checked afresh): 59,201 B. Less traffic, and every data file is still checked each time. Proposed wording: "the first open costs four requests; a reopen in the same page fetches and checks the three data files again". Tested (6b).
- **T1 — C4 gates frozen** (§5): GPT to confirm the treatment.

## 8. Limits (carried)
- Not tested: physical phones, Safari/iPhone, VoiceOver, a real back-forward cache (events are synthetic), slow real networks, Pages compression.
- Predicted marks are iasp91 model times, not picks; the observed STA/LTA trigger is association only, never clock validation (D6). Two stations cannot locate the source; neither station's timing accuracy is established beyond its metadata flags.
- RC work, not done here: REGISTER entry, real manifest and pinned verifier from a clean export, release record. Production needs Chad's own "Approve: …" line naming the exact candidate commit.
- Carried and untouched: C1 protected private preview; the C4 principal-checkbox reset; the `11fcc552` commit-message slip; O7–O9 (keep or delete is Chad's); ATAP follow-up only after 15 Jan 2027, drafted to Chad first; the XRS re-release recheck on or after 18 Dec.
