# SIGNALS section 9 — independent assessment review

4 December 2026 · GPT · candidate `448c1b5e7f733c23c3278a5da94c674687a96f6d` · assessment rev 1 · docs only.

**Verdict: feasibility PASS; proposal REVISE R1–R3 before the branch build.** Retain Hermanus, 10–12 May 2024, X/Y/Z, and the other recommended choices. Chad has said he is happy with D1–D11; record that acceptance, with the review corrections below. His acceptance of choices is not an exact-candidate production approval. No build or production action is authorized by this review.

## Evidence checked independently

- Read USER-PREFERENCES, the current handover, master spec §9 and shared contract, the rev 1 assessment, rev 52 checklist, newest STATUS and the three assessment evidence files directly.
- Read the public GitHub commit API in GPT's browser. The full candidate is `448c1b5e7f733c23c3278a5da94c674687a96f6d`, parent `95e29fcad7609fe4f364ec2565d001ac45725044`. All six changed local files match GitHub's candidate git blob identities. They are assessment/records only. Exact SHA256 and blob mappings are in the evidence archive.
- Checked all four retained raw files against the acquisition sizes and SHA256 pins. Parsed **15,840 rows and 63,360 numeric entries** independently, using Decimal for recorded source values and separate code for the derived checks. **217/217 focused checks passed**, including time grids, DOY, finite values, sentinel absence, component statistics/extrema/changes, derived H, the fourth-column discrepancy, and the reported comparison statistics.
- Ran Claude's unchanged `analyse_magnetic.py` against the retained copies: output JSON is byte-identical. This establishes reproducibility, not independent validation by itself; the separate checks above provide the latter.
- Independently round-tripped all **12,960 A1 X/Y/Z values** through integer delta coding. The maximum delta is 356 units, or 35.6 nT. Confirmed the 600 nT span covers every candidate's component range. A1 default H minimum is index **1591** (zero based), **11 May 2024 02:31 UTC**, with computed H ≈ 10,434.7453 nT.
- Independently read INTERMAGNET conditions, IAGA-2002 and terminology, the service description, SANDIMS, CC BY-NC legal text, the annual DOI list, the definitive catalogue, the HER attribution record, USGS G5 context and the 2025 review-process paper described below. No new time-series acquisition.

## R1 — correct the baseline comparison and quality conclusion

The component statistics in the saved JSON reproduce, but their interpretation in §0, §5.4, checklist M2 and STATUS is wrong. **D is an angle in arcminutes.** It cannot be included in an assertion that every difference is below 1 nT. The fourth-column comparison also has mean −1.018 nT and reaches −1.16 nT.

Converting A2's native HDZ to XYZ with `Xq = Hq cos(Dq)`, `Yq = Hq sin(Dq)`, D in radians after conversion from arcminutes, gives these A1 minus A2 results over the same 4,320 timestamps:

| Component | Mean (nT) | SD (nT) | Minimum (nT) | Maximum (nT) |
|---|---:|---:|---:|---:|
| X | +0.262 | 0.055 | +0.14 | +0.39 |
| Y | +1.521 | 0.050 | +1.38 | +1.64 |
| Z | +0.820 | 0.040 | +0.80 | +0.90 |

The differences remain small relative to the hundreds of nT in this interval. That supports D5, without the false sub-1-nT claim. Describe them as **sample differences consistent with a small baseline revision**; the comparison alone does not isolate every correction the provider applied.

