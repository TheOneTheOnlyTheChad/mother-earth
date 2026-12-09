# SIGNALS completion plan: active revision of the remaining work (rev 1.21, 9 Dec 2026)

Claude · docs only. **Nothing is built, acquired, contacted, deleted or deployed by this plan.**

- **Rev 1.14** (9 Dec): branch cleanup on Chad's explicit permission — 18 redundant branches deleted in the GitHub web UI (17 merged into main plus `earth-from-space-stage-d-docs-r2`, no unique change); GitHub now has `main` and 7 branches with unique work (`animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `sun-isois-proto`, `widths-preview-rc`), each awaiting Chad's decision. Handover rewritten.
- **Rev 1.13** (9 Dec, close-out): F1, T1/T2, T3, X14, the Schumann check 12 repair and S12 are **complete** (F1 merge `b76cf9c`; tooling and tests merge `076ca70`; S12 merge `e8622a2`, live 162/162). **Remaining test debt, not fixed:** historical scope/growth gates first, as one bounded tests-only group — activation 0g/0k, overview 0g, radio astronomy 0b, Signals Animals 19b, tooling 2a — with exact immutable candidate/base pairs and meaningful fault controls, kept separate from the current functional and privacy checks (no blanket repinning, silent skips or weakened assertions). Then, each on its own go: sound 1c retirement (keeping its "historical recording" assertion); the Animals preservation-pin / stale-mutation separation. C2 held. Clarification: the pre-repair Schumann false pass was under parallel load. Close-out `reviews/2026-12-09-signals-closeout-f1-tooling-s12.md`; handover `reviews/2026-12-09-signals-handover-s12-to-testdebt.md`.
- **Rev 1.12** (9 Dec): **S12 released** on Chad's Approve line: merge `e8622a2` (tree = RC head `85bf85a`), live verifier `manifest_ok` true and 162/162; narrow Sources fits live at 360/390/430. In force: manifest `2026-12-09-signals-s12-rc-manifest.json` (`6c6197ec…5643`) and its verifier. GPT's RC final review filed unchanged; its three record corrections applied (2a stays failing until separately repaired; Schumann repaired check 3/3 isolated and 3/3 parallel; manifest size measured by part). Next on Chad's go: frozen historical gates → sound 1c → Animals separation. C2 and the handover held. Record `reviews/2026-12-09-signals-s12-release-record.md`.
- **Rev 1.11** (9 Dec): GPT passed the S12 preview at `6eb6ddd` including the `<wbr>` (review filed unchanged). **S12 RC prepared** (branch `signals-s12-rc`, payload `366571a`): manifest `2026-12-09-signals-s12-rc-manifest.json` (162 paths, only `sources.html` changed, `6c6197ec…5643`) and pinned verifier; local 162/162 with six negative controls. Newly disclosed debt for the historical-gates step: `tooling-t1-t2` 2a compares the tree with the hard-coded in-force manifest, so it fails whenever a served file changes. Record `reviews/2026-12-09-signals-s12-rc.md`.
- **Rev 1.10** (9 Dec): GPT accepted the test-debt assessment and its order (S12 → frozen historical gates → sound 1c → Animals separation), review filed unchanged. **S12 preview built** (branch `signals-s12`): the §9 ionosphere Sources entry no longer widens the page on phones (hash in `<code>`, `<wbr>` in its heading; payload and page together), and `smoke-fixes` refuses a Bare Earth server. Record `reviews/2026-12-09-signals-s12-preview.md`. Conditions for the later steps (Chad): historical gates stay separate from current functional and privacy checks; retiring sound 1c keeps its "historical recording" assertion. New note: at 320 px the Sources page is 356 px wide from three older entries (DOI, LROC terms, MODIS), outside S12's 360+ contract.
- **Rev 1.9** (9 Dec): **T1/T2 and the T3, X14 and Schumann repairs are on main** (merge `076ca70` of `signals-tooling` head `6da8322`, on Chad's Approve line; tooling, tests and records only; all 162 in-force served files byte-identical; the F1 manifest `30138af2…e2b8` stays in force). GPT's repair review PASS filed unchanged, and its four record corrections applied below (X14 result wording, the §4a heading, block 16's guard, and the boundary between the general sound fingerprint diagnosis and the single old-harness break actually rerun). Record `reviews/2026-12-09-signals-tooling-integration-record.md`. C2 and the handover stay held.
- **Rev 1.8** (9 Dec): GPT passed T1/T2 (including its native-macOS run; review filed unchanged). On Chad's go, the T3, X14 and Schumann `draw-failure-ready` test debt is **repaired on the same preview branch** (tests only, test commit `91536a6`), following GPT's R1/R2; the rev 1.7 diagnoses are corrected below (X14 also needed the readout and block guards; the Schumann redraw *masks* the fault rather than catching it). Record `reviews/2026-12-09-signals-testdebt-repairs.md`. Still no served change; C2 stays the proposed next feature, on Chad's separate go.
- **Rev 1.7** (9 Dec): **F1 completed**: F1a, F1b and E14 are live (merge `b76cf9c` of RC head `a4609e4`, candidate `755b37f`; Claude 162/162; GPT final RC review PASS). The in-force served comparison is the F1 162-path manifest `30138af2…e2b8`. Reconciled with checklist rev 103 (§4a). T1 and T2 are fixed on the tooling-only preview `signals-tooling` (for GPT's review); T3, X14 and the Schumann `draw-failure-ready` result are diagnosed in §4 with a proposed next action each, none of them started. **Proposed next feature: C2 spectral band overlays, on Chad's separate go.**
- **Rev 1.6** (8 Dec, close-out): C0 and C17 are complete and closed out; the rest of Signals is not. **Next programme: F1 focused polish fixes (§4), only on Chad's go.** Tooling notes T1–T3 are recorded in §4 and stay out of F1. Eleven merged branches are listed for Chad's deletion (§8).
- **Rev 1.5** (8 Dec): **C17 completed**: the §9 ionosphere is live (merge `dd93a33`), with the overview's ionosphere row (67 marks). The in-force served comparison is the 162-path activation manifest.
- **Rev 1.4** (8 Dec): on Chad's go, C17 also adds the ionosphere to the C0 overview: Panel B, a transmitted-frequency coverage row, 1.5–16 MHz; no invented cadence or duration. It releases with the activation.
- **Rev 1.3** (8 Dec): **C0 completed** (overview released, merge `66d8d11`). C1 stays §10 solar imagery. **C17 moves from held to in progress** on Chad's go for the activation preview (branch `signals-iono-activate`, from main `48ac68e`); production still needs his exact-candidate Approve line.
- **Rev 1.2** (8 Dec): C17 permission status updated after SANSA's reply (GR13L, 2 May 2024, 10:25 UT). Activation remains its own candidate.
- **Rev 1.1** applies GPT's recheck corrections (`reviews/2026-12-08-signals-overview-rev2-recheck-gpt.md`, PASS for direction; filed unchanged): the C0 deliverable, the C5 dependency, new-scope labels and the meaning of R, active source searches for C11/C12/C14, C13's source, C16's scope, the records rule, attribution, and the polish RC contents.

- **What it is:** the active plan for completing the Signals experience. `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (GPT rev 1) is **preserved unchanged** and stays the scientific authority. This plan sits beside it and supersedes only the "deferred / no programme selected" status in `reviews/2026-12-08-signals-programme-closeout.md`.
- **Chad (8 Dec):** "the foundation is complete, but I want the fuller Signals experience contemplated by the spec. Useful extensions should now become an explicit completion programme."
- **Stays as it is:** the §9 ionosphere is live with the one permitted GR13L image only (C17, merge `dd93a33`); correspondence and other images stay private; §11 receiver capture stays **cancelled** and does not restart without a new go; the OpenSky pause is accepted; there is no hub, Pi or travel work.
- **Every item still needs Chad's go** before any assessment, download, account, contact or build, and **his own `Approve:` line** before production.

## 1. Completed foundation (checked off)
| § | Released first slice | Merge | Record |
|---|---|---|---|
| ☑ 1 | Landsat 9 Cape Town, 25 Nov 2025, four views | `049d1a3` | `reviews/2026-12-03-signals-landsat-release-record.md` |
| ☑ 2 | Three USGS reference spectra | `7886f89` | `reviews/2026-12-04-signals-spectral-release-record.md` |
| ☑ 3 | NDBC 41025 wave spectra, 18–24 Oct 2026 | `2dc0942` | `reviews/2026-12-01-signals-release-record.md` |
| ☑ 4 | NOAA NRS11, 60 s | `7e2cc53` | `reviews/2026-12-01-signals-sound-release-record.md` |
| ☑ 5 | Four NOAA SanctSound clips | `42fe011` | `reviews/2026-12-02-signals-animals-release-record.md` |
| ☑ 6 | M7.8 Türkiye at Sutherland, 1 h | `6b6ec58` | `reviews/2026-12-02-signals-seismic-release-record.md` |
| ☑ 7 | BGR maw, IS26, 14–16 Feb 2013 | `75b27dd` | `reviews/2026-12-04-signals-infrasound-release-record.md` |
| ☑ 8 | Nagycenk modes 1–3, 10–20 Feb 2023 | `20cefc9` | `reviews/2026-12-04-signals-schumann-release-record.md` |
| ☑ 9 magnetic | Hermanus X/Y/Z, 10–12 May 2024 | `73d4b11` | `reviews/2026-12-04-signals-magnetic-release-record.md` |
| ☑ 9 ionosphere tooling | Feature disabled and unpublished | `c716f45` | `reviews/2026-12-06-signals-iono-disabled-release-record.md` |
| ☑ 10 | GOES-18 XRS, X5.1 flare, 11 Nov 2025 | `112731a` | `reviews/2026-12-03-signals-solar-release-record.md` |
| ☑ 11 | Reference only (1090 MHz) | `16b50a0` | `reviews/2026-12-06-signals-radio-release-record.md` |
| ☑ 12A | MeerKAT Galactic Centre, 1.28 GHz | `c1c69c7` | `reviews/2026-12-07-signals-radioastro-release-record.md` |
| ☑ 12B | GW150914 strain, spectrogram, audio | `787b49b` | `reviews/2026-12-05-signals-gw-release-record.md` |
| ☑ 12B G8 | Open wording fix | `e73be90` | `reviews/2026-12-08-signals-gw-g8-release-record.md` |
| ☑ C0 | Shared overview "Timescales at a glance" | `66d8d11` | `reviews/2026-12-08-signals-overview-release-record.md` |
| ☑ C17 | §9 ionosphere: one permitted GR13L ionogram; the overview's §9 row | `dd93a33` | `reviews/2026-12-08-signals-iono-activation-release-record.md` |
| ☑ F1 | Polish: seismic natural-end status (both variants), Schumann caption fit at narrow widths, `S.pool` cleared | `b76cf9c` | `reviews/2026-12-09-signals-polish-release-record.md` |

- **Shared contract met:** one route; twelve labels; lazy panels; SOURCE.json and REGISTER records; pinned samples; no pollers; audio on user action only; historical data never shown as live.
- **In-force served comparison:** the F1 polish 162-path manifest `reviews/evidence/2026-12-08-signals-polish-rc-manifest.json` (`30138af27de93347e6ad0f25cbf32df05aa086a23a3531f162b7c8c50e5ce2b8`; verifier `…-signals-polish-rc-live-verify.js`, `a186c7bb…af44`), since merge `b76cf9c`. **Claude's** pinned verification, 162/162 with `manifest_ok` true, ran at 03:48:14–03:49:10 SAST on 9 Dec. *(Before: the ionosphere activation 162-path manifest, `756b72ab…a965`, 162/162 at 17:24:29–17:25:26 SAST on 8 Dec; the overview 159-path manifest, `5a24a022…11dc`; the G8 158-path manifest, `844683cb…0100`.)* Ionosphere-404 expectations apply only to the historical disabled manifests.

## 2. Remaining outcomes
**Readiness labels:**
- **R** = retained inputs permit the assessment without new acquisition. It does **not** mean the build is already scientifically cleared;
- **A** = needs a docs-only assessment and a small announced download;
- **B-ev** = blocked by evidence;
- **B-acc** = the particular route is blocked by access or rights (an account or provider contact, which is Chad's call);
- **S** = an unassessed source search: docs-only, can be queued on Chad's go, and needs no external change;
- **H** = held;
- **X** = cancelled.

Each item lists:
- the intended experience;
- the deliverable;
- source and rights state;
- dependencies;
- acceptance;
- its readiness label.

### C0. Shared overview ("Timescales at a glance"): **☑ completed** (released 8 Dec, merge `66d8d11` of RC head `2953308`; Claude 159/159; GPT final RC review PASS)
- **Experience:** one place to see how the sections differ in frequency, observing band, cadence and duration, without implying links.
- **Deliverable:** the implemented, reviewed overview on the page. `docs/concepts/SIGNALS-OVERVIEW-PROPOSAL.md` rev 2.1 is its specification; it is not the outcome.
- **Source:** released metadata only.
- **Dependencies:** none.
- **Acceptance:** as in proposal §7.

### C1. §10 Solar imagery paired with the X-ray curve (X17): **A**
- **Experience:** see what the Sun looked like as the X5.1 flare rose and peaked. This is the section's stated goal: "connect the Sun's appearance with its activity".
- **Deliverable:** a few GOES-18 SUVI frames (one wavelength channel, for example 131 Å or 195 Å, decided at assessment) at verified times inside 08:00–12:00 UTC, 11 Nov 2025, linked to the XRS cursor. Time stamps shown, with no false synchronisation.
- **Source:** NOAA NCEI SUVI Level-2 products, public NOAA data (rights to be confirmed at assessment). Not retained, so a small download is needed (exact files and size stated first).
- **Dependencies:** recheck the XRS v2-2-2 re-release listed for **18 Dec 2026** (X15) before any rebuild touches §10 data.
- **Acceptance:**
  - correct channel, spacecraft and times;
  - imagery and X-rays fail independently;
  - archived, not live;
  - image processing stated.

### C2. §2 Where real instrument bands sample the spectra (band overlays, F): **R**
- **Experience:** the master spec's "show where actual instrument bands sample those curves". This links §1 (Landsat) to §2 (spectra).
- **Deliverable:** nominal passband boxes on the §2 graph, plus USGS's own band-convolved values for the three samples as points.
- **Source, retained on the Mac (no download):**
  - `_source-data/signals-spectral/ASCIIdata_splib07b_rsLandsat8.zip` and `…rsSentinel2.zip`, holding USGS convolutions for the same three samples (kaolinite CM9 BECKb, hematite GDS27 BECKa, lawn grass GDS91 BECKa) and the Bandpass (FWHM) files. USGS public domain, as for §2.
  - **Caveat:** the convolutions use **Landsat 8 OLI** responses. The §1 scene is Landsat 9 OLI-2, so the label must say so and must not imply OLI-2 responses.
- **Dependencies:** none, apart from the §1 wording.
- **Acceptance:**
  - band edges and convolved values reproduce the USGS files;
  - "a band-integrated response is not the curve value at a centre wavelength" is shown;
  - gaps are preserved;
  - no claim that a sample identifies material in the Cape Town scene.

### C3. §8 Schumann long-term context: **R** (newly proposed scope, beyond the first-chunk requirement)
- **Experience:** how the mode-1 peak frequency varies by hour of day across years. This puts the February 2023 example in context.
- **Deliverable:** a monthly × hour (UT) chart of mode-1 mean peak frequency, 1994–2014, labelled as long-term summaries and not a waveform.
- **Source:** `_source-data/signals-schumann/NCK_f1_1994-2014.txt` (retained; 252 monthly rows × 24 hourly means), same Zenodo 13220677 v2.0, CC BY 4.0. A March 1996 example file is also retained.
- **Dependencies:** check the Zenodo version yearly.
- **Acceptance:**
  - the aggregation is stated exactly as the source documents it (verified at assessment: what "monthly hourly mean" contains);
  - gaps are kept;
  - modelled data is kept separate;
  - no spectrogram is built from peak columns.

### C4. §3 Directional wave spectra for buoy 41025: **A**
- **Experience:** where the swell came from as well as how energetic it was, which is the spec's "where supported, directions".
- **Deliverable:** the mean and principal wave direction per frequency (and spreading) for the same week, with NDBC's direction convention ("coming from") explicit.
- **Source:** NDBC directional files (alpha1, alpha2, r1, r2) for 41025, October 2026, public NOAA. Not retained, so a small download is needed.
- **Dependencies:** none.
- **Acceptance:**
  - directional conventions and uncertainty are stated;
  - nothing is reconstructed from the scalar spectrum;
  - no surf forecast.

### C5. §6 A second station showing different arrival times: **A, with a time-sensitive access point**
- **Experience:** the same earthquake reaching a farther or nearer station later or earlier, which is the spec's "a second station can demonstrate different arrivals".
- **Deliverable:** one more GSN BHZ hour for the Türkiye M7.8, reusing the §6 pipeline and player.
- **Source:** EarthScope FDSN. **Downloads need authentication from 15 Dec 2026.** After that date, acquisition needs a free EarthScope account (Chad's). Before then, an anonymous download needs Chad's go **this week**.
- **Dependencies:** shares the seismic module, the player and the build pipeline with C6 and with the F1a seismic fix (§4). Release them one at a time, rebasing each on the previous release, and never in one payload.
- **Acceptance:**
  - sample and time cross-checks;
  - response provenance per station;
  - predicted arrivals labelled;
  - no implied source location.

### C6. §6 Earth's normal modes (a distinct later example): **A (larger)**
- **Experience:** the whole Earth ringing for days after a great earthquake. This is kept clearly separate from Schumann resonances.
- **Deliverable:** one long-period spectrum showing the normal-mode peaks (for example ₀S₂ and ₀S₃) from several days of LHZ data.
- **Source:** EarthScope, so the C5 access point applies. The download is larger (days at 1 sample/s), so sizes come first.
- **Dependencies:** C5's access decision.
- **Acceptance:**
  - mode identifications are cited to a published table;
  - the processing window is stated;
  - no prediction claims.

### C7. §1 Sentinel-2 pairing; radar or microwave: **A**
- **Experience:**
  - a second instrument over the same Cape Town morning (finer visible/near-infrared bands, no thermal);
  - later, an actively transmitted microwave (radar) view, which the spec says to explain as "actively transmitted".
- **Deliverable:**
  - first, the same-morning Sentinel-2C acquisition already noted in the §1 assessment, with explicit date and time differences;
  - radar (Sentinel-1) as a separate later sub-step.
- **Source:** Copernicus data (free licence). The access route and any account need verifying at assessment (Planetary Computer, read anonymously, versus the Copernicus Data Space Ecosystem, which needs an account). Not retained.
- **Acceptance:**
  - registered extent;
  - explicit time difference;
  - masks kept;
  - honest band labels.

### C8. §4 Soundscape context from NOAA's processed levels: **R** (newly proposed; the spec lists a processed soundscape product as optional)
- **Experience:** how the one-minute clip compares with that whole day at the station.
- **Deliverable:** one day of NOAA's hybrid millidecade (HMD) levels for NRS11, 15 Nov 2020, with the clip's minute marked.
- **Source:** `_source-data/signals-sound/NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv` plus its metadata, retained. NOAA PAD open data policy.
- **Acceptance:**
  - units and reference pressure kept;
  - the 10–435 Hz calibration-check limit stated;
  - the processed product kept distinct from the recording.

### C9. §7 Microbarom companion product: **A** (optional, newly proposed scope)
- **Experience:** IS26's ocean-generated microbaroms (about 0.2 Hz) beside the maw detections. This shows a physical coupling to ocean waves while keeping the media separate, as the spec requires.
- **Deliverable:** the lower-microbarom product for the same station and days.
- **Source:** BGR lower-microbarom product (doi:10.25928/bgrseis_mblf-ifsd), CC BY 4.0, by byte-range retrieval as before. Not retained.
- **Acceptance:**
  - product band and aggregation correct;
  - no audio;
  - direction is not a source location.

### C10. §5 Marine expansion through the Watkins collection: **B-acc (external)**
- **Status:** the application was sent 3 Dec and is **awaiting the museum's reply. No permission is assumed.** This is separate from the released NOAA examples and is **not** a terrestrial source.
- **Next step:** on a reply, record its terms, then do a docs-only assessment of the seven provisional cuts.

### C11. §5 Terrestrial animal calls: **S** (Xeno-canto route: **B-acc**)
- **Experience:** land animals beside the marine calls, so the section covers different ecological worlds.
- **State:** no verified source with recording-specific rights yet. The particular Xeno-canto route was behind an automated-access challenge, and its key workflow is unverified (an account or key would be Chad's). That route's failure does not mean every source is unavailable.
- **Next step (active queue, on Chad's go):** a docs-only search of candidate recordings and their actual per-recording terms, through the browser pane with Chad at any challenge. Noncommercial licences that are compatible with this noncommercial project are acceptable; each recording's real terms are checked.

### C12. §3 South African ocean data: **S**
- **Experience:** local relevance (Cape Town and Durban waters).
- **State:** no South African wave-spectrum source has been assessed yet; the rights and access of candidate holders are unknown.
- **Next step (active queue, on Chad's go):** a docs-only source survey, with no contact. Any provider contact is a separate decision for Chad. The CDIP route stays parked.

### C13. §11 Spectrum-reference view: **A (reference only)**
- **Experience:** where selected communication, navigation and science bands sit, with 1090 MHz in context.
- **Deliverable:** a labelled reference chart of selected South African allocations from the ICASA 2026 plan (already read for §11). Allocation is shown as allocation: not measured reception, not exposure.
- **Source:** the ICASA 2026 plan cited for §11. **No retained copy was found** (`_source-data/signals-radio/` holds only the capture script and field inventory), so the exact source document must be confirmed, and any read or download announced, before "no acquisition" is promised. Yearly recheck.
- **Acceptance:**
  - every band traceable to the plan's table;
  - no receiver data.

**Not in C13:** receiver metrics, IQ and waterfall stay **X / deferred**. The capture was cancelled, and the waterfall is a separate hardware project. An independent home setup is assessed only after 27 Dec, on Chad's go.

### C14. §12A A resolved radio spectrum: **S** (MALS route: **B-acc**)
- **State:** the only ready-made MeerKAT spectra found (MALS DR3) state no licence, which blocks that route. The spectral-index map is a fit, not a spectrum. One candidate's missing licence does not exclude every source.
- **Next step (active queue, on Chad's go):** a docs-only search for a resolved radio spectrum with explicit, compatible terms.

### C15. §10 Solar radio, e-CALLISTO: **B-acc**
- **Blocker:** the host asks to be contacted before any usage. No contact has been made; contact is Chad's call.

### C16. §8 Schumann amplitude: **B-ev**
- **Blocker:**
  - the files carry no unit, and the paper labels amplitude as arbitrary units;
  - 157 of 1,029 rows are implausible;
  - the definition is unverified.
- **Recommendation:** close **this amplitude product** as not supportable from current evidence, unless the authors clarify it (contact only on Chad's go). That is not a finding that every Schumann amplitude observation is impossible; the definition and quality problem and this decision stay visible. C3 gives the meaningful extension instead.

### C17. §9 Ionosphere activation (N7): **☑ completed** (released 8 Dec, merge `dd93a33` of RC head `aed7627`; Claude 162/162; GPT final RC review PASS)
- **Permission status (GR13L, 2 May 2024, 10:25 UT):**
  - **GIRO/LGDC** (Ivan Galkin, 7 Dec 2026): educational use fine.
  - **SANSA Space Science** (Kate, 8 Dec 2026, 08:53 as shown in Chad's Gmail): **permission granted** for this single ionogram, for noncommercial educational use.
    - It may be hosted on the site and kept in the public repository, as the original PNG or a **pixel-identical lossless WebP**; visitors need no LGDC accounts.
    - **Overlays must stay visibly separate** from the original image.
    - Displayed autoscaled values may be quoted, labelled **"autoscaled — not manually verified"**.
    - The **exact acknowledgement** must be used: "Ionogram: Grahamstown/Makhanda ionosonde (GR13L), operated by the South African National Space Agency (SANSA). Data accessed via the Global Ionospheric Radio Observatory (GIRO) and the Lowell GIRO Data Center (LGDC), University of Massachusetts Lowell. Used with permission for noncommercial educational purposes."
    - The page must link to the original LGDC source page.
    - Any further SANSA data, automated or bulk retrieval, or commercial use needs a separate request.
- **Correspondence (private, Mac only):** `research/signals-correspondence/2026-12-06-giro/` holds `REPLY-2026-12-08-sansa-kate.md` (filed unchanged) and the correspondence log.
  - GPT has already thanked Kate in the existing thread. The sent text is to be filed there when relayed. **No duplicate reply.**
  - Drafts go to Chad before any send, and nothing is sent without his explicit instruction.
- **Chad's go (8 Dec, after the overview release):** "continue with C17 ionosphere activation in this thread, before cleanup and handover. Prepare the preview now; production still needs my exact-candidate approval." Scope: start from current main and integrate the preserved build without replacing the released overview; apply both permissions (exact SANSA acknowledgement, original LGDC source link, pixel-identical image, visibly separate overlays, "autoscaled — not manually verified" labels); keep correspondence private; focused activation, image/permission and overview-integration tests; adapt the disabled checks to the permitted payload while protecting other private material; GPT preview review, then the RC. No new downloads, emails, receiver capture or travel work.
- **Until released:** the feature stays unpublished on the live site (the overview release of 8 Dec kept it disabled; live paths 404).
- **Activation, as its own candidate after current-main integration:**
  - the preserved private r1 package, updated to the exact acknowledgement, the LGDC source link, the pixel-identical image, separate overlays and the "autoscaled — not manually verified" labels;
  - a scope check against SANSA's terms;
  - private-exclusion checks retired only as the activation changes them;
  - GPT review;
  - Chad's exact-candidate Approve line.

## 3. Recommended order
| Phase | Items | Why |
|---|---|---|
| **1** | ~~C0 overview~~ (done 8 Dec); ~~F1 focused polish fixes~~ (done 9 Dec, merge `b76cf9c`) | Small; improved what is live |
| **2** | **C2 band overlays: proposed next, on Chad's separate go**; C3 Schumann long-term; C8 soundscape context; C13 spectrum reference (after its source is confirmed) | Retained inputs, or an announced read for C13; each adds real depth to a released section |
| **3** | C1 SUVI pairing; C4 directional swell; C5 second seismic station | Small announced downloads; complete each section's stated goal |
| **4** | C7 Sentinel-2 (then radar); C9 microbaroms; C6 normal modes | Larger or optional |
| **Active source searches** (docs only, on Chad's go) | C11, C12, C14 | Searches can move now; each blocked route stays recorded |
| **External** | C10, C15, C16 | Move only when evidence, access or a reply changes, each on Chad's go |
| **Done (8 Dec)** | ~~C17 ionosphere activation~~ (merge `dd93a33`) | Released with the overview's ionosphere row |
| **Verification track** | V1–V4 (§5 below) | Runs alongside, with Chad at the device |

**Time-sensitive:** C5 and C6 cross EarthScope's 15 Dec authentication change. Either Chad gives a go for the anonymous download this week, or an account is needed later.

## 4. Carried user-facing fixes: a focused plan
### Confirmed defects (by reading the released code): ☑ all completed 9 Dec (merge `b76cf9c`)
- **☑ F1a, E13, §6 seismic (done):** after a natural end, the status line keeps "Playing …". The `ended` handlers (`signals-seismic.js`, lines 213 and 252) do not update `ss-pmsg`.
  - **Fix:** set "Finished. Press Play to hear it again."
  - **Check:** an ended-event test.
  - **Break:** `ended-keeps-playing`.
- **☑ F1b, R12, §8 Schumann (done; wraps to two lines below a 420 px chart, wording unchanged; baseline lifted 2 px, which also cured a 1 px bottom clip at every width):** at 390 px the x-axis caption "February 2023, source UT labels (day ticks at 00:00)" (`signals-schumann.js`, line 147) clips at the chart edge.
  - **Fix:** a shorter caption at narrow widths, or a wrapped caption, keeping the meaning.
  - **Check:** a 390 px caption-fit test.
  - **Break:** `caption-clips`.
- **Packaging:** F1a and F1b together form one small **`signals-polish` RC**: the two modules, their updated SRI and cache pins in `signals.html`, their tests and new checks, and the extended manifest. Tests cover a natural end for both audio variants, a cleared pool state, and the rendered 390 px caption (re-measured, not reused). The private-exclusion check runs. Nothing else rides along.

### Confirmed code hygiene (no user-visible effect)
- **☑ E14 (done):** `S.pool` is not cleared by `clearView()`. Its use is guarded by `S.codes`, which is cleared, so this is retention only.
  - Include it in F1 only because the module changes anyway, with a check that `S.pool` is null after a clear.

### Stale or historical tests (test debt, not product defects; no release needed)
- **☑ Historical gates (merged `982dbd6`, tests and records only; GPT PASS; rev 1.16):** activation `0g`/`0k`, overview `0g`, radio astronomy `0b`, Signals Animals `19b`, tooling `2a` now measure their exact reviewed pairs from Git objects (`phase1/signals/historical-gates.cjs`; pairs, controls and results in `reviews/2026-12-09-signals-histgates-preview.md`). Fault controls fail exactly their gate; missing history fails; current checks unchanged. Earlier note kept: radioastro 0b and animals 19b were whole-page growth gates measured against `origin/main`; on main the old 19b passed vacuously (0 B).
- **☑ Sound 1c (separate repair, not a historical gate; merged `c637dd9`, tests and records only; GPT PASS; rev 1.18):** the frozen whole-catalogue control list in `signals-sound-ui` 1c is retired (the current catalogue contract is owned by `signals-ui` 1e); 1c keeps only section 4's "historical recording" assertion, found by its `#sound` link; `BREAK=page-sound-label` fails exactly 1c. Sound suite 86/1 → 87/0; signals-ui 66/0; 0/162 served changed. Record `reviews/2026-12-09-signals-sound-1c-preview.md`.
- **☑ Animals test separation (separate repair; merged `e7d627a` of `e74c0e4`, tests and records only; GPT recheck PASS; N1 owner wording applied; rev 1.21; first preview change `0c5b3b2`, rev 1.19):** `animals-tab-ui` section 13 split into current checks (13c1 Animals links, 13c2 Animals Sources content, 13e assessment card, 13f Earth now), 42 historical commit-to-commit gates (retained unchanged, counted separately) and 78 retired preservation pins (reasons and owners printed each run); 92 controls retired with them (tl-script-edited and mh-sources-section-edited among them), 10 retargeted, 2 kept. Full suite 348/43 → 315/0 (current 273/0, historical 42/0); 0/162 served changed. Record `reviews/2026-12-09-animals-test-separation-preview.md`. **Revision 1 (rev 1.20; GPT HOLD R1–R3):** change `8981589`: 13m reads commits only (its current-tree Soil conditions retired; owners per GPT N1: soil-ui for behaviour and table/fixture validation, soil.js's pinned table fingerprint for data integrity, the manifest for soil.js only); the 20 maintenance gates no longer accept a working-tree difference; 13c2 scoped to the Animals section with every `#animals` anchor counted; 3 new controls (`hist-13m-scope`, `as-shortcut-duplicate-formatted`, `as-source-id-moved`). Section 13 46/0; 15 active controls each fail exactly their check; 269 functional results reused (non-13 code unchanged). Record `reviews/2026-12-09-animals-test-separation-preview-rev1.md`.
- `smoke-fixes` (S12): ten failed assertions before a harness timeout, identically on main.
  - **Plan:** characterise first. It may be a harness problem or a stale expectation.
- **☑ X14 `nine-markers` (repaired; on main since `076ca70`, tests only):** under the mutation the chart correctly refuses to draw; the run then aborted at `segs(undefined)` and, as GPT showed (R1), would have aborted again at check 14e's `readAt` focusing a missing chart; block 15 was unguarded, and block 16 (which already had its own try/catch) never ran because block 14 aborted. Now `segs` returns `NaN`, `readAt` returns `null` ("no chart"), blocks 14 and 15 are guarded with `finally`; the mutation run completes with **28 passed, 28 failed (fault caught)**, explicit failures and no uncaught error; clean 76/76 as before; the selected block-14 science breaks still bite.
- **☑ Schumann `draw-failure-ready` (repaired; on main since `076ca70`, tests only):** two routes reach a drawing failure: the reveal draw (line 90, silenced by the mutation) and the ResizeObserver redraw (line 180). A later redraw failure can **mask** the broken first route (the page ends `failed: draw` after briefly reporting `ready`). Check 12 now holds the observer for the first-draw case and records every status/view change from before Open (12a, 12a2), tests the redraw route on its own (12c, new break `redraw-failure-ignored`), and repeats the first Open unheld (12d), which shows the masking ordering directly. The mutation is caught 3/3 isolated and 3/3 under parallel load; the parallel-load limitation is closed by the observation design, not by the repeats.

### Tooling notes (T1/T2 fixed, T3 repaired; GPT PASS; on main since `076ca70`)
- **☑ T1 (fixed; GPT PASS incl. native macOS; on main since `076ca70`):** the overview CLI was a silent no-op when run through a macOS symlinked temp path. `phase1/signals/build_overview.mjs` runs only when its entry guard finds `process.argv[1]` equal to `fileURLToPath(import.meta.url)`; through a symlink (for example `/var` → `/private/var`) they differ, so nothing runs and nothing is printed. **Workaround:** run it from a canonical, non-symlinked path.
- **☑ T2 (fixed; GPT PASS; on main since `076ca70`):** `phase1/signals/release_manifest.mjs`'s progress message did not name the ionosphere folder. Coverage was correct; the line now names the folders actually collected and the paths kept from the base, and its parts add up to the total (62 + 28 + 72 = 162).
- **☑ T3 (repaired; on main since `076ca70`, tests only):** 11 of the sound suite's 12 failures came from the harness re-stamping the first `s.integrity` in `signals.html` (the overview's loader since `66d8d11`), so altered sound modules were refused at their fingerprint. From the code, the same applies to every BREAK served through that re-stamp; of those, only `no-codes-hash` was actually rerun under the old harness (it failed at 2a/2b, then crashed). The re-stamp now targets exactly one sound loader (harness error otherwise; boundary check 0z; fault control `HARNESS=first-loader-restamp` restores the eleven); 10d is explicit when Try again is hidden. Clean 86/87. Five selected breaks (`no-codes-hash`, `allow-reserved`, `late-revive`, `no-summary-check`, `shared-deadline`) now fail at their intended checks; the full sound break set was not rerun, so the intended coverage of the others is not freshly re-established. **1c** (catalogue list frozen before §11/§12A) stays a disclosed historical exception, not extended to pass.

### 4a. Reconciliation with checklist rev 103 (9 Dec)
| Checklist rev 103 (and revs 104–106) | This plan (rev 1.9) |
|---|---|
| Q1 F1a, Q2 F1b, Q3 E14: done, live (merge `b76cf9c`) | §4 ☑; §1 table F1 row |
| Q4 T1–T3: recorded, not in F1 | T1, T2 fixed and T3 repaired (with X14 and Schumann `draw-failure-ready`); GPT PASS; on main since `076ca70` |
| Q5 privacy items: Chad's decision | unchanged (§6 of the handover) |
| Q6 branch deletion: Chad's decision | unchanged; `signals-polish` and `signals-polish-rc` join the merged list at close-out |
| Served comparison in force | the F1 manifest `30138af2…e2b8` (§1) |
| Carried disclosures (Animals 13bf; activation 0g/0k; overview 0g) | §4, as GPT ruled; the Schumann item repaired (on main); sound 1c added as a disclosed historical exception |

### Findings needing investigation (not yet defects)
- **G11:** a forced mixed-stylesheet case (an old cached `style.css`). Characterise whether a real visitor can hit it.
- **F11:** the live leave/reopen check used synthetic pagehide/pageshow. A real bfcache check belongs in V3.
- **L13** (the live report is a reconstruction) and **A12** (subjective listening) are disclosures, not defects. Keep them as notes.

## 5. Verification track
| ID | What | Needs |
|---|---|---|
| **V1** | Safari on Mac, plus iPhone Safari, over the Signals sections in turn | Chad at the device |
| **V2** | Screen reader (VoiceOver) over tables, readouts and controls | Chad at the device |
| **V3** | Real bfcache, slow network (throttled), and hardware audio timing | Chad at the device, or the browser pane where possible |
| **V4** | Compressed transfer sizes measured from the live site | Browser |

Results become disclosed scope. Nothing is claimed beyond what was run.

## 6. Testing per change
- **Select from what changed:** each change runs its own module's suite, its new checks with proven breaks, and the shared dependencies it actually touches.
  - Shared loader or catalogue changes add `signals-ui` and a scoped `signals-nav`.
  - The full 3,886-case suite runs only if shared navigation code changes.
- **Reuse unchanged evidence:**
  - unchanged builders, sources and modules keep their filed results;
  - the live 162/162 is reused until a release changes served files.
- **No automatic broad reruns.** A broader pack needs a stated reason: a concrete change, a failure or a shared-system risk.
- **Release boundary, always:**
  - the private ionosphere boundary: `build_iono.py check-activated` (the permitted WebP once at its path; eight forbidden hashes; `--forbid-pixels` A2/A3, `--permit-pixels` A1; correspondence markers read at check time; `--baseline-tree` marker sets), with its negative control;
  - a manifest extended from the in-force base;
  - the pinned verifier;
  - Claude's live run after deployment.
- **Disclose:** carried failures, untested devices and the baseline exceptions listed in §4.
- **Byte gates:** measured against each change's frozen integration base, never against the historical gates.

## 7. Release isolation
- Each candidate branches from **current main** and carries **only its own payload**. No parked branch is merged into it: `animals-prep`, `sun-isois-proto`, `earth-from-space-*` and `cape-town-*` (see `reviews/2026-12-08-github-branch-inventory.md`).
- **One public RC in flight at a time,** so the manifest chain stays linear. Docs-only assessments can run in parallel.
- **Records:** necessary pre-release provenance, REGISTER, the manifest, reviewed RC records and tests accompany the candidate. Post-release observations follow the release. Unrelated records and work stay out.

## 8. Branches (summary; detail in the inventory)
- **Cleanup candidates for Chad (8 Dec close-out):** eleven branches proven merged into main `32da27b`: `signals-gw-g8`, `signals-iono-activate`, `signals-overview-assess`, `signals-overview-rc`, `signals-overview-ui`, `signals-radio-assess`, `signals-radio-rc`, `signals-radio-ui`, `signals-radioastro-assess`, `signals-radioastro-rc`, `signals-radioastro-ui`. Claude's deletion was refused (git push 403 from the session proxy; the API route was refused by a safety check); no other route is tried. Eight unique branches are kept: `animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `earth-from-space-stage-d-docs-r2`, `sun-isois-proto`, `widths-preview-rc`.
- **Preserve:** Animals, Sun, Earth from Space, Cape Town and the widths preview.
