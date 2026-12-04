# SIGNALS section 8 — independent assessment review

4 December 2026 · GPT · **Feasibility PASS; proposal REVISE (R1–R2).**

Frozen main **`edd82c521945cca134a9e3367a37824bf75c6f3d`**. Assessment rev 1: 25,276 B, SHA256 **`3d898e651f09b134b092376fab80049660dfaa881c28a0b7b4d3df38a824826a`**. The assessment, checklist rev 34 and all three evidence files match their frozen Git blobs. The six changed paths since `9325e37` are records/evidence only; no served implementation changed.

The proposed three-panel historical frequency view is feasible. The retained data, day-major ordering, gaps, numerical precision and draft delivery measurement check out. No new scientific data acquisition or broad test sweep is needed. Two targeted presentation corrections are required before the proposal is ready for Chad's decisions: use one consistent source-time interpretation, and revise the explanatory diagram/science framing. The paper-reading gap can now be recorded as resolved for the requested sections; the resulting record corrections are listed below.

**Independent checks completed**

- **Nine retained SHA256s pass**, including the metadata export. I computed the **eight actual data-file MD5s** and compared them with the retained Zenodo export; all pass. The current Zenodo page visibly lists the same eight checksums. The export itself has no publisher MD5 pin and is not counted among those eight checks.
- Executed the unchanged frozen `analyse_schumann.py`, SHA256 `3608b1c8fd01722afc8f9098d741f0eb79a9eede6e4284b405d4e4f65253a438`. All source/statistical result objects match `schumann-assessment-results.json`; only the gzip byte count differs by environment: **2,409 B here versus 2,411 B saved**. Raw bytes reproduce at **9,563 B**.
- A separate standard-library CSV/Decimal checker verified all six February files: exact 11-day header, 48 source UT labels, 528 slots, 525 valid values, the same three missing slots, extrema, means and frequency quantization. Missing zero-based indices are **469, 470, 475**: 19 February at **18:30, 19:00, 21:30 source UT labels**. Each line has three continuous runs: indices **0–468, 471–474, 476–527**, of lengths **469, 4, 52**. Do not turn the entire 18:30–21:30 span into a continuous gap.
- Independent day-major serialization, including the draft source metadata, reproduces **9,563 B** and SHA256 **`791398269d67f736134264a393eaa9807061c6a07b97906afa702cca2ecbf12b`**. The proposed 11,000 B data cap has 1,437 B of draft headroom; 11,000 + 16,000 = 27,000 B. Final-schema size must be measured again before its pin is frozen. The module/static-growth figures remain estimates.
- Directly read publisher full text for **§2.1 and §7**, plus the relevant introduction, and visually inspected **Figure 9** on Wiley. This was not a summarising fetch. Also directly read the WMO variable page. The publisher route worked although the NSF route failed.
- Direct browser inspection of Zenodo confirms **version 2.0, open access and CC BY 4.0**. Its versions widget failed during my visit, so the latest-version discovery is Claude's earlier check, not a fresh independent versions-API result. The CC licence deed supports the stated reuse route with attribution, a licence link and change disclosure.

**R1 — Make the time and uncertainty wording consistent**

Location: §6.1, §8.1, §8.3 and D3.

The proposal correctly records that the interval-label convention is unknown, but its proposed caption also says the source labels each half hour **“by its start hour.”** That asserts the very convention that has not been established. The files contain a UT label and a value; the 30-minute cadence does not establish whether the value's averaging interval starts, ends or is centred at that label.

Replace the caption with wording such as:

> Thirty-minute mean peak-frequency values, plotted at the source's UT labels. The averaging interval's position relative to each label is not documented.

Keep points at the supplied labels; do not shift them by 15 minutes. Describe `start_utc` as the origin used to reconstruct the **nominal source-label axis**, not proof that the first averaging window begins at midnight. A field such as `time_label_basis` in the source metadata or an equally explicit static explanation can preserve this distinction; no new file is needed.

The source's four-significant-figure format is correctly identified. Retain 0.001 / 0.01 / 0.01 Hz readouts, and keep numerical resolution separate from uncertainty. The static table's hourly standard-deviation ranges must retain **hourly** and **locally undisturbed conditions** labels and must not become error bars or an accuracy bound for each half-hour point. Computed multi-day means should be labelled as calculations over 525 supplied values, not extra source precision.

Acceptance: corrected caption, axis-origin meaning and static uncertainty wording agree; source labels and missing indices remain unchanged. No data re-acquisition or numerical sweep is requested.

**R2 — Correct the illustrative cavity contract and qualify the explanation**

Location: §8.1 and D5.

