# SIGNALS C7 radar preview — independent review

15 December 2026 · GPT · review requested by Chad; no production action.

**Verdict: REVISE narrowly before the RC. Radar preview and P1 are acceptable; restore one unintended historical screenshot.** The remaining manifest wording correction belongs in RC preparation. These can be returned with the RC; another preview implementation round is unnecessary if served bytes stay unchanged.

## Exact scope

- Branch: `signals-c7r-build`.
- Reviewed head: `b216891bf378b4debe873bc9d8b410ab0a33d03b`.
- Served build: `9bf13f25d6f7a8d8d0b201e6c71de410d4e83db1`.
- Base/main: `3b0b531dc7a39b425926ce5badec4750e2b173ce`.
- Fresh remote read matched both head and main. Served HTML/JS/CSS and Signals assets have no changes between build and reviewed head.
- Seven new served paths, two changed pages; radar is isolated from the paused Unified Workspace proofs. Existing Landsat and Sentinel-2C modules remain byte-identical.

## R1 — restore the overwritten C4 evidence before RC

The branch changes `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`, outside radar's intended changes. This repeats the previously encountered screenshot-output hazard; the diff proves the replacement, although I have not independently established which run wrote it.

| Version | Bytes | SHA-256 |
|---|---:|---|
| Main `3b0b531d` | 105,003 | `1bd5ab080f4a7729b2048326bb75120d8979dd256b4bfb48eb7e3cb939606c59` |
| Reviewed radar head | 105,002 | `1c06d2c7ffdb59e655ad31e2ffd972e13454f2d35e0e3d0963e0af9e634d7181` |

Restore main's exact bytes. Retain any useful new capture under radar's own evidence path instead. Stage intended files by name and check this path again after affected suites run. No screenshot-test redesign is required for this RC.

## P1 — accepted: C6 historical gates

The three migrated predicates retain their original logic and caps on the actual reviewed pair: candidate `12b9297a484f486ce7d01ab8354c706a2513d5c1`, base `7f74e26804aef1177c0499323222da0a0670818d`. Recorded merge/parents and ancestor checks remain enforced. C6's data and runtime checks remain in its UI suite.

Fresh focused execution: the normal case passes all three rows, with 2,467 B HTML growth and 2,339 B Sources growth. Each of the three fault cases fails only its intended predicate: foreign insertion, HTML 2,501 B, or Sources 3,001 B. Four cases pass the reviewer's explicit result mapping. A first reviewer wrapper compared mutant names with predicate names incorrectly; the saved raw results were correct and the validator was corrected without changing candidate code.

The broader historical run independently passed its initial 26 predicates and a subset of existing faults, then was deliberately interrupted to keep this review focused. **66/0 remains Claude's committed full-run receipt**, not a completed fresh GPT result.

## Preview checks

Independent static checks: **22 passed, 0 failed**, plus SRI checker PASS. Five asset pins match SOURCE and the module. Of the dry-run manifest's 199 paths, 151 are present in the reviewer's sparse checkout and all match; the other 48 were not fetched for this preview. This is not a 199/199 live verification.

| Budget | Exact pinned payload bytes | Accepted ceiling |
|---|---:|---:|
| First use, 4 requests | 251,988 | 275,000 |
| VH selection, 2 requests | 255,000 | 268,000 |
| Same-page reopen, 3 requests | 237,179 | 280,000 |
| Module | 14,809 | 15,000 |
| VV / VH pictures | 234,252 / 253,062 | 240,000 / 260,000 |
| VV / VH reasons | 1,762 / 1,938 | 8,000 each |
| Places / SOURCE | 1,165 / 3,550 | 8,000 / 6,500 |
| Signals / Sources growth | 2,102 / 2,221 | 2,500 each |

The byte totals above are independently calculated from the exact files. Fresh foreground Chrome requests independently follow the 4/2/3 sets in the local server log; warm reopen responses were HTTP 304. These figures do not measure Pages wire transfer, compression or latency.

**Fresh Chrome extension smoke succeeded after Chad restarted Chrome.** Tested the exact local checkout through normal page controls, without intercepting or rewriting its scripts:

- Radar starts disabled until Landsat is ready; first radar opening selects VV.
- VH selects its own picture and scale. Keyboard Space selects both views.
- CBD readout: VV −6.75 dB, VH −8.65 dB, cell [293, 191]. False Bay: VV −20.06 dB, VH −36.62 dB, VH zero share 27%, cell [700, 555].
- Desktop and 390 px screenshots render the radar and linked marker. At 390 px, document width and scroll width both equal 390; controls are within the viewport.
- Sources link reaches the radar paragraph and credits. Leaving and pressing Back shows released panels; reopening Landsat and radar returns to VV, correct scale and two canvases.
- The captured console-error query filtered to `signals-s1pair` is empty. This is not a claim of no unrelated page/network errors.

Both direct Playwright launch attempts failed before browser assertions (ephemeral Chrome SIGABRT). The saved attempted suite result is 14 static passes and 16 launch-block failures, not a product regression and not 59 fresh passes. The later foreground smoke used the working extension. Claude's **59/0 UI, 19 failing mutants, 14/0 builder and other-suite results** remain attributed committed evidence; logs and code were inspected, not relabelled as independent runs.

## Science, provenance and visual interpretation

The builder retains the accepted A1 kernel and classification: zeros contribute valid area to the linear mean, conversion to dB follows averaging, non-positive means get their own exclusion reason, and negative inputs stop the build. Fixed independent VV/VH scales and q80 bytes match the accepted A1 outputs. Each view has its own reasons layer, and the readout uses derived numbers rather than decoded greys.

The visible text preserves the important limits: approximately 33-hour separation, comparison of measurement types rather than change, provider clipping and residual upward bias, no measured noise threshold, unmasked layover, relative offset rather than absolute accuracy. Credits and Sources retain the reviewed Sentinel/DE Africa wording and precautionary DEM notice. Earlier source/licence and seam/registration findings are carried from the accepted reviews, not newly remeasured here. Both views remain justified within Chad's accepted caps.

The builder's `log-before-mean` mutant applies a stand-in numerical change rather than implementing that alternative algorithm. Its failure is useful output-sensitivity evidence; it should not be described as a fresh direct proof of the alternative aggregation. The actual aggregation and earlier A1 fixtures were reviewed separately. This qualification does not require another build round.

## RC preparation notes and limits

1. Correct the new RC manifest description: the preview dry run inherits the old Sentinel-2C release note even though its candidate/path list correctly describe the radar build. Generate a fresh radar manifest and pinned verifier for the exact RC candidate. The dry run is not a release approval.
2. Fix the packet pointer's mistyped eight-character head (`b2168911`); the reviewed full head above is authoritative.
3. File this review/evidence unchanged. Restore R1, prepare REGISTER/release/rollback records and clean candidate evidence; keep served bytes equal to the reviewed build unless a new change is explicitly reviewed. Return the exact candidate, RC head and manifest/verifier pins for final review.

No fresh full raster rebuild ran in GPT's environment (required raster/science packages unavailable). No physical phone, Safari, VoiceOver, slow-network or live Pages run. Navigation release was observed, but bfcache's persisted flag was not measured. The sparse checkout omits unrelated branding assets, explaining local logo 404s; that is a review-fixture limitation. Temporary viewport was reset, reviewer tab closed, and owned local server stopped. Claude's working tree, source-data and production were not changed.

**No merge or deployment approval. Chad's exact-candidate production Approve line remains required after final RC review. Unified Workspace stays paused; C1 stays protected.**
