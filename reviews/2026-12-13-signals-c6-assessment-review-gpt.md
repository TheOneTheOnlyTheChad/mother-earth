# SIGNALS C6 normal modes — assessment rev 1 review

13 December 2026 · GPT independent review · **REVISE R1–R3; recommended event/station/window and bounded acquisition direction supported. Prepare unattended local downloader (P1) in the same revision.**

Candidate: `b9e84b6bff5b4f64b56696bff24e5796531e1388`, `signals-c6-assessment`, parent main `7c155719f6aee3044830c90d8a32eeb9bcdacc00`. Read the Mac packet at `/Users/chadobie/Documents/Mother Earth/_review/signals-c6-assessment-r1/`. Assessment: 33,945 B, SHA256 `2f27cbf1530314b1633f39876bdb5974a2e50d7f9f5028425564494e883b5d04`. Packet's five entries and evidence's two entries pass their supplied hashes. GitHub's signed-in internal pane confirms the candidate, parent and seven changed documentation/evidence paths; no served path is in that diff. No fresh full Git checkout or independent byte-for-byte comparison of the assessment with its Git blob; shell Git networking failed DNS earlier. No source data requested, response acquired, account changed, code built or production changed by GPT.

## Supported direction

Tohoku 2011 on II.SUR.00.LHZ, 120-hour event and matched pre-event windows, separately loaded spectrum, explicit background limitations and no audio are a reasonable bounded experiment. SUR detections remain unproved until acquisition and analysis. EarthScope's current 2 December notice explicitly retains small anonymous downloads after 15 December; the live quota documentation lists 1 GiB/day by IP and metadata access without an account. Recheck policy on the actual run date; do not confuse the future policy with tested future behavior. The 6,491,456 B body ceiling and 41,592 B estimated first-use sum check arithmetically. Actual waveform sizes, continuity and instrument correction remain acquisition/analysis checks.

## R1 — Reference matching must account for physical splitting and qualify the detection claim

Assessment §§4.1, 5.4, D7 and A7–A8 use one Hann half-width, ±4.63 µHz around a multiplet reference frequency, as the mode-identification tolerance. This is a spectral-window property, not a bound on physical splitting.

I read the relevant methods/results and numerical tables in the original Ding & Shen PDF and visually checked its printed p6 Table 2. Its averaged 0S2 singlets span 0.299958–0.318422 mHz. Against REM1D's 0.30945 mHz, the offsets are approximately −9.492, −4.862, −0.187, +4.385 and +8.972 µHz: only two of five lie inside the proposed tolerance. This establishes a concrete failure of the general tolerance, not a prediction of which SUR components will be visible. The paper uses other instruments and more extensive estimation; its result is not a SUR detection.

Required before acquisition: freeze source-supported mode search bands or component references, handling overlaps and ambiguous neighboring modes explicitly. Separate reference matching, window resolution and evidence of enhancement. Use cautious wording such as “enhanced peak consistent with this mode/band”; the heuristic contrast thresholds do not establish a unique identification or a calibrated significance level. Failure means “not established by this test,” not absence. Keep the 1S3/3S1 region unresolved/ambiguous unless supported; do not unconditionally assert that both components were detected merely because a peak is present. Do not promise that splitting cannot appear in the plotted data; state that C6 does not estimate singlets or splitting parameters.

Define dB as `20*log10(amplitude ratio)`, finite/zero handling, frequency grid used for selection, tie behavior and the local-median exclusion. Report the actual frequency and contrasts separately from the label. For an expanded search region, document treatment of other peaks in the local median. Add positive synthetic components outside the old ±4.63 µHz band and ambiguous/absent-peak controls. Recast the shifted-marker control as a deterministic synthetic check: “materially fewer passes” on unknown real data is not a guaranteed acceptance condition. Freeze all choices before inspecting the acquired spectra.

## R2 — Request bounds and sample acceptance disagree

The two waveform queries have end times exactly 120 hours after their starts, while §5.1/A2 demand 432,000 samples. FDSN defines endtime inclusively and permits data-center-dependent record pruning. A complete integer-second inclusive sequence would contain 432,001 samples; record-aligned responses can contain additional samples as well.

Required: define the analysis windows as half-open intervals. Either request through `2011-03-16T11:59:59` and `2011-03-08T11:59:59`, respectively, or retain the current queries and explicitly trim by timestamps. Preserve and hash the original received bodies; report returned versus retained bounds/counts. Validate actual timestamps, sample rate, timing alignment, gaps and conflicting overlaps before retaining exactly 432,000 unique samples. Padding outside the interval is not an in-window gap/overlap failure. Do not fabricate missing samples or silently merge conflicting records. Apply the same definition to the intentional repeat.

## R3 — Freeze the complete processing and amplitude acceptance rule

ObsPy's documented `remove_response` defaults include `zero_mean=True`, `taper=True`, `taper_fraction=0.05`. The assessment names only the final full Hann, leaves those choices unstated, and allows a higher polynomial to be chosen after control inspection despite describing a fixed method. Specify the actual order, library version/options, response-removal time taper (if used), pre-filter corners explicitly in Hz, final Hann convention, normalization and any edge treatment. Disclose all tapers; do not silently apply or remove the default taper. A justified additional response-removal taper is allowed.

