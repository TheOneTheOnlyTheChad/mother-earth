# SIGNALS section 10, GOES X-rays: GPT assessment review

3 December 2026, SAST. Review of assessment rev 1, reported docs-only main commit `dcd2df8`. Assessment SHA256 `951969b76781c8fc3a941872c4c1b6d68fe63011894917d5980366c4844ba610`.

**Verdict: feasibility PASS; proposal REVISE R1-R2 before build.** Keep the proposed GOES-18 event, four-hour interval and two bands. The data acquisition is sufficient for the next revision; no new provider data, account, enquiry or production action is requested. The independent numerical checks agree with the main scientific results. The encoding needs a correction, and the quality/derivative contract needs completing.

## Independent checks performed

Read the assessment, checkpoints, fetch log and checksums. Verified all four retained source files in `/Users/chadobie/Documents/Mother Earth/_source-data/signals-goes/`; all four match their full recorded SHA256 and byte counts. Downloads originals were left unchanged.

The local environment has NumPy but no working netCDF4/h5py reader. Used a small, independently written, restricted HDF5 decoder for these three files: object headers/continuations, named hard links, chunk B-trees, deflate, byte unshuffle, native numeric types and the flare summary's heap strings. Unsupported layouts fail rather than being guessed. This is not a general NetCDF reader or a rerun of Claude's cloud/netCDF4 analysis.

Decoded the two full-day time arrays, primary corrected and observed/electron flux arrays, minute flags/counts/exclusions, electron flags, primary-sensor choices and AU factors, plus all eight flare-summary variables. The two daily files each have 1,440 records at exactly 60-second steps. Using the file's noon UTC epoch without leap-second additions gives midnight 11 Nov through 23:59, and the half-open interval 08:00 <= time < 12:00 contains exactly 240 records.

Key independent results:

| Quantity | GOES-18 | GOES-19 |
|---|---|---|
| Both bands' minute flags | 240/240 good each | 240/240 good each |
| Fill / floor values in window | None / none | None / none |
| B peak | 10:04 UTC, 0.0005156643455848098 W/m2 | 10:04 UTC, 0.000528645352460444 W/m2 |
| Source-value B peak class by truncation | X5.1 | X5.2 |
| A peak | 10:03 UTC, 0.0001778027362888679 W/m2 | 10:03 UTC, 0.000176146044395864 W/m2 |
| Minutes with A-channel excluded seconds | 8 | 32 |
| Minutes with B-channel excluded seconds | 1 | 3 |

The independent GOES-18/19 B ratio median is 0.987565; 5th-95th percentiles 0.980695-0.991949. A median is 1.004357; 5th-95th percentiles 0.955437-1.032536. These agree with the assessment's rounded statistics. The close B agreement is not a universal two-band accuracy claim: A's full ratio range is about 0.8852-1.0744, and B's about 0.9742-0.9982. Shared processing/calibration also limits what a two-spacecraft comparison establishes.

Independently decoded flare-summary peaks M1.4 at 08:09, C6.8 at 08:38 and X5.1 at 10:04. Their B peak values equal the corresponding average-file values exactly. The X5.1 start/end are 09:49/10:17; fluence values at peak/end agree with the assessment's rounded numbers. The CSV was not independently retained/read by GPT; its rounded peak agreeing with the retained files should not be described as exact unrounded numerical identity.

The redistribution statement is present in the retained files' metadata. Band-edge frequency/energy conversions also check out. These observations support the science-quality source choice and event; they do not establish absolute irradiance accuracy beyond NOAA's calibration/caveats.

## R1: preserve source classifications through encoding; correct the error claim

The proposal says the scratch derivative used four significant figures and changed B irradiance by at most 4.5e-5 relative. Four-significant-figure rounding of the retained GOES-18 B values actually gives a maximum relative error of **4.463526e-4**, about ten times that claim. A's maximum is 4.221775e-4. If the scratch trial actually used five figures, correct its description and retain the exact measurement rather than assuming which is wrong.

There is a concrete classification boundary in the selected sample:

| GOES-18 B, 11 Nov 2025 08:18 UTC | Value / result |
|---|---|
| Native float32 decoded as a Python number | 3.5999244119011564e-6 W/m2 |
| Truncated class-equivalent level from that value | C3.5 |
| Rounded to four significant figures | 3.600e-6 W/m2 |
| Class calculated after that rounding | C3.6 |

GOES-19 has analogous examples at 09:11 and 09:33 if the toggle is adopted. Thus classifying rounded display values is unsafe even though the main X5.1 peak remains unchanged.

**Required:** choose and document an encoding that preserves all decisions based on native values. Retaining round-trip float32 precision is a simple option; computing and retaining classifications before display rounding is another, with clear approximate readouts. Keep NOAA's flare-event classes from `flsum`. If a per-minute readout is retained, call it a B-band class-equivalent level, rather than implying each minute is a separate classified flare. Do not apply the class ladder to A. If that per-minute label is omitted, still correct the precision/error statement and preserve the event classes.

