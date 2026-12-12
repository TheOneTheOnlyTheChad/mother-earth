# SIGNALS C5 assessment rev 1 — independent GPT review

12 December 2026 (SAST). **Verdict: REVISE the assessment; support MBAR and the scientific direction.** This is a planning review, not an acquisition or build approval.

## Candidate and scope

- Branch: `signals-c5-assessment`.
- Exact reviewed head: `963b762c3d76d098c6956463a1ed12335efd6c9c`.
- Base/main: `9cb17b1bd8ba563cc15d6936be70e4741d397068`; both remote heads independently checked during this review.
- Assessment: `docs/concepts/SIGNALS-C5-SECOND-STATION-ASSESSMENT.md`, rev 1, 31,291 B, sha256 `a64acd02bf818fbcebcff4b1a393d30fa8f0d2f18f609e7408584c1be9b26065`.
- Mac packet equals the Git assessment byte for byte. All five evidence hashes in its SHA256SUMS pass. The branch diff contains ten documentation/evidence files and no served-code or asset change.

Chad supports the recommendations for D1–D9 subject to this review. The explicit separate acquisition go in D7 remains outstanding. C1, its protected preview and its public gates remain unchanged.

## Findings that support the proposal

**Station choice (§2):** II.MBAR.00.BHZ is a useful first choice: shorter distance, similar event-to-station azimuth, same II network provenance, and encouraging daily quality metadata. Independent WGS84 calculations give MBAR 4,237.791 km / 190.2155° and SUR 7,887.441 km / 194.4824°, consistent with the table. Different paths, instruments, local geology and response uncertainties still matter; similar azimuth does not isolate distance as the sole cause of waveform differences. Waveform and full-response suitability remain conditional on acquisition.

**Access (§4):** the official 2 December notice explicitly retains small anonymous downloads after 15 December, and the current quota documentation identifies anonymous dataselect access and a 1 GiB/day allowance. The proposed 2,297,152 B body ceiling fits well below that allowance. Shared-IP quota use can still affect access. Preserve the existing free-account fallback; no new account decision or provider enquiry is needed for this assessment. The EarthScope licence route is consistent with the existing II/SUR treatment, conditional on no earlier restrictive terms, with attribution, licence link and changes stated.

**Scientific view (§8.2):** support two response-corrected velocity envelopes, common UTC axis, shared amplitude scale by default, explicitly labelled per-trace scaling, predicted P/S/aftershock marks, nominal-speed surface-wave times in text, and sequence-overlap warnings. Keep automatic onset association in the records. It is not independent clock validation or two-station earthquake location. The recorded predicted differences are internally consistent; I did not independently execute TauP.

## Required revisions

### R1 — Make the SUR data contract and request budget implementable (§8.3, §9)

The existing `signals-seismic.js` keeps `S.vel` in a closure. Its frozen `__sgSeismicState` exposes status getters, not the envelope; `__sgSeismic.open` is a load action. Therefore “reuse from §6’s loaded state” has no current interface. It conflicts with promising an unchanged parent module while budgeting a three-request warm path.

**Recommendation:** let the comparison own an independent, pinned, hash-checked SUR-envelope request. Budget four requests and at most **78,800 B** on every comparison open (component caps sum to 77,600 B). Do not promise cache savings as an accepted request-count contract. Update the button estimate from “about 0.05 MB” to match that maximum. This preserves the existing §6 module and first-open assets. If choosing a bridge instead, specify and review its actual interface, lifecycle, parent module/SRI changes and revised budget; do not retain the current byte-identity claim for that module.

Clarify that the existing first-open module/data request bytes remain identical; the proposed new button necessarily changes the HTML. Test comparison before and after the parent loads, after parent failure, and on close/reopen.

### R2 — Use one bounded load attempt (§8.3, §9–§10)

Twenty seconds **per fetch** does not bound a module plus several bodies, hashing, validation and rendering. The existing §6 module already describes one generation and one 20-second deadline.

Specify one absolute **20-second deadline from comparison click through final reveal**, covering lazy module loading, all required bodies, hashes, schema checks and drawing preparation. Treat 15 seconds on a fast connection as a performance target, not a substitute deadline. Allow at most one retry for the whole failed network attempt; no retry for hash/schema/science failures.

All late completions must verify generation, active view and deadline before committing both traces, axes, marks and readout together. Define cancellation on leaving/closing/hiding the view and page exit. Add meaningful delayed-body, delayed-hash/preparation, late-module, close/reopen and stale-generation controls; demonstrate no late partial or mismatched reveal.

### R3 — Pin the exact processing and time semantics (§8.1–§8.2, §10)

The SUR builder explicitly uses `remove_response(..., output="VEL", water_level=None, zero_mean=False, taper=False)` after manual demean/detrend/Hann taper. ObsPy defaults the last two options to True. Rev 1 omits them while calling its method identical. State False/False explicitly so the proposed MBAR processing does not apply a second demean/taper. Pin the processing version and relevant parameters.

