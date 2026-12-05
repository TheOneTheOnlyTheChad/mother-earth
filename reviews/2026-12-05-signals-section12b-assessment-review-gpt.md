# SIGNALS section 12B — independent assessment review

5 December 2026. **Feasibility PASS; proposal REVISE R1–R2 before a preview build go.** This reviews a docs-only assessment, not an implementation or release. Chad decides scope and approves; Claude implements; GPT reviews independently. No production action or implementation edit was made.

Reviewed branch `signals-gw-assess`, commit **`49e3f19172ae8acdfab67b101cfc39d310ed7534`**, parent `8f9369fa65dd76ce2de6983820d767becec6a61b`. GitHub's branch and commit API pages were read independently in the in-app browser. All seven changed files in the Mac mirror match the commit's Git blob identities, including assessment rev 1, checklist rev 59 and its four evidence files. The mirror is not a checkout and was left untouched.

The assessment is `docs/concepts/SIGNALS-SECTION12B-ASSESSMENT-AND-PROPOSAL.md`, **35,625 B**, SHA256 `2fe917fe00fd0fb8a1650132778f83cc102deb24dea09360aaea400a12a279d6`. Assessment script **20,736 B**, SHA256 `d2658896be58762742e74505dc4cbbcd0fd1a855344654ad7dac92e547a3bf35`. Results **12,906 B**, SHA256 `acf8178d91a479fd9575edc9cb5d393c422ff2ce75357845263728a743c1d2d5`.

## Verdict and accepted direction

The retained GWTC-1 v3 R1 H1/L1 sample is a reasonable basis for this historical replay. The product/version distinction, public access, rights route, quality/injection disclosure, detector-versus-sky distinction and measured/processed/model separation support proceeding after the two revisions. The 1024-second noise estimate has a clear published-method basis and the longer retained source files need not be served. No new source acquisition is needed to address R1–R2.

The proposed user-started processed-strain audio, explicit transformation labels, one-player rule, non-audio alternatives, off-by-default model and text-only sky location are appropriate. This review does not choose Chad's D1–D12, establish subjective audio usefulness, approve a feature build or approve production.

## R1 — the proposed waveform package excludes the event and the model

**Blocking before build.** Assessment §§7.1 and 10/D8 use −0.6 to +0.2 seconds around **09:50:45 UTC**, and the script's package section implements that literally with `T_REF = 1126259462.0` and `window_rel_tref = [-0.6, 0.2]`.

The resulting absolute interval is **GPS [1126259461.4, 1126259462.2)**. It excludes the event reference at **1126259462.4**, both reported envelope peaks (**1126259462.4243164** H1; **1126259462.4187012** L1), and the entire Figure 1 model support. Independently parsing the retained text files gives:

| Model | Rows | First / last seconds after T_REF |
|---|---:|---|
| H1 | 3,440 | 0.25004979725 / 0.45994969959 |
| L1 | 3,441 | 0.25000780506 / 0.45996874256 |

The check figure correctly shows the event near +0.4 seconds, but it is not a rendering of the proposed waveform-package window. The earlier `display_series_candidates` window is also different: it uses T_EVENT rather than T_REF. Consequently the figure and those initial series checks do not validate the final package crop.

**Required correction:** choose one explicit reference and absolute interval throughout the proposal, package, figure, readout and decisions. For example, **−0.6 to +0.2 seconds relative to T_EVENT = 1126259462.4**, equivalently **−0.2 to +0.6 relative to T_REF**, gives [1126259461.8, 1126259462.6). Retain each model's actual start time when resampling; do not silently force both onto nominal +0.25 seconds. Record the actual first retained sample and spacing for each display array.

Regenerate the affected package results/scales and sizing. Add focused assertions that both event peaks and the intended model support lie within the encoded/displayed interval, and that the figure uses the actual package bounds. A control using the current incorrect crop must fail. The independent reviewer containment check rejects the current crop and accepts the example event-relative crop. It does not implement or endorse a particular final UI.

## R2 — restate the established multi-asset loading and validation contract

