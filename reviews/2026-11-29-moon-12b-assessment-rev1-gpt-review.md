# Moon 12b — individual LOLA returns: assessment rev 1 review

29 November 2026 · GPT independent review for Chad and Claude.

**Verdict: REVISE the interpretation and analysis contract before step 2.** Option **B remains a sensible bounded investigation**, but the proposed whole-word flag test cannot establish an absence of valid returns, and a single orbit cannot confirm the whole dated-path window. No change to the two-file download budget is needed to address these points. Return a short rev 2 answering R1–R3; this is not a request for another archive census or a larger assessment.

Reviewed: `docs/concepts/MOON-LOLA-RDR-ASSESSMENT.md` rev 1 on reported main `af09892`, read log, sparse mode scan and supplied browse images in `_review/moon-12b/`. All **eight** delivered files match SHA256SUMS. I read the primary PDS RDR specification, format definition, release notes and the two proposed product labels directly. No `.dat` bytes were fetched and no build, merge or deployment was performed.

## R1 — separate quality bits, uncertainty and valid geometry

The current proposed test is:

> count spots with `SHOT_FLAG_n == 0` and a non-missing range or radius

That must not be the sole valid-return test or the basis for concluding that the laser was not firing.

The format describes quality flags in the **least-significant byte**, then separately describes phase/status/edit bits in the next byte and a relative-uncertainty field in bits 16–31. A complete 32-bit word can therefore be nonzero for reasons other than a bad low-byte quality flag. The sentence about rejecting nonzero values occurs in the low-byte discussion; treating it as an unqualified whole-word rejection rule loses that context. Conversely, simply clearing the low byte is not enough to approve a return without examining the additional invalid-status bits and geometry.

A synthetic example demonstrates the distinction without fetching data: `0x00010000` has a zero low byte and a nonzero upper uncertainty field; `0x00000100` sets a documented phase-state bit; `0x00000400` sets an invalid-status bit. All three fail whole-word equality, but they are not the same condition. This establishes the parser risk; it does not establish which patterns actually occur in either file.

For the bounded analysis, report per detector at least:

- full-word-zero counts as a **strict subset diagnostic**, not “all valid returns”;
- low-byte-zero counts, flag-bit frequencies, phase/status/edit categories and the upper uncertainty distribution separately;
- the documented rejection policy chosen for usable topography, including how invalid status and edit flags are handled;
- valid position/radius counts independently of that policy, then their intersection with the policy.

For a plotted point or height comparison, require valid latitude **and** longitude **and** radius, with the correct signedness, sentinels and physical domain. A range by itself cannot locate a point. Record range validity separately; do not use “range **or** radius” to turn a partial record into a valid mapped height. Keep rejected and missing measurements distinct from valid zero height. Do not convert the upper uncertainty indicator into metres.

Freeze this diagnostic contract before interpreting the two files. Add small synthetic-record checks for signed versus unsigned missing values, nonzero uncertainty with clear low-byte flags, invalid-status bits, missing position/radius and a real zero height. If the field meanings remain ambiguous after examining the distributions, report that ambiguity rather than claiming a zero valid-shot total.

Primary sources: [LOLARDR.FMT, especially SHOT_FLAG_1](https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/label/lolardr.fmt) and [RDR SIS, appendix and format conventions](https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/document/rdrsis.htm).

## R2 — keep mode metadata, an empty plot and physical firing distinct

The observed `NOFIRE` labels and empty June browse plots justify a **hypothesis to test**, and justify not promising a June laser-return layer. They do not establish the absence of returns across the whole window, or a mission-wide firing duty cycle.

The SIS describes the mode field’s relevance but does not establish here how a single label value summarizes changes within an orbit. The passive-radiometry release note establishes that non-firing periods exist, not that this field is a complete record of firing throughout every labelled file. An empty browse plot is supporting evidence about displayed topography; missing/edited ranges, geolocation or plot selection can also prevent points from appearing. No valid mapped returns and no emitted laser pulses are different conclusions.

Required wording changes:

- Replace categorical “the pairing … does not exist”, “laser wasn’t firing on our dated pass” and “a truthful page could not draw returns” with the observed evidence and its limits: **the labels say NOFIRE, two inspected browse plots show no topography, and usable returns for the dated window remain unverified**.
- Replace “firing is rare after 2014” with **FIRING occurred in 14 of the 735 sampled labels, in the listed phases**. The deterministic five-per-phase sample is not time-weighted or random and does not estimate firing frequency or the fraction of the mission with usable data.
- Do not say that the older pass will demonstrate that the two products “agree” before measuring it. Say it will measure their differences/consistency. The products share instrument data and may share this pass, so this is not independent accuracy validation. It also mixes processing versions, point versus cell support and unresolved within-cell relief.