The A8 decaying-sinusoid amplitude check must target the declared window-weighted amplitude, not its initial amplitude. Independent arithmetic for a 0S2 decay using the supplied Q gives a full-Hann-weighted envelope about 0.6391 of its amplitude at the window start, before instrument/finite-grid effects. Define the expected result from the exact chosen pipeline and known synthetic input, with a justified tolerance. Include steady and decaying, on-grid and off-grid checks, and a counts→response-corrected-units check. This review did not run ObsPy or process a waveform. Any later method change must preserve both versions and disclose its reason; do not tune to maximize passes.

## P1 — Owner-requested one-command batch downloader

Chad now explicitly wants preparation for an unattended batch, as with C7. Replace §7.3's browser fetch/save route with a reviewed local Terminal script that writes directly to `_source-data/signals-seismic-c6/`. “All at once” means one invocation with sequential requests, not simultaneous requests or widened acquisition.

Prepare the complete fixed request list and a dry-run summary. The baseline remains two windows, one response and one intentional event-window repeat, expected 1.97–3.94 MB and total received-body ceiling 6,491,456 B; no AWS fallback or extra channels/stations/windows. EarthScope recommends limiting a request to one station/24 h: explain why the tiny five-day LHZ request is acceptable under its volume limit, or predeclare day chunks, counts and caps in the revised list. Chunking must not silently expand the acquisition or aggregate ceiling. Request-list changes must be reviewable before the live run.

One successful anonymous run should need only one start and no Save/Keep prompts. If authentication becomes necessary, stop and prepare the documented account route; no bypass of quota, refusal or sign-in. A normal failure may still need intervention. Keep bounded connection/read/overall deadlines, streaming per-body and aggregate byte limits, no automatic retries/re-fetches, a persistent journal and HOLD, atomic file writes, expected content/format checks and SHA256 receipts. On restart reconcile retained files against the journal before any network request. Missing, altered, partial, unrecorded or unknown-outcome files must stop rather than trigger silent replacement. Do not overwrite originals or print credentials, client IPs or sensitive response bodies. Receipt headers should be an explicit allowlist. Check exact body identity for the intentional repeat; a mismatch holds for investigation rather than silently substituting another result.

Offline controls should cover each limit/deadline, 401/403/429, wrong format/HTML, interrupted transfer, repeat mismatch, corrupt/missing retained file and restart while held, plus a successful complete batch. Return exact candidate/script/request-list hashes, Mac-native offline results and the single command for focused review. This is preparation, not a live downloader PASS. Chad's request is not approval of unseen downloader bytes.

## Small record corrections

- §2.1 says three M≥9 events since 2004, but its own listed ComCat evidence contains two (Tohoku and Sumatra); Kamchatka is M8.8. Correct or remove the count.
- §2.5 says 2025 SUR is in the same epoch: the packet's metadata places it after the 2020 boundary. The stated instrument/sensitivity match, but it is not the same epoch. Do not infer identical full responses.
- A pre-event window is a background comparison; avoid promising the modes “weren't there before.”
- “Ground acceleration” should be described as response-corrected vertical acceleration with long-period gravity/tilt/environmental sensitivity acknowledged; it is not an isolated displacement measurement.

## Evidence, sources and next action

Fresh: packet hash validation; signed-in GitHub candidate/changed-path check; official EarthScope access/terms and FDSN/ObsPy documentation reads; relevant Ding & Shen methods/tables with Table 2 visual inspection; independent planning arithmetic. Reused/attributed: Claude's station metadata, S3 listings, ComCat capture and REM1D transcription. Zenodo record/API retrieval through the web tool failed; REM1D rows/licence were not independently re-fetched in this pass. Their computations were checked against the supplied rows, not the original dataset. No claimed SUR detection, real downloader run, complete-paper replication, full regression or independent live-site test.

Primary sources:
- EarthScope policy, 2 Dec 2026: https://ngf.earthscope.org/news/update-to-user-authentication-requirement-and-download-quotas
- EarthScope quotas: https://docs.earthscope.org/user-limits/
- EarthScope dataselect documentation: https://service.earthscope.org/fdsnws/dataselect/1/
- FDSN dataselect 1.1, Table 1 and response definition: https://www.fdsn.org/webservices/fdsnws-dataselect-1.1.pdf
- ObsPy `Trace.remove_response` signature/options: https://docs.obspy.org/packages/autogen/obspy.core.trace.Trace.remove_response.html
- Ding & Shen, doi:10.4401/ag-6400, especially Table 2 printed p6, Table 3 p7 and Table 4 p8: https://www.annalsofgeophysics.eu/index.php/annals/article/download/6400/6304
- EarthScope facility licence and contributing-provider caveat: https://www.unavco.org/data/policies_forms/data-policy/data-license.html

**Next:** file this review unchanged; correct R1–R3 and the small factual slips; prepare P1 using C7's proven checkpoint/reconciliation pattern; return revised exact head and downloader for a focused review. Event/station/window, no-audio choice and proposed page budgets need not be reopened. No blanket D1–D12 acceptance as written, no live source acquisition yet, and no preview build, merge or deployment. The goal is one reviewed start for the entire bounded acquisition, followed by retained-input validation and science review before any page build.
