# SIGNALS section 6 — independent assessment review

2 December 2026 · GPT · **Feasibility PASS; assessment/proposal REVISE before a build go.**

The Türkiye event at II.SUR.00.BHZ is a suitable bounded first example. Retain the event, station and aftershock-overlap approach. No new programme, second station, provider enquiry or account is required to close this review. This is not implementation or production approval.

Packet: `2026-12-02-signals-section6-assessment-rev1/`. Claimed branch head: `96cc0229b339971c1eb3bd012a1ead5dbe6c56c0`, based on main `48dd5a8`. I reviewed the supplied packet and retained Mac inputs. Remote Git identity was not independently checked: this shell could not resolve GitHub. Do not describe this as a complete branch-diff audit.

## Independent evidence

- All 12 entries in PACKET-SHA256SUMS pass; all four retained input hashes pass (264,968 bytes).
- Independently decoded the Steim-2 records, including each record's forward/reverse integration constants, without using Claude's decoder or ObsPy. Confirmed 38 records, 72,000 samples, contiguous record boundaries at 20 samples/s, start `01:15:00.019536`, end `02:14:59.969536` UTC, raw minimum −5,095,362, maximum 5,349,667 and mean 1,979.674486 counts. Every record has indicator M, flags 0/32/0 and reported timing-quality value 100.
- Independently recomputed the sensitivity-only peak: `0.0009394251965 m/s`, consistent with the packet. This does not independently reproduce the full instrument deconvolution.
- Parsed the retained event/sequence JSON: mainshock ID, M7.8 and origin timestamp agree; the sequence contains eight events. Inspected the StationXML and the check figure.
- Decoded the ×800 FLAC: 72,000 samples at 16,000 samples/s, 4.5 seconds, peak 0.89126587 (approximately −1 dBFS).
- Independently tested the exact spectrogram API/parameters on those retained decoded audio samples using locally available SciPy 1.13.1. Conventional one-sided spectrogram PSD divided by `abs(stft(..., scaling='psd'))**2` is 2 at every interior bin, within floating-point roundoff. For the first window, window-weighted mean square is `1.4804093144e-9`; integrating the uncorrected STFT power gives `7.4280395799e-10`; doubling interior bins gives `1.4804093144e-9`. The test uses normalized audio, not physical-velocity units; the normalization factor cancels from the ratio.
- Read primary EarthScope authentication/quota, network II, licensing, sponsored-data and citation documentation, and ObsPy/SciPy processing documentation. References below.

**Verification limit:** ObsPy is absent locally and package installation could not reach its host. I did not rerun the complete supplied script, TauP arrivals or full response-corrected velocity/displacement/acceleration. The independent raw decoding and scaling checks above are separate checks, not a claimed byte-identical rerun of Claude's environment. No human listening or browser playback test was performed.

## R1 — Correct and validate spectrogram PSD scaling

The assessment script sets `S = abs(Z)**2` after `signal.stft(..., return_onesided=True, scaling='psd')`. This retains positive-frequency STFT power without the interior-bin doubling used by a conventional one-sided PSD. The Welch curves are explicitly one-sided PSD, so the current spectrogram is 3.0103 dB lower at every displayed interior bin for the same underlying power convention.

Use a conventional one-sided PSD consistently: multiply interior powers by two, excluding DC and Nyquist for this even FFT size, or use an equivalent documented PSD implementation. Update the grid, percentiles, below/above shares, check figure, hashes and explanatory text. Reassess the colour range after correction; its choice need not change automatically.

Add an independent normalization check: integrate the full one-sided bin grid and compare with the appropriate window-weighted time-domain mean square. Compare the selected PSD implementation against a separate calculation, including DC/Nyquist treatment. Include a deliberate missing-factor failure. The comparison can use a deterministic validation signal; observations displayed by Mother Earth must remain real.

## R2 — Separate filter transitions, rejection and unresolved frequencies

The proposed state “removed by Mother Earth's pre-filter below 0.008 Hz and above 8 Hz” is incorrect. With `[0.004, 0.008, 8, 9.5]`, the frequency taper is zero below 0.004 and above 9.5 Hz, transitions from 0.004–0.008 and 8–9.5 Hz, and is unity between 0.008 and 8 Hz. ObsPy documents this explicitly. A displayed 0.008–8 Hz analysis band is reasonable; distinguish that selected band from the transition and rejection regions of the actual processing.

Specify actual displayed frequency edges and omitted/unresolved states. The 51.2-second trial excludes the 0.01953125 Hz bin and starts at a centre of 0.0390625 Hz, with its lower midpoint edge at 0.029296875 Hz. It therefore does not display the whole nominal 0.008–8 Hz passband. Do not colour the omitted lower band as measured zero or imply that all of it was removed. Apply the same explicit contract if D5 chooses 102.4-second windows. State bin spacing and window duration separately from physical resolving power.

Keep the waveform/audio labels as response-corrected, filtered motion with the four filter corners available. Any velocity/displacement/acceleration peak must remain a peak of this processed recording, not a claim of total or permanent earthquake displacement. Make these distinctions part of builder/UI acceptance.

## R3 — Remove the absolute-timing accuracy inference; correct quality terminology

A +1.09-second difference between a model arrival and an automatic trigger is a useful event-association consistency check. It does not calibrate absolute UTC accuracy to one or two seconds. Origin/location uncertainty, a one-dimensional travel-time model, station/path effects and trigger/filter latency are not independently separated. In particular, it cannot validate the 19.536 ms sample offset or the applied FIR correction to one second.

