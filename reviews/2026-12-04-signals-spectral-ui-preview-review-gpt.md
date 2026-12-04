# SIGNALS section 2 — branch-preview review

**REVISE: one reproducible preview finding, R1 (error-band state and checkbox after reopening/retry).** The source-to-data checks, graph values/geometry, loader checks and measured budgets reviewed here pass. No Animals-suite cleanup is required to address this finding. This is not a release-candidate approval.

Frozen candidate: **`e766d19384dacdd7a33b6a5a7417619839e4ff74`**, branch `signals-spectral-ui`, based on main **`58f6a8f93107bb05771dea965d6301fb7d95b248`**. Both refs were independently read from GitHub. The review checkout is detached at the named candidate and clean; GPT did not edit Claude's implementation, merge, deploy, contact providers or acquire scientific source data.

## R1 — error band can be drawn while its checkbox is unchecked

Reproduction against the **actual unchanged module**:

1. Open the spectra. Error-band state is false, checkbox unchecked, no polygons.
2. Check “Show the error band.” State and checkbox become true, seven polygons appear.
3. Dispatch `pagehide`, then explicitly Open again.
4. The new graph is ready and visible with **`band: true`, checkbox false, seven band polygons**.

The same mismatch occurs after switching the band on, encountering a drawing failure and choosing Try again. Both are one state-initialization defect, not two separate findings.

Cause: `S.band` starts false only when the module evaluates. `clearView()`/`open()`/`pagehide` do not reset it. `build()` always creates an unchecked `#sf-band`, while `draw()` uses the retained `S.band`. The result is a control that misstates what the scientific graph displays. It also takes an extra checkbox cycle to turn the already-visible band off.

**Bounded correction:** reset the band to off for each fresh Open, consistent with the agreed default, and ensure the checkbox and drawing use that same state. Preserve normal on/off behavior within an open panel. The minimal test-only control adding `S.band = false` immediately after `retire(); clearView()` in `open()` resolves both reproductions; it is evidence, not a proposed release candidate or a change to the checkout.

**Required focused regression checks:**

- On → pagehide → reopen: ready, checkbox/state both off, zero band polygons.
- On → drawing failure → Try again: ready, checkbox/state both off, zero band polygons.
- Negative control: off → pagehide → reopen remains off; toggling on/off still works within the same open.
- New assertions must fail against this exact `e766d193` module. A deliberate break restoring the retained-state defect must fail the new case(s), with a valid edit rather than a syntax/harness error.

The existing suite unchecks the band in 5c before leaving in block 8, so its reopen test does not exercise this path. The independent evidence records **32/34** module/graph/lifecycle assertions passing, with exactly these two R1 assertions failing. The separate test-only reset control gives **34/34** using the same harness. The graph geometry and numeric readouts in those checks use SVG/DOM doubles; there is no real-browser pixels or bfcache claim.

## Checks passed and evidence scope

### Source, builder and representation

I reran the candidate's unchanged builder tests against the retained `ASCIIdata_splib07a.zip`: **27/27**. That includes `--check` of the committed data/provenance/module block and the two builder breaks. SOURCE's Python environment field is explicitly excluded by `--check`; the data bytes themselves are identical. This is not an unqualified byte-identical SOURCE.json claim.

I also used a separate standard-library zip/parser calculation to compare the committed derivative directly with the source members:

- Input size 21,812,828 B; MD5 `bfe74068d85811e52e5e07d017720a17`; SHA256 `d232645740869a82aafcad5839448c50b1dc72965ce042d1374f29b7a798a91c`.
- Wavelength record 18; kaolinite 5976 / BECKb, hematite 4865 / BECKa, grass 21373 / BECKa. Spectrum and error-member identities and all seven member hashes match the recorded provenance.
- All 480 wavelengths and all three reflectance/stdmean arrays reproduce the source rounding. Deletions are null at exactly the source positions, counts 10/6/23; errors on deleted channels are null too.
- Independently serialized the complete prescribed schema with fixed fields/order, compact ASCII JSON and no trailing newline: **exactly the committed 26,115 bytes**.
- All seven static feature minima independently recomputed from the retained values match the HTML table. The sample/disclaimer/feature content is outside the empty module-owned view.
- The previous rev 2.1 GPT PASS is filed unchanged. No repeat band-convolution assessment or wider source/rights sweep was needed. Earlier description-access, XML-checksum and measurement-geometry qualifications remain carried.

**34/34 independent source/static checks passed.** These are numerical/identity assertions, not browser checks. Detailed results and reviewed input pins are in the companion evidence.

### Graph, schema and lifecycle

The independent module harness executes the actual candidate bytes. It checks every generated SVG line coordinate against the real stored wavelength/reflectance, the 3/1/3 run counts and 470/474/457 channel points, first-channel/gap readouts, correct THz conversion, pointer selection, band on/off, schema controls, oversized streaming body cancellation before its last chunk, integrity and network failures, terminal timeout/late completion, retry, pagehide and the final draw-time deadline boundary. Everything except R1 passes.