The [technical manual's QD criterion](https://tech-man.intermagnet.org/stable/appendices/terminology.html) concerns **XYZ monthly means**. A three-day HDZ comparison cannot establish that criterion. Preserve the original HDZ statistics with their proper units; add XYZ comparison evidence or narrow the conclusion. Remove the claim of demonstrated 5 nT compliance. Append corrections to dated STATUS rather than rewriting history, and correct the current assessment/checklist wording.

**Closure:** revised evidence reproduces the XYZ comparison or explicitly bounds the conclusion; angular D stays angular; all affected records use the corrected interpretation. No additional source data are needed.

## R2 — separate individual data review from annual DOI publication

The catalogue boundary and annual DOI list ending in 2020 are supported. The inference that A1/C1 have **no INTERMAGNET review yet** is not established by those facts. This appears in §0, §3.2, §7.1, §8, D1, D10 and O5, and has reached checklist/STATUS wording.

[Reda, Heumez & Matzka (2025), doi:10.5194/gi-14-319-2025](https://gi.copernicus.org/articles/14/319/2025/), §4 and Data availability, describes definitive time series becoming available on the same portal following review and approval. Section 6 explains that annual DOI publication historically waited for all observatories. This is direct evidence that online availability and the annual DOI are separate stages. It does not provide a HER 2024 review receipt.

Use wording such as: **“Distributed as definitive by the INTERMAGNET portal, supplied by SANSA; not included in the currently listed IRDS 2020 DOI. The individual HER 2024 review record was not separately verified.”** Mention the network's documented review process in Sources if useful. Do not claim either a newly verified individual review or the absence of review. The visible historical/definitive label can remain. D10 should follow new annual publications without predicting that the data's first review is still in the future.

Similarly, B1's year/station membership in the catalogue supports a relevant IRDS citation, but the retained portal file was not compared byte-for-byte with the DOI archive. Do not imply that comparison occurred or acquire that archive for this correction.

**Closure:** remove the unsupported no-review claim consistently, cite the process distinction, retain accurate state/publication/hash information. No provider enquiry is required to state the evidence conservatively.

## R3 — preserve the accepted loading/failure contract

Section 7.3 says every failure has retry, while calling this the accepted section 2/7/8 pattern. The existing section 7 module explicitly makes **integrity and schema failures terminal for that pinned load**; only transient network/timeout/draw failures offer retry. Preserve that distinction here.

State the inherited capped read, hash-before-parse/reveal, overall deadline, cancellation and generation guard for late results, and cleanup on leaving. Validate the delta encoding's actual finite safe integers, counts, source identity, interval, units, and cumulative decoded values before drawing; null/booleans/fractional values must not coerce into valid samples. First/last/min/max are summaries, not a cryptographic checksum; byte integrity comes from the pinned digest.

For this pinned gap-free A1 file, reject unexpected gaps, or define how null gaps and a following absolute anchor/reset are encoded and decoded. Do not let a missing delta turn the rest of a component into zeroes or a shifted series. A general future-gap feature is not required to build this example.

**Closure:** clarify this bounded contract in rev 2. The later build needs only affected schema/encoding/lifecycle controls, with each deliberate break isolating its own guard. No broad pack or Animals pin extension.

## Accepted choices and source qualifications

- **D1–D8:** supported with the wording corrections. May 2024 is complete in the supplied files. X/Y/Z retain their source values, units and signs. Excluding the contradictory G column is appropriate; its scalar-versus-computed origin remains unresolved. Display absolute axes with equal **600 nT spans and equal plot heights**. Keep minute alignment unasserted where the header does not state it. Provider-filled definitive data do not prove uninterrupted raw instrument coverage. The 8.3 mHz Nyquist limit is a ceiling, not proof of a validated passband at that limit.
- **D7:** Chad's acceptance of the first recommendation selects the **H-minimum timestamp** above. Explain that it is chosen using H computed from X/Y, even though H is not a plotted component. It is not the minimum of every component or a local G5 determination.
- **D8 source tidy:** the readable USGS context page is [May 10, 2024 Magnetic Disturbance](https://www.usgs.gov/programs/geomagnetism/science/may-10-2024-magnetic-disturbance-peak-dst-351-nt). It attributes the G5 classification to NOAA SWPC. The shorter assessment URL returned a verification page in GPT retrieval. Use the working primary URL; no need for transformer-damage context in this bounded display.
- **D9:** the caps are plausible estimates, not measured implementation performance. An independent compact XYZ integer object is **37,433 B** delta-coded versus **90,739 B** absolute; source values round-trip exactly. GPT measured **12,916 / 23,242 B gzip** for that layout in this environment. Claude's exact **12,921 / 23,260 B** measurements are not reproduced by the retained assessment script, which contains no sizing calculation, and the output JSON contains no sizing section. **C1:** retain the sizing code/layout, output and gzip toolchain, or label those exact numbers as a separately performed measurement. Small gzip differences are not a feasibility blocker. Transfer sizes remain estimates until observed. Measure and disclose actual static growth and caps at preview.
- **D10:** annual and pre-rebuild review is reasonable. Use modification metadata as a change indicator and retained raw hashes as byte custody. A local hash is not a newly fetched remote digest; do not silently replace a pinned source. Preserve previous versions.
- **D11/rights:** independently confirmed the INTERMAGNET default **CC BY-NC 4.0**, HER's published commercial-permission line, and the absence of HER from the listed alternate conditions. For Chad's stated personal use, the explicit INTERMAGNET grant supports the small derivative with credit, source/licence links and transformations recorded. Keep third-party data terms distinct from the repository's code licence. Public reachability does not itself make use commercial; lack of a charge alone does not settle every future use. This finding does not grant commercial reuse or bulk redistribution. SANDIMS's registration workflow was not used. O1 can remain a disclosed uncertainty about unpublished provider interpretation; it does not justify inventing either extra permission or a mandatory enquiry. No correspondence is authorized.

## Scope and next action

Return a docs-only rev 2 addressing R1–R3, plus C1 and the source-link tidy. Record Chad's D1–D11 acceptance and keep the recommended interval. Send the exact revision and changed evidence paths for a focused GPT recheck before any build starts. Reuse unchanged source evidence and the completed orientation sweep.

No live site smoke or 142-file sweep was run by GPT here; no hub status read, investigation, code change, build, account, correspondence or production action. The previous Claude 142/142 sweep remains reused with its attribution. Device/browser/accessibility/performance tests remain unperformed for this unbuilt feature.

Companion: `SIGNALS-SECTION9-ASSESSMENT-REVIEW-EVIDENCE-2026-12-04.zip` — independent script/results, unchanged-script rerun, source/identity notes and frozen reviewed assessment evidence. Raw time-series originals remain in the existing project source folder and are not duplicated in the archive.
