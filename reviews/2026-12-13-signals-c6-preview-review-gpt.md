# SIGNALS C6 preview review — 13 December 2026

**PASS for the C6 preview at `726362a3c90bad77545b0e017ab30ab13cc39004`. Recommend release-candidate preparation, not production approval yet.** REGISTER, the real release manifest/verifier pins and final RC review are still required. Two bounded test/scope items below should be handled during RC preparation.

Candidate identity and parent `7f74e26804aef1177c0499323222da0a0670818d` were checked in GitHub's signed-in pane. All **71 packet hashes** match. This review covers the actual private Mac packet and a local read-only browser preview; it is not a deployed-site check.

## Fresh independent checks

- The served spectra are **exactly one float32 cast** of every amplitude in the previously reviewed float64 event/background spectra. Independent standard-library calculations reproduce all seven selected peaks and decisions. Largest contrast change: **5.650769843157377e-7 dB**. All unrounded JSON rows equal the reviewed real-run rows exactly; the ambiguous region and two failures are preserved.
- Module/data pins and the module's SHA-384 SRI agree. The envelope contains 720 finite ordered min/max pairs. The builder uses the reviewed response-correction function and checks that the same series reproduces the accepted spectrum; this scientific rebuild and its 17/0 tests are Claude's evidence, not a GPT rerun.
- Module **15,879 B**; three data files **6,152 + 14,656 + 5,760 B**; first-open payload sum **42,447 B**, within 45,000 B. SOURCE.json is **3,473 B**. No audio code or asset is introduced.
- Against the Mac main served baseline, `signals.html` is **+2,467 B** and `sources.html` **+2,339 B**. Both diffs are insertions only: no pre-existing line changed or deleted. This agrees with the reported base because the intervening assessment/processing commits have no served changes. All listed caps are met. First-open network request/timing measurement is Claude's evidence; GPT independently checked payload sizes and inspected the loader's four-request path.
- Read the builder, module, inline loader, C7 historical-gate change, relevant tests, logs and manifest tool extension. The module verifies pinned bodies and schema before revealing the view; loader and module preserve the click-relative deadline and generation checks, abort stale loads and reveal only a fully built inert view. Existing failure/mutation evidence is attributed below.

## Fresh browser smoke

Served the exact packet with read-only fallback to the main mirror for unchanged dependencies. Verified:

- C6 initially unloaded, with the mechanical/Schumann distinction visible before loading.
- First open succeeds and displays five passing regions; all seven table rows and qualified labels appear.
- The envelope, aftershock marker, spectrum, period scale, reference lines, background comparison and shaded regions render.
- Home/End move the keyboard readout to the valid display-grid endpoints, 0.2002 / 1.1997 mHz. Log switching updates the scale.
- Close clears the view; reopen succeeds with all seven rows.
- Inspected the chart at desktop and at a 390 px viewport; the plot renders in both. Restored the viewport afterward. This is not physical-phone or accessibility certification.

## Decisions and RC carry

**P1–P3 accepted:** the envelope is explicitly a filtered response-corrected display with edge tapering, not an unfiltered trace or fitted decay. The pinned JSON can carry page wording; no module-cap increase is needed. Keeping 0.1904–1.25 mHz in the data for test flanks while displaying 0.2–1.2 mHz is correct. Separate assets/SOURCE.json preserve the existing §6 and C5 builder contract.

**T1 accepted:** C7 0g/0h appropriately move to historical checks on C7's reviewed commit pair, preserving the 2,500 B limits and outside-insertion equality. The code retains ancestry/merge checks and adds targeted fault controls. Claude records historical-gates 56/0 and C7 suite 89/0; GPT inspected these records and the migration but could not rerun Git-object gates from the mirror, which is not a checkout.

**RC test housekeeping:** two reported failures remain: C5 compare 15b (Sources growth) and C2 spectral-OLI 0d (page growth). Their historical baselines make later additions fail by construction; they are not evidence of a C6 data or runtime regression. Recommend freezing these remaining historical page-growth assertions on their own reviewed candidate/base pairs, with the **original caps and predicates retained**, while keeping live C6 size checks and current-tree functional checks. Add focused over-cap fault controls and return the measurements in the RC evidence. Do not disable them or raise caps merely to obtain green results. The existing full-spectrum and C6 functionality tests should remain unchanged.

**RC scope housekeeping:** GitHub's candidate changed-file inventory includes `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`, an unrelated historical screenshot omitted from the C6 change discussion and review packet. Its diff panel reports 165 B; GPT's retained Mac historical image is 105,003 B. The remote parent blob was not independently compared, so this is a scope/preservation query, not a conclusion about the cause. Restore that historical path to its parent bytes for the RC unless a documented intentional change is independently justified. Preserve the original evidence; no screenshot rewrite is needed for C6.

For the RC: file this review unchanged; finish REGISTER/release records, generate the 192-path manifest and verifier pins from a clean export, show exactly five added/two changed/no removed served paths, carry the scoped test/screenshot resolution, and return the exact RC commit to GPT. Preserve approved C6 served bytes unless a disclosed necessary correction is reviewed. **No merge, deployment, acquisition, retuning or cleanup is approved by this review.** After an accepted RC and Chad's production Approve line, perform release checks and independent post-merge verification before close-out/cleanup.

## Evidence and limits

Claude's inspected evidence: builder check and tests 17/0; C6 UI 104/0; 23 mutations each failing (20 before two extra stale-load assertions, three rerun afterward); C7/historical tests and other SIGNALS logs. GPT did not rerun those suites or the ObsPy builder: this session lacks the required Playwright/science runtime and full Git checkout. Fresh independent numerical/pin checks and browser smoke are distinguished above. No slow-network faults, screen-reader test, Safari, real BFCache, live Pages or compression measurement is claimed.

Review evidence archive contains the submitted packet, independent checker/output and browser observation record. No private original waveform, assembly, response XML or float64 spectrum is included. All existing C1 protections and programme deferrals remain in force.