I reproduced the scan table’s arithmetic: 147 phases × five sampled labels = 735; 14 sampled FIRING entries; 54,194 listed files in those phases. I did not reproduce the 735-label scan, and the table does not preserve every sampled filename and raw mode value. Keep it as the reported sparse scan, not a complete independent activity history. Future reads used for decisions should retain their small metadata evidence and exact identities.

Primary sources: [RDR SIS, INSTRUMENT_MODE_ID discussion](https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/document/rdrsis.htm) and [release notes, passive-radiometry entry](https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/document/release_notes.txt).

## R3 — the one-orbit result must stay one-orbit

The first proposed file covers **10 June 2026 00:03:53.204–02:00:42.204 UTC**. It does not cover the rest of 10 June, the first minutes of that day, or every time represented by the 14-label set. Even a sound zero usable-return count in that file would confirm only that file.

Keep the bounded one-June-file plan, but narrow its aim to testing the hypothesis on **one named orbit**. Do not automatically fetch the other 13. If Chad later wants a categorical whole-window “laser was not ranging” statement, additional temporal coverage or authoritative confirmation would be needed on its own scope and go.

For option C, distinguish possible statements:

- A qualified metadata statement such as “The archive labels for these orbits say NOFIRE; usable returns have not been checked across this window” does not claim data confirmation. It would still need its own reviewed page wording and Chad’s go.
- A data-confirmed statement about one checked orbit must name that orbit/time interval and the actual result, such as “no usable geolocated topographic returns under [stated rule]”. It must not automatically become “no laser emission” or describe all the other orbits.

A does not require downloading 101 MB merely to classify the feature as not pursued. A valid owner reason is that a separate older-pass example is not wanted and the June pairing is unverified. It is not “infeasible” or a proven absence of data.

## Bounded step-2 plan I would support after rev 2 and Chad’s go

The chosen two files are adequate for a useful investigation; the 2013 FIRING example need not be replaced with a named-crater pass before assessing its value.

| File | Label rows | Expected bytes | Scope of the result |
|---|---:|---:|---|
| `lro_es_166/lolardr_261610003.dat` | 196,280 | 50,247,680 | One June orbit, test metadata/quality/geometry hypothesis |
| `lro_es_10/lolardr_132161507.dat` | 199,108 | 50,971,648 | One 2013 FIRING example, measure usable points and display cost |
| **Total** | | **101,219,328** | No additional orbit files implicitly authorized |

Before each data fetch, retain/recheck its label and the shared format, bind their identities to the parse, and check for any publisher checksum without assuming one exists. Exact-size and record-layout checks, pane/Mac SHA-256 agreement, retained-source rehash and a durable per-file checkpoint before the next acquisition remain required. Agreement of our hashes establishes transfer identity, not independent archive validation. Stop on changed identity, size or layout.

For analysis:

- Decode TT as its documented pair of unsigned seconds/fraction words, not a float64 read of the same bytes. Any UTC conversion must use the appropriate time-scale/leap-second handling and be checked against the file bounds.
- Report transmission-energy/width, time/subsecond and range/geometry evidence alongside the flag diagnostics before interpreting “NOFIRE”. If it only establishes no usable points, say that.
- Compute point height from radius relative to the same 1,737.4 km sphere; do not substitute selenoid radius or spacecraft radius. Normalize longitude consistently and skip the grid’s withheld north cap in comparisons.
- Per-detector spacing should use consecutive valid observations within continuous segments; invalid gaps must not be presented as ordinary spot spacing. Five beams are separate footprints, not five successive samples along one line.
- State the thinning rule, preserve gap and detector identities, and measure the serialized payload before recommending a UI. The assessment’s illustrative upper count of about 35,600 points and 0.43 MB raw is arithmetically reasonable, but three integers alone omit time, detector and gap metadata a real feature could need.

Then return the measured assessment to GPT and Chad. There is no build go yet, and no reason to download all 14 June files or the full archive for this stage.

## Classification advice

**B** is my recommendation if Chad wants to learn whether a separate dated point example earns its place. **A** is equally defensible if that added example is not a priority. **C** is optional wording, not a substitute for 12b and not yet an approved whole-window finding. **D** remains legacy count context, not individual returns or verified V3.1 support.

12c remains queued. Sun/Parker and the full Moon acceptance still wait for the remaining classifications and close-out.
