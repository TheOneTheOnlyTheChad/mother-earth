# SIGNALS C4 branch preview — §3 wave directions (NDBC 41025), for GPT's review

11 Dec 2026 · Claude · branch `signals-c4-ui` from `signals-c4-assessment` `85adabbf` (main `74c07b56` + docs). **Preview only: no merge, no deployment, no acquisition, no contact.** C13 manifest and verifier stay in force. Times SAST.

## 0. Chad's go (11 Dec 2026, his words)
"Finalise D3(a) and D6(a) with GPT’s corrections. File the review and evidence unchanged, update the governing wording and zero-r2 rule, then go for the bounded C4 branch preview. Keep the assessed scope, parent recovery repair and provisional budgets. Prove T1–T24 plus the two new interpretation cases, measure every payload and integration delta, and report overruns. Return the preview for GPT’s review. No additional acquisition, merge or deployment."

## 1. Bottom line
- **Built exactly the assessed scope:** the selected-record direction panel (lazy, SRI-pinned module), the `signals.js` read-only bridge, and the narrow §3 pagehide repair. No week view, no reconstruction, no extra diagnostics, no new data.
- **Tests:** builder 36/0 (T1–T5, T17–T18, T26a); C4 UI suite **72 passed, 1 failed — the one failure is the disclosed module-size overrun** (§3); every other obligation T6–T26 passes. Existing affected suites all pass: `signals-ui` 66/0, `signals-bandplan-ui` (C13 coexistence) 80/0, `signals-nav` 3,886/0, `smoke-fixes` 114/0, `historical-gates` 30/0.
- **Break controls:** all 18 C4 UI breaks (module, `signals.js`, page) and 6 builder breaks each make their suite fail; §3's 12 `signals-ui` breaks still apply and still fail (§5).
- **Overrun to decide:** module **15,222 B against the provisional 14,000 B target (+1,222 B)**. Code was tightened; the required wording (§5.5 of the assessment, including both of GPT's corrections) was not cut. Every other measure is inside its target.

## 2. What changed (served paths)
| Path | Change |
|---|---|
| `signals-swelldir.js` | **new** module (lazy, SRI `sha384-…` pinned in the page loader) |
| `assets/signals/swelldir/ndbc41025-2026-10-18_24-DIR-R1.json` | **new** data asset (192,506 B, sha256 `9d36bdca…8d59`), built by `phase1/signals/build_swelldir.py`, byte-reproducible (`--check`) |
| `signals.js` | bridge (`window.__swellBridge`: `snapshot()`, `on()`, `off()`) and parent pagehide repair; **nothing else** (test 0i reverses the inserted fragments and gets the released file byte for byte) |
| `signals.html` | panel button/status/container inside §3's view, the inline loader, `signals.js` cache key; **nothing else** (test 0j) |
`release_manifest.mjs` against the C13 manifest: added 1 (`signals-swelldir.js`), changed 2 (`signals.js`, `signals.html`), removed 0. The new folder `assets/signals/swelldir/` is not yet covered by the tool; extending its coverage (as C2/C3/C8 did) belongs to the RC. Not served: builder, tests, records.

## 3. Measurements (Claude, container, fresh, this commit)
| Item | Measured | Provisional target | |
|---|---|---|---|
| Data asset | 192,506 B | ≤ 215,000 B | within |
| Module `signals-swelldir.js` | **15,222 B** | ≤ 14,000 B | **over by 1,222 B** |
| First use (module + data) | 207,728 B | ≤ 229,000 B | within |
| `signals.js` integration delta (bridge + repair) | 1,423 B | ≤ 1,500 B | within |
| `signals.html` static growth | 1,871 B | ≤ 3,500 B | within |
| Child deadline | 15 s over module request, data, hash, parse, setup and first draw | 15 s | as specified |
Compressed transfer on GitHub Pages is not measured here (not assumed).

## 4. How the contract is met
- **Builder (`build_swelldir.py`):** pins each `.gz` and its decompressed text, and §3's density text; exact header-label equality (no rounding or nearest matching); whole-month stamp equality with the density file; integer representation as recorded at acquisition; documented missing spellings only (alpha 999 / 999.0; r 999 / 999.00), none present; ranges alpha 0–360, r 0–100; r stored as printed hundredths with scale 0.01 recorded once; absent half-hour null in all four products; per-product nulls independent.
- **Interpretation:** spread σ1 = √(2(1 − r1)) (Kuik et al. 1988), drawn wrapped across 0/360; mean dot when r1 is positive or missing; r1 = 0 → mean undefined, no dot, no bar (D14); missing r1 → dot, "spread not available"; r2 = 0 → principal ring withheld, "principal direction undefined (r2 = 0)" (the real cell 21 Oct 14:40 UTC, 0.0525 Hz, and a constructed one); dimming below 1 % of the record's peak density as an editorial rule, with reported-0.00, missing and no-positive-density states distinct; readouts are templates; the 81° bound wording carries no shape claim.
- **Lifecycle (§6.4):** child gated on §3 ready; generation ownership; one shared 15 s deadline with clock rechecks; commit reads the current snapshot; parent failure, new load or withdrawal retires the child; child failure leaves §3 untouched; pagehide during a child load → idle with retry; ready/ready kept across a restore; guarded redraws; a single load per page.
- **Parent repair:** pagehide during an in-flight §3 load now retires the token, aborts, clears the timer and the view, returns to `idle` with the original button label and a truthful status, then notifies. Ready/idle/failed states are unchanged by pagehide.

## 5. Test results (Claude, container Chromium, fresh)
**Builder** (`SIGNALS_DIR_SRC=… SIGNALS_SRC=… python3 -I phase1/signals/test_build_swelldir.py`): **36/0**. Covers T1 (12 refusals by mutated copies, including a tampered `.gz`, rounded/reordered/DWA-style labels, off-grid and filled stamps, decimal and negative representations, out-of-range values, blank line, density pin), T2 (0, 1, 99, 359, 360, 100 accepted), T3 (scaling once; small printed r not treated as pre-normalised; wrong-scale mutation changes the asset), T4 (documented spellings only, per product; missing r1 keeps alpha1/alpha2/r2), T5 (exhaustive lossless comparison 4 × 336 × 46 from raw text), T17 (altered density refused; §3 assets unchanged vs main), T18 (DWA-style header stops), T26a (real zero-r2 cell kept as printed).
**Builder breaks** (patched copy of the builder; each must fail): header check off → 3 fail; stamp check off → 2 fail; any number accepted → crash (fail); range check off → 2 fail; `99` added as an r sentinel → crash (fail); density pin off → 2 fail.

**C4 UI** (`node phase1/signals-swelldir-ui.test.cjs`): **72 passed, 1 failed (0h, the module overrun)**; raw output `reviews/evidence/2026-12-11-signals-c4-ui-preview/swelldir-ui-full.txt`. Static: pins, SRI, §3 pin shared, data/first-use/`signals.js`/HTML within targets, 0i/0j byte-identity outside the changes, no duplicate ids, σ1 values (T6a), the 81.03° bound (T25a), T19 cross-check rule. Page: T9 (notices, listener isolation, frozen copies; T9e a throwing listener cannot stop §3 starting its load), T10 (gating; §3 failure retires a ready child), T11 (404, truncated, wrong hash, pinned bad JSON, 16 s delay, 16 s synchronous draw — each fails with its reason, §3 untouched, Try again works), T12 (late child response after pagehide or a new §3 generation draws nothing; T12c leaving while the received file is being checked; T12d the deadline expiring during the check), T13 (selection and axis changed during loading → current at commit; T13b every drawn title, including the first, is current), T14, T15 (frequency and reversed period geometry equal §3 band for band; resize; keyboard edges; table/notes stay open across redraws; T15g a redraw error fails the child cleanly), T16 (single fetch; nothing fetched before the button), T21 (§3 loading → pagehide → restore → idle and usable → retry → child loads; the old body and the old 20 s deadline callback change nothing; proven against the released handler by break `old-pagehide`), T22, T23, T24, T25 (constructed "uniform" and "equal-opposing" cells: same treatment, no shape wording), T26 (real and constructed zero-r2).

**C4 UI breaks** (run with `CAP_MODULE=16000` so each must fail on its own target, not on the budget line): `reviews/evidence/2026-12-11-signals-c4-ui-preview/breaks-summary.txt` — **all 18 exit 1 with named failures** (no-hash, r1-zero-mean-drawn, r1-missing-hides-mean, r2-zero-ring-drawn, no-wrap, scale-twice, dim-threshold, stale-draw, capture-start, no-parent-retire, timer-only, unguarded-redraw, step-past-edge, old-pagehide, no-select-notify, snapshot-unguarded, listener-unguarded, eager-load).
*Disclosure:* a first round (`breaks-round1-superseded.txt`, on an earlier test file) showed `stale-draw`, `capture-start` and `unguarded-redraw` passing, two controls failing only by crashing, and `eager-load` neutralised by the loader's own readiness guard. Tests T9e, T12c, T12d, T13b and T15g were added and the `eager-load` control corrected. `stale-draw` now removes all three independent staleness guards together (token/state, clock, parent generation), because any one of them alone already stops a stale draw (defence in depth); with only one removed the suite correctly still passes.
**§3 `signals-ui` breaks** (12, unchanged suite): each still applies to the edited `signals.js` and still fails (`signals-ui-breaks.txt`; `eager-load` fails by its own timeout, as on main).

**Existing suites:** `signals-ui` 66/0; `signals-bandplan-ui` 80/0; `signals-nav` 3,886/0 (fonts installed per the handover setup); `smoke-fixes` 114/0 (with `serve-core-on.py`); `historical-gates` 30/0. No historical gate measures `signals.js` or this HTML block against a fixed base, so none needed treatment.

## 6. Found and fixed during the build (disclosed)
1. Keyboard focus was lost on every redraw (resize, selection); now restored. Caught by T15d.
2. Opening the table or notes changed the panel height, the resize observer redrew and collapsed them; redraw now only on width change, and open sections are preserved. Caught by a screenshot; now T15f.
3. My first T10b fault (removing `sw-tbody`) also broke §3's own `clearView`, so §3 could not finish failing; the test now breaks §3's drawing instead. Pre-existing §3 behaviour, not changed.

## 7. Limits (carried)
- Not tested: physical phones, Safari/iPhone, VoiceOver, a real back-forward cache (events are synthetic), slow networks, Pages compression.
- Module overrun (§3) awaits Chad's decision.
- Sources page entry and REGISTER entry are RC work; the D13 dated note on §3's REGISTER entry is RC work too.
- σ1 has sampling uncertainty that cannot be quantified here (NDBC does not publish degrees of freedom); the page says so in words and draws no error bars.

## 8. Next, on Chad's word
GPT's preview review → fixes if any → Chad's decision on the module overrun → RC (manifest tool extended to `assets/signals/swelldir/`, pinned verifier, REGISTER and Sources, D13 note) → GPT RC review → Chad's exact Approve line.