**Blocking proposal clarification.** Section 7.3 says “same as sections 6–9”, but only lists generic failure messages and “SRI and size gates”. The current magnetic assessment §7.3 explicitly defines capped reads, validation, failure classes, deadline and generation ownership. Here the panel adds JSON, two image grids and optional audio. Their behavior needs to be concrete before building.

Restate or explicitly incorporate that existing contract, adapted to these assets:

- Nothing optional before Open; module SRI and pinned asset hashes/byte caps. State how JSON, PNG and FLAC bytes are verified before parsing/decoding/use; ordinary image/audio elements do not acquire integrity checking merely by naming it “SRI”.
- Bounded reads and the overall 15-second panel deadline, including a pre-reveal check. Define which assets gate a usable panel; optional audio must not delay the waveform/table, and selected audio can load on user action.
- Terminal integrity/schema failures; retryable network, timeout and draw failures. An optional grid or audio failure remains local, as already proposed, and cannot leave a false ready state or an endless spinner.
- Leave/close/pagehide retires the generation, aborts owned work, prevents late reveal/playback and frees decoded resources. Reopen and retry work. Define separate ownership/deadline behavior for any later audio request.
- A bounded schema: exact product/detector identity, finite times/scales, integer sample and dimension counts, decoded int16 byte-length agreement, actual array/grid time-frequency coordinates, model support and units/view identity. No coercion of null/strings/booleans or unsafe counts; no invented gap filling.
- Focused positive and negative controls for the new asset/schema paths and late-result behavior. Reuse unchanged evidence; no broad test sweep or Animals pin extensions.

This is a docs-only revision request, not a request to implement the loader now.

## C1 — scientific and records wording to tidy with the revision

1. **Frequency precision:** §4.4's “96 Hz (16 Hz bins, so ±8 Hz)” turns bin spacing into an unsupported frequency uncertainty. Say **“maximum displayed STFT bin centred at 96 Hz; bin spacing 16 Hz”**. The 62.5 ms Blackman window broadens the response: its periodic-window equivalent noise bandwidth is about **27.63 Hz**, independently calculated. ENBW is itself not a confidence interval. Likewise the 3.90625 ms hop is not the independent time resolution.
2. **Processing attribution:** describe the pipeline as adapted from the currently linked guide and paper, with Mother Earth's choices stated. The paper scales whitened samples before bandpassing; this script additionally normalizes the bandpassed series using a selected quiet interval. That is a disclosed, reasonable display choice, not an exact reproduction of every guide step. The 1024-second Welch estimate includes the event and should not be called wholly off-source. Keep the quiet-interval normalization distinct.
3. **Notches and equivalence:** “good agreement with published Figure 1 traces” is supported by Claude's supplied correlations; “reproduces” should not imply identical filters or output. Prefer “selected narrow spectral peaks attenuated” over “instrument lines removed”: the notch list is data-derived, not individually identified here, and filtering also affects signal content. The measured ~−193 dB rejection supports negligible aliasing in this display, not mathematically zero aliasing.
4. **Rights record:** remove the incorrect comparison “unlike sections 8 and 9”; the carried section 8 product is CC BY 4.0. Section 3.3 says the GWOSC acknowledgement paragraph was copied into the API evidence capture, but its 44 stored bodies are API/event-API responses and the md5 list; none is the acknowledgement page. Keep a small actual rights/acknowledgement snapshot or correct the custody statement. The public acknowledgement page independently supports the GWOSC CC BY 4.0 route.
5. **Bounds and citations:** label the <10%/10-degree calibration quote as the original discovery-paper statement, not a newly established frequency-dependent bound for these selected products. Retain the current guide's exact source identity when practicable; the tutorials page lists it, which does not by itself prove an active maintenance commitment. Keep the disclosed missing notebook commit pin rather than inventing one.

## What was independently checked