Keep the Earth/lower-ionosphere/lightning diagram, but remove the promise to draw **“the first mode … as one wavelength around the planet.”** A schematic propagation path is useful; presenting a one-loop sinusoid as the actual first-mode field pattern introduces an unsupported quantitative interpretation. “Illustrative” and “not to scale” do not explain which physical claims are being simplified.

The simplest correction is a static geometry/propagation cartoon with **no wavelength count or purported measured standing-wave pattern**. Label any curve as a schematic path, and keep sample-mean peak labels separate from cavity eigenfrequency claims. A later exact modal illustration would need an appropriate spherical-field model; it is not needed for this chunk.

The paper explicitly distinguishes observed peaks from cavity eigenfrequencies and identifies both source geometry and cavity properties as influences. Replace the unqualified “Shifts … follow where and when thunderstorms are active worldwide” with a short qualified explanation, for example:

> Lightning excites the Earth–ionosphere cavity. The peak frequencies estimated at this station depend on the lightning-source distribution and on conditions in the cavity.

Keep the one-station, historical, no-strength-inference framing. This revision does not require adding model curves, lightning maps, an attribution of each plotted excursion, or any event interpretation.

Acceptance: the diagram makes no exact wavelength/mode-shape claim and the prose does not make lightning distribution the sole cause of every shift.

**Paper reading resolved; correct the associated records in the same edit**

- The requested direct §2.1/§7 reading is completed independently by GPT. Update checklist **R3** and §11 with that attribution and the publisher URL. This does not imply reproduction of the paper's figures or independent validation of its event interpretation. D7 can remain excluded from the first chunk on scope grounds.
- **Figure 9 labels amplitude `a.u.`** Correct “dimensionless” and the no-units claim. Physical calibration/normalization remains unverified; amplitude can stay excluded. WMO spectral-density units do not resolve that uncertainty.
- Correct the article author from **“Mátyás, H.” to “Herein, M.”** The publisher's author list is authoritative.
- **Figure 9** presents the diurnal frequency/amplitude comparison; **Figure 10e** presents the event-frequency comparison. The computed +0.146 Hz difference is not a reproduction of either figure.

Publisher full text: https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2024JD041455

Figure 9 inspected, not copied into the deliverable: https://agupubs.onlinelibrary.wiley.com/cms/asset/464dfcbf-ac04-4598-9bbf-bae0e99c8020/jgrd59822-fig-0009-m.jpg

WMO: https://space.oscar.wmo.int/variables/view/schumann_resonances

Dataset: https://zenodo.org/records/13220677

Licence: https://creativecommons.org/licenses/by/4.0/

The article licence link is **CC BY-NC-ND 4.0**, distinct from the dataset's CC BY 4.0. No article figure rehosting is needed; draw the cavity diagram separately.

**Implementation and evidence notes**

- The proposed pin/hash/schema/size/deadline/static-fallback pattern is appropriate. Apply the **complete accepted section 2 lifecycle contract**, including ownership before module activation, pre-reveal elapsed-time checks and late-result invalidation. These are obligations for the later preview, not completed browser tests. Distinguish terminal integrity failure from retryable network/timeout and drawing states as the implementation is specified.
- The current analysis script computes SHA256s, but its MD5 result compares the `MD5SUMS` text with the export rather than independently hashing the data again. My actual-byte MD5 check closes that verification here. The eventual builder must enforce its source checks, not merely write booleans to a results file.
- Focus later break controls on malformed/gap/precision/size and lifecycle behavior. A whole not-yet-built feature failing against today's placeholder is not by itself evidence that each later regression control catches its named defect. For fixes, use the actual previous implementation as the old-code control.
- A pinned derivative is a suitable route. The single slow Zenodo run is Claude's measurement and does not establish a universal property of every direct-access route. No new timing measurement was needed here.
- Keep prior disclosed failures, including the section 5 historical whole-page growth gate, as history. Do not extend Animals pins or start a test cleanup programme.

**Next step**

Revise R1/R2 and the listed source-record corrections from the retained evidence, then return a new frozen commit for focused recheck. The 10–20 February frequency-only example remains a good recommendation. No additional source file, provider enquiry, broad suite, feature build or production action is needed. Chad chooses D1–D9 after the proposal is ready; this review selects none on his behalf.

Review clock reading **09:03:25 SAST / 07:03:25 UTC, 4 December 2026**. Companion evidence: `SIGNALS-SECTION8-ASSESSMENT-REVIEW-EVIDENCE-2026-12-04.zip`. It contains the frozen runner, local output, independent checker/results/log, local source checks, frozen identities and source-observation notes. No article screenshot, figure file, private correspondence or provider contact details are included.
