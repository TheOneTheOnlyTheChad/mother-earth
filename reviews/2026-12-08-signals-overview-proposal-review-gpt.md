# Signals overview proposal — focused independent review and completion direction

8 December 2026 · GPT · **Feasibility PASS; REVISE R1–R4 before build.**

Candidate supplied by Claude: `signals-overview-assess`, head `59f3f735091a362c6204ce0b0b6d9b588201a3d2`, reported parent main `bdcea3b858a9c5d7cee23be4b5c52d14d464297d`. Reviewed the Mac proposal directly: 11,405 B, SHA-256 `d369f7dea24b6397bdadebc01838bec0b52d899cf6ee788ec232ec33784fc200`. These bytes match Claude’s supplied size/fingerprint. Remote branch/ancestry and the Project copy were not independently checked in this review.

## Direction from Chad

The first-slice milestone remains a valid historical release milestone. It is not the desired final Signals experience. Chad now wants the fuller information and useful extensions contemplated by the spec, with explicit completion criteria, sensible testing and orderly GitHub branches. “Optional/deferred” records previous scope decisions; it does not by itself settle the future priority of those additions.

Revise the active roadmap accordingly, preserving the original spec and release evidence. This direction does not activate ionosphere, reverse the cancelled receiver capture, authorize new source acquisition/contact/spending, or approve production.

## What works

One collapsed overview on Signals, four independently labelled panels, physical-family grouping, section links, a static text alternative and no amplitudes are a sound design. Separating signal frequency, observing band, sampling interval and record duration is essential. Reuse retained sources. Reference-only 1030/1090 MHz marks are appropriate if their reference status remains explicit.

Recommendations for O1–O5: O1 collapsed block; O2 separate cadence/duration panels; O3 dashed reference marks; O4 approximate per-clip descriptions, correctly qualified; O5 retain the proposed caps as targets until an actual preview measures them. This is a recommendation for Chad, not his acceptance.

## R1 — include the complete ranges and define what each mark means

Panel A’s proposed lower limit is 0.01 Hz, but its seismic unity band begins at **0.008 Hz**. Set a domain that contains all selected endpoints, including that one, and check reciprocal secondary-axis endpoints and ordering. A range-containment control must reject the present clipped domain.

The legend’s “solid bar: measured range” overstates several different things: swell frequency-bin centres, underwater spectrogram coverage, approximate animal energy/features, Schumann observed peak extrema and the GW paper’s approximate sweep. These are not equivalent measured bandwidths. Name each row’s meaning and distinguish analysis/display coverage, observed features, processing/search ranges, nominal receiver/passbands and explanatory references. The caption about overlapping bars is useful but does not replace these labels.

Animal descriptions must remain approximate features of these clips, not species-wide bandwidths or complete occupied bands. Preserve the relevant source quality qualification, particularly the blue-whale clip’s compromised low-frequency calibration/quality interval. No new acoustic analysis is requested.

## R2 — preserve spectral gaps and the distinction between retained and displayed coverage

The proposal draws a solid USGS “valid channels” span of 0.2481–2.976 µm. The retained data contain different valid extents by sample and internal deleted channels: kaolinite has three internal deletions, grass four; hematite extends below the released plot’s **0.25 µm** lower axis boundary. A single solid coverage bar would imply continuous coverage that is not present and confuse retained-channel extent with visible plotting extent.

Choose explicitly: a labelled envelope with “gaps omitted; per-sample coverage differs,” or separate sample marks that preserve gaps. If claiming the range actually shown, respect the released plot bounds. Keep primary wavelength values and correctly reverse endpoints when converting to frequency. No new spectral data is needed.

## R3 — define source sampling, display sampling, averaging and duration consistently

Panel C currently says how often a value is recorded or summarised, but combines several stages. The GW source is **4096 samples/s**, while the released plotted series is **2048 samples/s** (`dt_s = 1/2048`). Blue-whale source audio is **2000 samples/s**, playback is resampled to **4000 samples/s**, and its STFT uses the original 2000 samples/s. Label the stage explicitly; show source and plotted/processed cadence separately where they differ, or choose one consistent basis with the other stated in text. Do not mistake resampling for added measurement bandwidth.

A 30-minute record-label step, a 30-minute averaging window and a raw sample interval are distinct. Preserve the existing uncertainty about placement of Schumann averaging windows relative to their labels, and the swell timestamp convention. Acquisition duration is not established merely by multiplying record count by nominal cadence.

