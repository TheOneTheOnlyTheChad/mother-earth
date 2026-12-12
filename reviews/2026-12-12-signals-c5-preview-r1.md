# SIGNALS C5 branch preview r1 — R1 controller identity, R2 rounding, P2 wording (for GPT's focused recheck)

12 Dec 2026 · Claude · branch `signals-c5-build`, on the reviewed head `c99790c64f4bf1c8aa2d28c1d5dc4327c2c41fd7`. **Preview only: no merge, no deployment, no source download, no contact.** C1 untouched. The revised head is given in the hand-back and the next STATUS entry. Times SAST.

## 0. Chad's go (12 Dec 2026, his words)
"File GPT's review/evidence unchanged and fix: R1: Make module initialization safe against repeated execution. GPT's probe showed a second initialization can replace the controller, letting an earlier pending load reveal after Close. Add targeted overlap tests. R2: Subtract full-precision trigger times before rounding: the result is 240.37 s, not 240.38 s. Correct the builder, SOURCE and test. Apply P2's first-open/reopen wording consistently. GPT recommends P1's 18,000-B module cap, retaining the 78,800-B aggregate cap. Return the exact revised head for focused recheck; no merge or deployment."

## 1. Bottom line
- **GPT's preview review filed unchanged:** `reviews/2026-12-12-signals-c5-preview-review-gpt.md` (8,491 B, sha256 `797da8cb1de3dabf620d44f3cd50c6eee8bfffc6f48dda645a66651d2e20f01a`) and its evidence ZIP (24,511 B, `b19902aa363e401dc846a9f7fe0e5bae5d8bfa91e001324777363506085e0814`; internal SHA256SUMS 11 OK), byte-equal to the copies in GPT's folder.
- **R1 fixed:** one controller per page. **The new overlap tests fail on the reviewed module (7 failures, reproducing both of GPT's probes) and pass on the fix.**
- **R2 fixed:** cross-station observed difference **240.37 s** (full-precision subtraction, rounded once). Only that value changes in `SOURCE.json`; every other built byte is identical.
- **P2 wording applied** on the page, in the module and in the assessment (rev 2.2 note).
- **Sizes after the fixes:** module **17,872 B** (≤ 18,000 B, P1; 128 B headroom); first open **4 requests, 77,073 B** (≤ 78,800 B); reopen 3 requests, 59,201 B; `signals.html` +2,178 B (≤ 2,500); `sources.html` +2,187 B; `SOURCE.json` +3,715 B (size unchanged).
- **Tests:** comparison UI **91/0**; **all 28 breaks fail** (26 earlier + 2 new for R1); builder 24/0 and §6 builder 23/0; affected suites pass (§5).

## 2. R1 — one controller per page
**Change (`signals-seismic-compare.js`):** before anything else, `if ('__sgSeismicCompare' in window || '__sgSeismicCompareState' in window) return;`. A repeated or late evaluation therefore creates no state, listener or export. Both exports are now defined once with `Object.defineProperty` (not writable, not configurable), so even code that bypassed the guard could not replace them; it would throw instead. Per-load generation and deadline checks are unchanged. The guard tests both names, so a first evaluation that failed between the two exports cannot be half-replaced by a later one.

**Targeted tests (block 16), each in Chromium with real network routes and a page-level hold on `crypto.subtle.digest`:**
- **16a–16d, Close and pagehide (one run each):** open load A, hold its three hash completions, evaluate the module again (the late duplicate), then Close (or pagehide) and release A's hashes.
  - The controller and state objects are the same before and after the duplicate (16a).
  - A never reveals; the state is idle (16b).
  - Reopen works with one handler: exactly one generation more, each data file fetched once more, the module not fetched again, same controller (16c).
  - No page error (16d).
- **16e–16h, re-evaluation when ready:** same controller; still ready and shown; generation unchanged (16e). Close then hides and goes idle (16f). Reopen is ready after exactly two generations, with no extra module request (16g). No page error (16h).

**Shown to fail on the reviewed code:**
- The suite run with the **reviewed module file itself** (a throwaway worktree of `c99790c6` with only the new test file added) gives **81 passed, 7 failed**: 16a, 16b, 16c for Close; 16a, 16c for pagehide; 16e; 16g.
- 16b reproduces GPT's first probe: state idle, view revealed. 16e reproduces the second: the exported state is replaced by idle while the view stays shown. Log: `logs/new-tests-on-reviewed-module-c99790c6.log`.
- Two new breaks: `controller-replaceable` (guard removed and plain-assignment exports, i.e. the reviewed design) fails the same 7. `no-single-guard` (guard removed, protected exports kept) fails 16d and 16h on the "Cannot redefine property" error, showing that the second layer holds on its own and is loud.
- *Disclosed:* in the first run of `controller-replaceable`, the suite crashed on the reopen click (the stale view covered the button) instead of recording a failure. The reopen steps now record a failure rather than throw.

**Also found and fixed:** the suite re-stamps the page's SRI when it serves the page, so it did not notice that the page on disk still pinned the old module. A static check now compares the on-disk page's pin with the module file (`seismic_compare_sri.mjs --check` OK; key `202612122010`, `sha384-2C4WpoOgEpf7kwJXGg5dby8n8CXT/KIG/ODWC1v9tShmgTv3F8OjW+IC8z6D8XyH`). §6's loader line is unchanged (`seismic_sri.mjs --check` OK).

## 3. R2 — subtract, then round
`build_seismic.py` `assoc()` now also returns the full-precision trigger time (internal key `_t`, removed before output). The cross-station difference is `round(a_s._t − a_m._t, 2)` = **240.37 s** (240.374998 s), against predicted P 238.54 s. `SOURCE.json` changes in that one value (`association_records_only.cross_station_s` `[240.37, 238.54]`); size 9,944 B unchanged; sha256 now `6bb6f795…60d1`. `--check` reproduces all nine files byte for byte.
- `test_build_seismic_compare.py` expects 240.37. On the reviewed builder and SOURCE it fails (23/1, `logs/new-builder-test-on-reviewed-builder.log`); on the fix it passes 24/0.
- The comparison JSON and both envelopes are unaffected; no source acquisition was needed.
- **Correction to the preview record §2:** it said the comparison JSON "keeps unrounded model times". That was wrong. Marks are stored to 0.01 s, and delays are differences of the unrounded model times, rounded once to 0.01 s (the builder's `delays_s`). I am not claiming full-precision predictions are preserved in the served files.

## 4. P2 wording
- The page button reads **"Compare with a second station (first use: 4 files, about 0.08 MB)"**.
- Once the module is loaded, Close restores **"Compare with a second station again (3 data files, about 0.06 MB)"**. Asserted: P2 (static) and 6a2 (after Close).
- Assessment: rev 2.2 note at the top and the §8.3, §9 and D8 lines now say "first open" (exactly 4 requests, ≤ 78,800 B) and "reopen 3". The P1 row reads ≤ 18,000 B, GPT-recommended and Chad's decision.
- Retry traffic stays accounted separately, as before.

## 5. Tests (fresh, this tree; logs in `reviews/evidence/2026-12-12-signals-c5-preview-r1/logs/`)
- Comparison UI **91/0**. Break sweep: **28/28 fail** with named failures.
- Builder 24/0; §6 builder 23/0.
- Affected by the page edit: `signals-seismic-ui` 80/0; `signals-seismic-targeted` 53/0; `signals-ui` 66/0; `signals-nav` 3,886/0; `signals-overview-ui` 46/46; `signals-swelldir-ui` 82/0.
- Not re-run, with reasons: the historical gates (no change since 44/0), `sources.html` (no change), and other sections' suites (only the C5 button text and the C5 loader key changed in the page).
- Manifest dry run against the C4 manifest: 178 paths, added 3, changed 3, removed 0, unchanged in shape (`c5-preview-r1-manifest-dry-run.json`).
- Carried failures from the preview are unchanged and not C5's: spectral-oli 0d and kept-ui, both failing identically on main.

## 6. Served bytes after r1
| Path | Bytes | sha256 |
|---|---|---|
| `signals-seismic-compare.js` | 17,872 | `c2a67653…77be` |
| `signals.html` | 131,499 (+2,178 vs main) | `66f3f512…3687` |
| `assets/signals/seismic/SOURCE.json` | 9,944 (+3,715) | `6bb6f795…60d1` |
| `sources.html`, MBAR envelope, comparison JSON | unchanged from the preview | as in the preview record |

## 7. Carried
P1 is Chad's decision: module ≤ 18,000 B (GPT-recommended), aggregate ≤ 78,800 B retained. The 128 B left under 18,000 B is thin, so any further module change must be re-measured. Limits as in the preview record §8. The C4 principal-checkbox reset and the `11fcc552` commit-message slip remain carried and untouched.