| Check | Result / limit |
|---|---|
| Remote identity and mirror | Branch/commit API read; **7/7** changed files match Git blob SHA1, including records. Parent as above. No served file is in that commit's changed-file list. |
| Mac review packet | **12/12** SHA256 entries pass. Assessment and four evidence files are byte-identical to canonical mirror copies. |
| Retained source custody | **12/12** source sizes and SHA256 hashes match acquisition records; total **261,163,394 B**. Both V2 md5 values match the retained provider md5 list/records. HDF5 signatures checked; HDF5 datasets were not independently decoded. |
| Captured responses | **44/44** bodies match recorded UTF-8 byte lengths and SHA256 values; recorded statuses all 200. This verifies custody, not new live responses. |
| Version/quality metadata | Captured v3 strain list has 24 files; v4 list 0. **24/24** captured quality/injection segment lists match the stated full-interval coverage or the empty L1 NO_CW interval. |
| Time arithmetic | GPS epoch plus seconds minus the historical 17-second offset gives file start 09:50:30 UTC, T_REF 09:50:45 UTC and event reference 09:50:45.4 UTC. The event page independently supports the integer reference; the version HTML discrepancy is real. |
| Figure 1 text sources | Parsed all six files independently. Observed minus interpolated model agrees with residual within **0.000336852 H1 / 0.000146901 L1**, in the published 10^-21 units. This is internal published-file consistency, not a rerun of the strain-processing correlation. |
| Grids | Independently decoded PNG rows, checked chunk CRCs and deflate data: both **615 × 32**, H1 **39** above-scale pixels, L1 **1**, zero below-scale pixels. The supplied combined check figure was visually inspected. |
| Audio | All four file hashes/sizes and STREAMINFO headers checked: mono, 16-bit, **4096 Hz, 16,384 samples, 4 s** each; **52,885 B** total. PCM was not decoded and subjective listening was not performed. Native `afinfo` read H1-original metadata; `afconvert` failed. This is not evidence of a browser/Safari decode failure. D6 and real-device compatibility remain open. |
| DSP methodology | Source code read in full; current GWOSC documentation and the guide paper's relevant processing sections read independently. Full NumPy/SciPy/HDF5 execution was unavailable in this session. Claude's correlations, PSD comparisons, lag, envelope peaks, audio spectra and repeat-run determinism remain **Claude's supplied results**, not independently rerun measurements. |

The system Python and the previously found venv lack the scientific packages; a fresh temporary venv could not install them. The bundled dependency-runtime lookup also failed. Shell GitHub DNS failed, so branch identity was recovered through the in-app browser. These are concrete session limitations, not conclusions about source access or South African blocking. No new scientific source files were downloaded. No independent live site smoke, UI build test or production verification was run; Claude's existing 145/145 and hub checks are reused.

## Primary references read for this review

- GWOSC [technical details](https://gwosc.org/techdetails/): flag meanings, calibration/version caveats and decimation.
- GWOSC [acknowledgement](https://gwosc.org/acknowledgement/) and [tutorials](https://gwosc.org/tutorials/): licence/credit and the currently linked guide.
- GWOSC [GW150914 event release](https://gwosc.org/events/GW150914/): Figure 1 time origin, visualization filters, arrival ordering and model caveat.
- GWOSC [v3 detail](https://gwosc.org/eventapi/html/GWTC-1-confident/GW150914/v3/) and [v4 JSON](https://gwosc.org/eventapi/json/GWTC-2.1-confident/GW150914/v4/): versioned parameters and strain-link distinction.
- Abbott et al., *A guide to LIGO–Virgo detector noise and extraction of transient gravitational-wave signals*, [arXiv:1908.11170, §4/§4.1](https://ar5iv.labs.arxiv.org/html/1908.11170): PSD, taper, whitening and visualization bandpass.

The review evidence archive retains the supplied compact packet, independent reviewer script/results, custody lists and concise web-source observations. Large raw HDF5 files stay in the existing source folder; the archive carries their hashes and paths.

**Next:** Claude revises R1–R2 and the associated wording, refreshes only affected evidence and returns the frozen docs-only revision for focused GPT recheck. Chad's decisions and any preview build go follow that recheck. No merge, deployment, account, correspondence, additional acquisition or hub investigation is authorized by this review.