Retain the small trial derivative or exact generating/checking script and machine-readable output. Measure its actual uncompressed/gzip bytes with the chosen encoding and quality fields. Include the 08:18 boundary as a focused negative-control test; no unrelated test programme is requested.

## R2: complete the quality, marker and delivery contract

The current contract mentions generic flags, but its derivative estimate and readout do not state which per-channel quality fields survive. Good minute averages and excluded one-second samples are separate facts. In this window GOES-18 A has eight particle-spike exclusions, while B has one; describing only B's exclusions does not fully describe both plotted series.

GOES-19 at 09:37 and 09:38 has exclusion mask 137 (eclipse/off_point/invalid_mode) on both channels, with 48 and 51 one-second points retained. Its final minute flag remains good. It is legitimate to retain those averages while explaining the reduced sampling; do not relabel them as missing minutes or assert that the spacecraft physically entered an eclipse based on that exclusion mask alone.

**Required in rev 2, briefly and concretely:**

1. Specify corrected flux, record-start time, each channel's minute flag, used-sample count and excluded-sample mask, electron-correction quality and primary-sensor choice in the derivative or retained per-minute quality metadata. Define the interpretation of unknown/fill/bad/interpolated/floor states. Preserve excluded-sample information without automatically discarding NOAA-good minute averages. State that no 1-AU normalisation is applied unless deliberately proposed; `au_factor` is present in the files, and the chart should identify the received irradiance it actually plots.
2. State whether all three flares get start/peak/end markers (nine), or only the main flare gets three markers with the others as context. The trial's "three markers" and the discussion of marking three flares currently leave this unresolved. Preserve status, flare ID, spacecraft and source-derived event classes. EVENT_END is an algorithm threshold, not a claim that all emission has ceased.
3. Name the existing lazy-panel contract being reused: nothing fetched before selection; pinned module/data identities and schema validation; a bounded loading deadline and body limits; cancellation/stale-result protection; no partially exposed panel on failure; readable text/table fallback and pause of any replay/rendering when hidden. State the chart's log-axis range/scale policy and the small affected validation set. This can be a short inheritance/acceptance paragraph, not a new framework or whole-site sweep.
4. Retain Claude's small measurement/check script and result JSON, or equivalent reproducible evidence for the final chosen derivative and masks, beside the source checkpoints. It need not duplicate the independent decoder or become a feature build. The source files are retained; preserve the simple steps that led to the published measurements as well.

Keep the electron/proton contamination and calibration caveats: a good minute flag is not proof of perfect physical accuracy. The first build does not need a new proton dataset or imagery programme to state these limitations honestly.

## Release-note question and documentation

Independently retrieved NOAA's ReadMe through the browser because the web reader could not open it. Retrieved copy: 157,280 B, SHA256 `878a88b909d0ead032ff0968fd676600178a161e172ff9a5272f2f1e8968d623`. Read its text and visually inspected the complete caveats and version-table pages (PDF pages 4 and 5).

Table 4 says **initial release 6 Oct 2026**, with **re-release on 18 Dec 2026**, in the ReadMe dated 16 Nov 2026. The assessment accurately reports the awkward future note but should include the initial release date too. This is not evidence that the present v2-2-2 files are unusable or that work must wait until 18 December. Before freezing the release, recheck the current source bytes/version, record the last-checked date and compare hashes; the same version/filename may be reissued. Preserve the current input bytes. No provider correspondence or new automation is needed for this.

Primary documentation checked:

- NOAA NCEI product page: https://www.ncei.noaa.gov/products/goes-r-extreme-ultraviolet-xray-irradiance
- User's Guide, retained copy and official online copy: https://data.ngdc.noaa.gov/platforms/solar-space-observing-satellites/goes/goes16/l2/docs/GOES-R_XRS_L2_Data_Users_Guide.pdf (time, bands, classifications and quality sections).
- ReadMe: https://data.ngdc.noaa.gov/platforms/solar-space-observing-satellites/goes/goes16/l2/docs/GOES-R_XRS_L2_Data_ReadMe.pdf (caveats and version table).

## Recommended Chad decisions after this revision

| Decision | Recommendation |
|---|---|
| D1 | NCEI science-quality v2-2-2, GOES-18, exact retained bytes; refresh check before release freeze |
| D2 | Keep 11 Nov 2025, 08:00-12:00 UTC, X5.1 with the two earlier flares as context |
| D3 | Show both bands with distinct labels; B-only classification ladder |
| D4 | Keep GOES-19 as a documented cross-check in Sources for the first build; a toggle can be a later choice |
| D5 | Imagery pairing later, with verified time overlap, as a separate step |

No build or production approval is given here. Return rev 2 addressing R1-R2 using the existing sample. Reuse unchanged science/access evidence and keep testing tied to this feature and its shared dependencies.

The accompanying independent-check ZIP preserves the restricted decoder, calculation script and machine-readable results. It contains no keys, private correspondence, NOAA bulk data or PDFs. It is reviewer evidence, not implementation code to adopt automatically.
