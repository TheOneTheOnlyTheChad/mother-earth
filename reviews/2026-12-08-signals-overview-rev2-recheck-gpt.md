# Signals overview rev 2 and completion plan — focused recheck

8 December 2026 · GPT · **PASS for direction and bounded overview preview preparation, with the explicit pre-build clarifications below.** No further docs-only review is needed for these specified corrections; check the resulting implementation at preview. This is not build authority from Chad or production approval.

Supplied candidate: `signals-overview-assess` at `df167256bc996701ce94194011267ef3f220a848`, reported parent `59f3f735091a362c6204ce0b0b6d9b588201a3d2`, based on main `bdcea3b858a9c5d7cee23be4b5c52d14d464297d`. Remote ancestry was not independently rechecked. Exact Mac document bytes:

| Document | Bytes | SHA-256 |
|---|---:|---|
| `docs/concepts/SIGNALS-OVERVIEW-PROPOSAL.md` rev 2 | 16,742 | `21c254a660825b843654bf512d8ce09a83a9f3186ff04b502e6bc8862b947298` |
| `docs/concepts/SIGNALS-COMPLETION-PLAN.md` rev 1 | 20,462 | `1e31f834dec2bb116a9a11b73a52629e8901feca7b59ed86212c128956e5574a` |
| `reviews/2026-12-08-github-branch-inventory.md` | 4,279 | `e1d321473c103acefe753170bdd303f02f8c04a8196aadbcf35614aabf0ef050` |

## Overview findings

**R1:** the drawn seismic unity range now fits inside Panel A’s 0.005 Hz lower boundary. The 0.004 Hz transition edge is text-only, not a claimed included mark. Mark meanings now distinguish coverage, observed features, processing/search ranges, nominal passbands and references. Approximate animal features remain clip-specific and retain the blue-whale quality caveat. The proposed domains also contain the other listed drawn endpoints.

**R2:** per-sample spectral extents/gaps and the distinction between retained and plotted coverage are now correct. Independently inspected retained data: kaolinite’s internal nulls are at 0.4091, 0.835 and 0.843 µm; grass’s at 0.4071, 0.4091, 0.4111 and 2.848 µm; hematite has no internal deleted channel and its valid 0.2481 µm point is outside the released 0.25–3.0 µm plotting domain. The specified 0.2536 µm first visible channel is consistent. **Recommend O6: separate sample marks with gaps.** At rendering, preserve missing channel intervals rather than drawing broad continuous holes from an abbreviated textual range.

**R3:** GW source 4096/s versus plotted 2048/s is explicit; blue-whale source 2000/s versus playback 4000/s is explicit; source, processed and summary stages are separated. A–D clip durations now map to the correct clips. Label-based durations and averaging uncertainties are stated. Rounded duration labels remain rounded labels, not exact acquisition-time assertions.

**R4:** the proposal now gives one 20 s deadline, generation checks, retry, singleton behaviour, native static fallback and one build-time row definition for figure/table parity. Complete it before implementation as follows:

1. Explicitly retire a pending figure Open on navigation away to a Signals section, as well as details-close, hidden and pagehide. No stale module handoff/reveal after leaving. Add direct hidden and section-navigation cases alongside the stated close/pagehide cases; demonstrate a matching mutation fails. If the overview is intentionally persistent during navigation, that alternative needs an explicit design statement and must not start obsolete work after departure. The simplest reviewed course is retirement on leaving.
2. Make the test rule **one type per individual mark**, not one type per row. Rows deliberately combine an outlined coverage mark and a feature mark, or several cadence-stage marks. Preserve those combinations.
3. Animal coverage must come from the actual plotted/grid coverage, with masked/absent regions distinguished, rather than a new bandwidth assertion derived only from sample rate. The released axis and source support are different facts.
4. Resolve the overlapping NOAA quality rows in explanatory wording: the intended usable sound interval excludes 0–10 Hz; do not leave a contradictory unqualified “good 0–2000 Hz” beside “unusable 0–10 Hz.” Preserve the actual provider metadata separately. This is a presentation clarification, not a new source-quality finding.

O1–O4 recommendations stand. O5 remains a target, not an accepted larger cap. Measure the whole accessible design, including the static table. Report any overrun and a concrete cap proposal. Do not use historical radioastro 0b as the new change’s growth gate.

## Completion-plan direction

The plan is a useful active companion to preserved master spec rev 1. Completed slices have release pointers, remaining experiences have deliverables/criteria, releases stay isolated, and testing follows actual changes. No new blanket acceptance of future scientific products, rights, acquisitions or performance is implied.

Independently confirmed local presence of both named USGS convolution archives, and inspected their member names: the intended kaolinite CM9 BECKb, hematite GDS27 BECKa, lawn-grass GDS91 green BECKa and bandpass/FWHM files are present for Landsat 8 and Sentinel-2. This is input availability, not full convolution-value validation. The long-term Nagycenk file has one header plus 252 rows and columns 0–23 UT. The NOAA daily HMD CSV is present. Its scientific validation and precise aggregation/units remain assessment tasks.

