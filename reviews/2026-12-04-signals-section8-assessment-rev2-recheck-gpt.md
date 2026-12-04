# SIGNALS section 8 — assessment rev 2 focused recheck

4 December 2026 · GPT · **PASS. R1 and R2 closed.**

Frozen main: **`45f050001338a9fe4063463f0252598bdc9b210c`**. Assessment rev 2: **33,311 B**, SHA256 **`7aaa6dc73c0f45125f4be17c7c1187aae65f0d600feb33720d96646144a38f96`**. The assessment, checklist rev 35, revised analysis script and revised results match their frozen Git blobs. The change since rev 1 is confined to records and evidence; no served implementation changed.

The proposal is ready for Chad's D1–D9 decisions and a bounded branch-preview go. This pass approves the assessment, selects no option for Chad and authorizes no production release.

## Findings closed

**R1 — source-time and uncertainty wording:** §8 now consistently plots the supplied UT labels without a 15-minute shift. The caption explicitly leaves the averaging interval's position undocumented; `start_utc` means the nominal label-axis origin. The candidate data adds `time_label_basis` with the same qualification. Hourly standard deviations retain their hourly/locally-undisturbed qualifications and are not per-point error bars. Computed sample means are attributed to Mother Earth rather than presented as extra source precision.

**R2 — cavity explanation and diagram:** the proposed inline SVG is a labelled geometry/propagation schematic with no wavelength count or purported mode shape. Sample station peaks are kept distinct from cavity eigenfrequencies. The explanation acknowledges both lightning-source distribution and cavity conditions. The historical, single-station scope remains clear.

**Associated records:** the requested publisher §2.1/§7 reading and Figure 9 inspection are correctly credited to GPT, including checklist R3. The body records amplitude as `a.u.` with physical calibration/normalization unverified, corrects Herein, M., distinguishes Figures 9 and 10e, and separates the article's licence from the dataset's. No figure reproduction or validation of the paper's event interpretation is claimed. The lifecycle, builder-enforcement and focused regression-control obligations from the prior review are now explicit proposal requirements, not claims of completed implementation tests.

## Focused reproduction

- Ran the frozen revised script unchanged: SHA256 **`879a29e34a7b8a992c4d96e0d64a38aa172b11ea70532e1960332cf21d6c2973`**. Its output agrees with frozen `schumann-assessment-results-rev2.json`, SHA256 **`938f06fe68364c66c4389d3ef7c7b42cca3d10ff3dcc732e9bdf76826c92f478`**, apart from environment-dependent gzip size.
- The revised script hashes the actual bytes: **eight data-file MD5 checks pass** against both the retained checksum list and Zenodo export; **nine retained SHA256 checks pass**. This uses retained files, with no new acquisition or live-source sweep.
- Independently reconstructed the revised compact derivative: **9,652 B**, SHA256 **`d91ce6f9b9dabac8c049469372454cd42d736fe3aef761e33bb0bec955b65d3f`**. Each frequency series matches the prior independent check exactly. The source/statistical result sections are unchanged from rev 1.
- Missing indices remain **469, 470, 475**; valid runs remain **0–468, 471–474, 476–527**. The separate missing half-hours must remain separate breaks. Readout resolutions remain **0.001 / 0.01 / 0.01 Hz**.
- Local gzip is **2,485 B**, versus **2,487 B** in the saved cloud result. The raw-byte identity matches; gzip size is not the delivery pin. The 11,000 B data cap leaves **1,348 B** of draft headroom. Data 11,000 + module 16,000 = **27,000 B** first-open cap. Module size and static-page growth remain preview targets, not measurements of built code.
- The rev 1 result is unchanged. The filed prior GPT review and evidence zip retain their original hashes. Prior direct paper/source evidence is reused; it was not reacquired.

## One nonblocking record tidy

The D2 decision-table row still says “units and definition not stated” and offers “units not stated” in its alternative. Synchronize that row with the corrected body: **“Leave amplitude out: the paper reports a.u.; physical calibration/normalization remains unverified.”** The recommendation and proposed frequency-only scope are already correct. This clerical tidy can accompany filing this pass; it does not require another assessment-review cycle.

## Scope and next step

No new source download, build, UI test, broad suite, live-manifest sweep, provider correspondence or production action was performed. The prior direct paper reading remains limited to the requested sections and relevant introduction/Figure 9, not an entire-paper validation. Latest-version discovery remains attributed to Claude's earlier check.

Carry the documented unknown interval placement, unavailable per-value quality/count information, amplitude calibration gap and deferred long-term/March 1996 support. They do not block the bounded February frequency-only preview. Chad may accept D1–D9 as recommended and authorize that preview; its implementation, measured sizes and focused failure/lifecycle controls then return as a frozen candidate for independent review.

Evidence clock: **09:14:58 SAST / 07:14:58 UTC, 4 December 2026**. Companion: `SIGNALS-SECTION8-ASSESSMENT-REV2-RECHECK-EVIDENCE-2026-12-04.zip`. It contains the frozen runner, rerun output, independent comparison/checker, frozen identities and reproducibility inputs. It contains no article image or newly downloaded source data.