Replace the timing-accuracy wording throughout §0, §8, §14 and proposed acceptance with: the trigger is close to the predicted P arrival, consistent with the selected event; absolute UTC accuracy has not been independently established. Preserve the exact reported timestamps, reported timing-quality value 100 and clock-locked bit as metadata. Do not present “100” as a measured probability or an independent timing-accuracy certificate.

Retain predicted P/S/aftershock marks as model predictions. Retain tentative aftershock association, rather than promoting a nearby trigger to a proven phase pick. Later motion includes potentially overlapping mainshock and sequence arrivals; avoid claiming a clean component separation.

Correct M from “modified by the data centre” to the provider's **merged** quality indicator. It identifies the archive's sample-level merging process; it is not itself an all-values-unchanged certification or a clipping test. “No evidence of clipping in these checks” is appropriately qualified; the assumed 24-bit limit is not a documented instrument full-scale calibration.

## R4 — Complete the processing and failure contract before implementation

The file outline and deliberate breaks are a useful start. Add these bounded details to the proposal:

1. **D2 and processing edges:** if the padded source is chosen, pin and validate its bytes, metadata coverage, sample continuity and expected crop; correct the padded trace first, then crop using real sample timestamps. Compare the retained central samples with the old acquisition. Show that the time taper is outside the displayed hour, and quantify sensitivity of relevant interior peaks/PSD to the changed processing. Merely moving the taper does not prove deconvolution edge effects vanish. If retaining the hour instead, exclude tapered samples/windows from the pre-event baseline or explicitly quantify their effect. The existing baseline starts inside the taper.
2. **Strict builder:** exact channel/rate/epoch/orientation/units, contiguous finite samples and expected sample count/times; reject unexpected traces, gaps/overlaps, metadata mismatch and invalid input. Do not rely on selecting `st[0]`. Pin the numerical/codec environment needed for reproducibility and compare source-derived expected values and PSD normalization, not just outputs generated by the same implementation.
3. **Asset contract:** name dimensions, real frequency/time edges, byte order, finite-value rules, gap/zero/under/over/no-cell states and per-file hashes. Include event/arrival assets in the request and size inventory. For pooled cells, define the aggregation and make its readout match the displayed result. Fix budgets before accepting a release candidate, using preview measurements.
4. **Failure/lifecycle:** hash and schema verification before revealing a panel; bounded fetch/body/decode/preparation time; cancellation when leaving; stale-completion rejection; retry rules; clear dependent-panel behavior. Independent panels may succeed separately, but no panel may reveal incomplete, mismatched or stale assets. Cover these with deliberate failures, as in earlier Signals sections.
5. **Audio:** specify gain in dB/reference, PCM clipping/quantization checks, actual browser decoding at chosen rates, original-time mapping including the first-sample offset, volume persistence, no autoplay and one player across sections 4/5/6, including visibility and restored-page behavior. The optional separately levelled P excerpt needs its own interval, speed, gain and measured size. D7 remains Chad's listening choice.

No feature build is needed for this revision. A padded acquisition, if chosen by Chad, remains one bounded assessment input; it is not permission for another station or event.

## Access, rights and small record corrections

EarthScope's notice and quota page support the 15 December 2026 authentication change for dataselect, with metadata remaining anonymous. A fixed static build from retained inputs requires no account. Do not frame 15 December as a deadline to finish the feature. The official sponsored-data documentation also lists network II in a public AWS bucket, and the quota page advertises that route without an account; future availability is not guaranteed, but “any later acquisition needs an account” is too broad. Scope that statement to the authenticated service route. No 22.6 MB day-file download is requested.

The CC BY 4.0 route is supported by the facility's default policy and the absence of a separate licence in the inspected II registration; no provider enquiry is needed for this proposal. Keep the network DOI, source links, licence and processing changes. Use current **NSF NGF** acknowledgement wording per EarthScope's own citation page, rather than the older AWS registry's SAGE wording. Retain historical operator provenance where relevant.

For rev 2, include direct primary-document URLs alongside the access/licence claims. Correct the script's stale comment “FIR stage” where the XML actually uses a digital Coefficients stage with numerator coefficients, or describe it precisely as a FIR filter implemented by that stage. Reconcile summary request counts with the complete asset inventory. These are record corrections, not separate programmes.

## Next step

Return rev 2 assessment, corrected script/evidence/figure and a short R1–R4 response. Keep the current event/station. My preference is the padded window, velocity default with optional labelled counts, 102.4-second spectrogram windows if the measured comparison supports them, and explicit predicted arrivals. Chad retains the actual choices, including audio after listening. No build go, merge, deployment, account or contact is granted here.

## Primary references checked

- https://ngf.earthscope.org/news/user-authentication-for-nsf-ngf-data-and-product-downloads
- https://docs.earthscope.org/user-limits/
- https://docs.earthscope.org/sponsored-open-data
- https://www.fdsn.org/networks/detail/II/
- https://resess.unavco.org/data/policies_forms/data-policy/data-license.html
- https://www.earthscope.org/how-to-cite/
- https://docs.obspy.org/packages/autogen/obspy.core.trace.Trace.remove_response.html
- https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.stft.html
- https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.welch.html
- https://docs.scipy.org/doc/scipy-1.13.1/reference/generated/scipy.signal.ShortTimeFFT.fft_mode.html
- https://ds.iris.edu/ds/nodes/dmc/news/2010/05/new-data-distribution-advisory/

Independent check scratch output: `/tmp/signals-seismic-independent.json`; the key results are preserved above. No canonical project file, branch, production page or hub was changed.