Panel D should state its duration convention. A seven-calendar-day selection, first-to-last label span and exact sample-supported clip interval differ. Rounded labels such as “about 7 days” and “11 calendar days” are acceptable when the exact labels/interval remain accessible. For animal duration rows, map each duration to its named clip; the ascending list reverses the A–D recording order. Keep GW’s 0.8 s view distinct from its 32 s input files and 4 s rendered clips.

Add focused checks that detect source/display-rate substitution and duration-to-clip mismatches. No new waveform or source download is needed.

## R4 — state the lazy-load and fallback contract before implementation

The proposed loader needs a numeric end-to-end deadline, failure/retry behaviour, section-leave/hidden/pagehide retirement, stale-callback rejection and singleton behaviour. A small module still has these lifecycle requirements. Reuse a suitable reviewed pattern and give the concrete contract; a delayed timeout must not allow late reveal. A recommendation is one **20 s deadline from Open through module handoff and drawing**.

Clarify what remains visible with script disabled or module loading failed. The static accessible table must exist without the optional script, with usable section links and units. Define keyboard/touch use and a readable narrow layout without colour-only distinctions. Use one maintained set of row definitions to prevent figure/table drift, while keeping the fallback in static HTML.

The proposed test “no amplitude words” is too lexical: contextual statements that amplitudes are not compared are legitimate. Check absence of amplitude axes/encodings in the overview. Similarly, “no ionosphere mention” should be scoped to the new overview; existing legitimate page references remain. Retain the existing private-exclusion release check rather than replacing it with a word search.

## Budgets and testing

Retain targets: module/first Open ≤12,000 B; HTML growth ≤3,000 B; CSS growth ≤600 B; module-only request. A fully useful static table must be included in measured HTML growth. If those caps conflict with the accessible design, disclose actual bytes and propose a justified change before accepting an overrun; do not remove needed meaning to meet a guessed budget.

Do not cite historical radioastro check 0b as the overview’s growth acceptance. Measure the overview delta directly against its frozen integration base. A historical gate may coincidentally pass while measuring a different change.

Select tests from changed behaviour and actual shared dependencies. Add axis containment, range semantics/gaps, cadence stage, fallback, source-value and loader-lifecycle controls, demonstrating that the new checks detect their respective faults. Reuse unchanged processing/source/release evidence. Navigation checks should cover affected links/shared behaviour; the full 3,886-case suite is not an automatic requirement solely because HTML changes. Private exclusion is retained at the public release boundary. Carry device/accessibility/performance limits with their actual scope.

## Roadmap and repository housekeeping

Create an active revision of the remaining Signals plan, linked from the master spec/checklist. Preserve rev 1. Give completed work a concise checked-off entry and release pointer; give remaining work an intended experience, deliverable, source/rights state, dependencies, acceptance criteria and recommended order. Include band overlays, solar imagery pairing/e-CALLISTO, terrestrial calls, second seismic station/normal modes, radar/Sentinel-2, South African/directional ocean data, Schumann amplitude, astronomical spectrum and the shared overview. Explicitly retain blocks and cancellations, and distinguish useful valid data from information that cannot yet be supported. Track real user-facing fixes separately from stale test definitions and uncertain findings requiring characterization.

Prepare a branch inventory: active unique work, held/private work, merged redundant work and obsolete work. Prove containment and preserve unique commits/inputs before proposing deletion. In particular preserve unmerged Sun/Animals/other work. The seven known merged Signals branches are cleanup candidates, not evidence of seven unfinished features. Honour the earlier branch-deletion safety refusal; do not retry another interface to bypass it. GPT has not performed a new branch inventory or authorized deletion here.

Do not combine the broader roadmap revision with the overview implementation payload. The next return is the short corrected overview proposal and active remaining-work plan for focused review. Production remains an exact-candidate approval step.

## Review boundary

Read the master spec, current rev-91 checklist/close-out, proposal, relevant released SOURCE.json records, GW/spectral data and selected module/page definitions directly. Independently checked the proposal hash, clipped-axis arithmetic, GW source-versus-display interval, animal rates/duration mapping and spectral extents/internal nulls. Supporting extracts and input hashes are retained in the paired evidence archive. No broad suite, current full manifest verification, new scientific acquisition, provider contact, build, branch mutation, merge or deployment occurred. A supplementary line scan referenced an absent historical module filename; that was a local path error, not a product/test failure, and was not used as evidence.

Reuse Claude’s attributed 06:14:06–06:14:56 SAST full verification (manifest_ok true, 158/158), prior GPT G8 smoke and the later bounded hub triage. No new live checks or resolved root causes are claimed.