Define the accepted padded sample interval, boundary trimming and native sample-grid offset. A service request’s endpoint does not by itself establish exactly 192,000 usable samples. Accept only continuous, correctly timed native samples; distinguish permissible boundary trimming from missing-data repair. Keep the displayed 144,000 native MBAR samples without interpolation. SUR starts at **01:15:00.019536 UTC**, not at the integer second; plot each station using its actual retained first-sample time.

The document already requires an offset fixture and states the envelope bins start from the cropped first sample. Extend that contract: the readout identifies each **one-second bin interval**, rather than suggesting its min/max is an instantaneous 0.1-second measurement or an onset pick. Preserve 40-versus-20-sample bin disclosure. Name or reference exact existing STA/LTA parameters and the predeclared association rule; absence of a convincing trigger means inconclusive association, not clock failure. Retain the records-only outcome.

### R4 — Correct metric precision and qualify headroom (§0, §2–§3)

The claim that daily SUR extrema match the retained waveform “to the count” is false at the precision supplied. The metric strings are **5.34967e6 and −5.09536e6**, which parse as 5,349,670 and −5,095,360; the retained reported extrema are 5,349,667 and −5,095,362. They are **compatible with the metric’s rounding**, not exact integer matches. That compatibility alone does not prove the same extreme sample occurs inside the hour. Correct every occurrence; do not call it exact validation of the service.

Ratios to an assumed 24-bit word are planning indicators. They do not establish actual datalogger headroom or absence of clipping. Likewise, KMBO’s higher counts-per-m/s does not alone establish less usable headroom without its full scale and input. Retain the preference for MBAR on the stronger geometry/provenance/quality grounds and leave acquisition-window clipping checks conditional. The proposed “no evidence of clipping” conclusion belongs after those checks, not before the waveform exists.

### R5 — Make the acquisition procedure match the approved route (§4–§5, D7)

The three named requests and their ceilings are acceptable as a proposed list: waveform ≤1,048,576 B; response ≤200,000 B; deliberate waveform repeat ≤1,048,576 B; total ≤2,297,152 B. Estimates are not exact file sizes.

Resolve “browser pane fetch” against the standing Chrome download / Chad-clicks-Keep workflow before asking for acquisition go. State the supported route, one request at a time, and how a response-body ceiling is enforced before accepting a file. Do not imply a body-size ceiling guarantees identical wire bytes or zero transport overhead. Keep a durable per-request receipt/checkpoint and check whether a timed-out action completed before retrying. Request #3 is the intentional repeat; no accidental batch replay.

For **429/quota exhaustion**, respect Retry-After and stop/wait; do not switch identity or route to bypass the quota. Reserve the existing account fallback for a genuinely authentication-required route after recording the refusal. Keep private retention, independent hashes and no token disclosure.

## Decision recommendation

| Decisions | Recommendation |
|---|---|
| D1–D6 | Support as proposed, subject to R3/R4 wording and explicit processing details. |
| D7 | Support the named three-request list and ceiling after R5; still requires Chad’s separate acquisition go. |
| D8 | Revise under R1/R2: recommend comparison maximum 78,800 B / four requests and one absolute 20-second attempt deadline. Other proposed component caps are reasonable planning caps, to be measured in preview. |
| D9 | Support the separate lazy comparison button with existing §6 first-open assets preserved. |

Return a focused rev 2 against R1–R5. No waveform or response acquisition, website build or deployment is authorized by this review.

## Evidence and limits

Fresh GPT checks: remote candidate/base identity; docs-only diff; Mac/Git assessment identity; all packet evidence hashes; independent WGS84 geometry; byte-cap arithmetic; metric precision; current main’s parent interface and explicit SUR processing flags. I independently read the primary documentation below. Supplied daily metrics, station rows and computed TauP tables are Claude’s retained evidence. I checked their identities and numerical consistency, not a fresh scientific-data acquisition.

Not run: TauP/ObsPy processing, waveform/response reads, UI suites, live verifier, browser interaction or performance measurements. No provider contact, account use, production write or new waveform/response download.

Primary sources read on 12 December 2026:

- EarthScope, 2 Dec notice: https://ngf.earthscope.org/news/update-to-user-authentication-requirement-and-download-quotas
- EarthScope quota documentation: https://docs.earthscope.org/user-limits
- Network II: https://www.fdsn.org/networks/detail/II/
- EarthScope/GAGE data licence: https://www.unavco.org/data/policies_forms/data-policy/data-license.html
- ObsPy remove_response signature/defaults: https://docs.obspy.org/packages/autogen/obspy.core.trace.Trace.remove_response.html
- EarthScope dataselect documentation (not a waveform query): https://service.earthscope.org/fdsnws/dataselect/1/