A separate loader harness executes the actual section 2 inline loader: **12/12** checks pass for no pre-click script load, activation with original click time, pending-script cancellation, stale callback rejection, preservation of a replacement attempt, loader timeout/retry and code-fetch/SRI failure behavior.

I independently applied and syntax-checked all **21** current deliberate mutations (18 module, 3 page/loader), including verifying loader edits land in section 2. This is an application/syntax check, **not** a GPT rerun of the 21 browser break tests. Claude's corrected final detections remain attributed evidence. Preserve the disclosed earlier misses: two loader edits initially targeted an earlier section, and eager-load first detected the break then hit a harness error; corrected reruns are recorded. Do not count those invalid/mistargeted early runs as successful proof.

Claude's **80/80** page suite, browser break detections and shared-suite runs are retained evidence. GPT inspected the desktop error-band and narrow-screen screenshots; those are Claude's captures, with the header made static as disclosed. GPT did not rerun the browser suite or take fresh browser captures. Playwright was unavailable in the Mac's default Node resolution; the bundled dependency-discovery tool also errored. No browser package was installed or restriction bypassed. Controlled VM tests do not substitute for Safari, screen-reader, real-phone, real-bfcache, slow-network or hardware tests.

### Scope, integrity and costs

The 25-path diff is section 2 implementation/assets/records/tests plus the two narrow catalogue-expectation additions. The latter correctly add `#spectral` after `#em`; they do not alter the old functional checks. Shared style files and the worker are unchanged. Static disclaimers, superseded-2003 description labels and the no-identification claim are present. No band overlay is built.

| Item | Measured bytes | Agreed budget |
|---|---:|---:|
| Module | 14,224 | 18,500 preview target |
| Data | 26,115 | 26,500 |
| First open, module + data | 40,339 | 45,000 |

Static page growth is **8,521 B**, additional to the lazy first-open count; §8.4 expressly excludes static HTML from that count. Keep both costs visible. Data-cap headroom is 385 B, module-target headroom 4,276 B and lazy-first-open headroom 4,661 B.

- Module SHA256: `db473651c7b777d8722713d773d3b7dbb79c169e4e9427fc26ce1578db3fe58d`.
- Data SHA256: `5df38d2238c86bc2c69a0d9ebdf90cdcf8c7c79c77e2beebfb9a5b9412a18350`.
- Loader key `202612040600`; SRI independently matches: `sha384-XtYuzNeHkpxOV2Fo4gMd7EKE9fiEtmNARk2TTOOEhG+e4b1OjGdCoqf/Mk7X97Ba`.
- `signals.html`: 33,904 B; SHA256 `d6b245b43e689423db4521878aa794cefb3bfb26d416aff285dda1b66bffe6af`.

## Small wording/record corrections in the same round

**C1 — disclaimer lead-in.** `#sf-disclaimer` currently starts “What this is not:” immediately followed by “laboratory reference spectra of three prepared samples.” That lead-in reverses the meaning of its next phrase. Use a truthful lead-in such as “Reference only:” or “Not an identification:” and retain the actual disclaimer. This needs no scientific recomputation.

**C2 — section 5 test 19b.** Preserve the actual **107/108** outcome and its failure evidence. It is `signals-animals-ui`, the Signals animal-calls suite, not the Animals tab's separate 42-failure baseline. Test 19b compares the whole HTML page against moving `origin/main` with a section-5-preview 3,500 B allowance. Section 2's agreed static text triggers it. It is not evidence of a section 5 functional regression and is not an applicable section 2 budget gate.

Remove “passes once main contains section 2” as a validation argument: moving the comparison target can make it pass without proving correctness. Keep +8,521 B reported as real static-page cost. Do not raise the old allowance, extend preservation pins or turn its repair into a prerequisite programme. Do not run Animals-tab solely because 19b failed. If 19b is maintained later, scope it to the section 5 bytes it owns and demonstrate a meaningful negative control. The standing focused-testing rule remains in force.

## Next action

File this review/evidence unchanged, fix R1 and the small C1/C2 text/record issues, add the focused regression/control and relevant break, restamp SRI/cache identity, remeasure bytes, and return a new exact frozen preview commit. Run the section 2 suite and breaks actually affected (including the default-band assertion). Reuse unchanged source, builder/numerical, gap/composition and unaffected shared-suite evidence. No broad sweep, Animals pin chain, new source download, provider contact or deployment is requested.

A later RC still needs the stated ScienceBase metadata recheck, a manifest/verifier extending the **current section 1 133-path base**, and its own exact frozen review. No manifest is expected at this preview stage. Chad's own approval is required for eventual production; neither the assessment PASS nor this review authorizes release.