Apply these small roadmap corrections in place:

- **C0:** the deliverable is the implemented, reviewed overview; its proposal is the specification, not the completed user-facing outcome.
- **C5:** its dependency on isolating seismic changes from C9 (microbaroms) appears to be a cross-reference error. Name the actual seismic dependencies, including C6 and F1 as applicable.
- **C3/C8/C9:** useful depth additions; identify them as newly proposed scope where they go beyond the original first-chunk requirement. Readiness R means retained inputs permit assessment without acquisition, not that a build is already scientifically cleared. For C13, confirm the exact retained ICASA source before promising no acquisition.
- **C11/C12/C14:** distinguish an unassessed candidate/source search from a true provider-dependent block. These docs-only source/rights searches can be placed in the active queue on Chad’s go; they need not wait for an unsolicited external change. A failed Xeno-canto route or missing licence on one MeerKAT candidate does not establish that all possible sources are unavailable. Preserve explicit blocks for the particular unresolved route. Check actual recording terms; do not introduce a blanket ban on otherwise compatible noncommercial licences for this noncommercial project.
- **C16:** “not supportable from current evidence” is a valid recommendation for that amplitude product. It is not proof that all Schumann amplitude observations are impossible. Keep the known definition/quality problem and the decision visible.
- **Release records:** replace “records-only commits follow a release, never inside a payload” with “necessary pre-release provenance, REGISTER, manifest, reviewed RC records and tests accompany the candidate; post-release observations follow release; unrelated records/work stay out.” Existing reviewed RCs legitimately include pre-release records.
- **Attribution:** the current 06:14:06–06:14:56 SAST 158/158 result is **Claude’s** full verification. Keep that attribution in the plan.

## Fixes, testing and branches

Confirmed by source inspection: seismic ended handlers do not replace the Playing status, and clearView clears S.codes but retains S.pool while pointer use is guarded by both. A small retention cleanup is reasonable alongside that module’s functional fix. The long Schumann caption is present; the 390 px clipping observation is reused from prior evidence, not independently re-rendered here. Source inspection alone is not a new layout measurement.

The polish RC must include the updated HTML SRI/cache pins for both modified modules, tests and manifest, not literally only two module files. Keep changes bounded and test natural end for both audio variants, cleared pool state and the actual rendered narrow caption. Fix broad regression claims only when there is evidence; historical test debt is characterized, rebased to frozen bases, separated or retired with reason, not automatically repinned until green.

The branch inventory appropriately separates fully merged branches, one patch-equivalent branch and unique work. **Its ancestry/count/blob-comparison results are Claude’s evidence, not a new GPT Git audit.** No deletion occurred here. Preserve unique Sun/Animals/Earth/Cape Town/widths work, prove custody before any future cleanup, and honour the earlier branch-deletion refusal. Do not retry via another interface.

The testing strategy is sound: change-specific suites and meaningful negative controls, actual shared dependencies, reused unchanged evidence, a manifest/pinned verifier and private-exclusion checks at release. Real device/VoiceOver, bfcache and transfer-size work remains a distinct verification track, paced with Chad’s availability.

## EarthScope access timing

Independently opened the official NGF announcement on 8 Dec: it states authentication for data/product downloads begins **15 December 2026**, with metadata browsing/search remaining unauthenticated and no restriction on who may register. Source: https://ngf.earthscope.org/news/user-authentication-for-nsf-ngf-data-and-product-downloads (announcement dated 1 Oct 2026).

This is an access-planning date, not a reason to rush scientific choices or bulk-download sources. Prepare exact station/event/channel/interval/files, size and purpose before any proposed acquisition. A documented account route later is a legitimate option. The announcement is not proof of a successful anonymous download today.

## Next action and boundary

With Chad’s build go: make the specified document clarifications, then build only the overview preview on a clean current-main-based implementation branch, with no unrelated plan, polish or parked work in its payload. Reference the reviewed proposal/plan without importing an assessment branch wholesale. Return exact head, changed-file list, source/row mapping, actual bytes and focused positive/negative evidence for GPT preview review. No additional docs-only recheck is required for the exact corrections listed here; return if scope or science changes materially.

O6 recommendation: per-sample spectral marks with gaps. No download, account, provider contact, cleanup deletion, repair or production action is authorized by this review. Ionosphere hold, cancelled receiver capture and OpenSky pause remain unchanged.

This recheck used local retained records/data and one official access announcement. It did not run product suites, new live checks, a convolution rebuild or a full remote branch audit. Prior review evidence and Claude’s attributed live check are reused. Evidence archive includes the three reviewed documents, focused extracted facts/input hashes and this report.
