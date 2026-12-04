# SIGNALS programme checklist

**Rev 47, 4 Dec 2026** (section 7 preview r1 passed by GPT; rev 46: section 7 preview r1 for GPT's recheck; rev 45: section 7 branch preview for GPT; rev 44: section 7 assessment passed by GPT, rev 2.1 tidy; rev 43: section 7 assessment rev 2 for GPT's focused recheck; rev 42: section 7 assessment rev 1 for GPT; rev 41: section 8 closed out; next proposed section 7; rev 40: section 8 live; rev 39: section 8 RC passed by GPT, summary row corrected; rev 38: section 8 RC for GPT; rev 37: section 8 branch preview for GPT; rev 36: section 8 assessment passed by GPT, D2 tidy; rev 35: section 8 rev 2 for GPT's recheck; rev 34: section 8 assessment rev 1 for GPT; rev 33: section 2 closed out; next proposed section 8; rev 32: section 2 live; rev 31: section 2 RC passed by GPT, records filed; rev 30: section 2 RC prepared; rev 29: section 2 preview r1; rev 28: section 2 branch preview built; rev 27: section 2 rev 2.1 addendum; rev 26: section 2 rev 2 for GPT's focused recheck; rev 25: section 2 assessment rev 1 for GPT; rev 24: section 1 closed out; rev 23: section 1 live; rev 22: section 1 RC passed by GPT; records filed; summary row corrected; rev 21: section 1 RC prepared; L5 done; rev 20: section 1 R1 drawing boundary fixed; rev 19: section 1 R1–R3/C1 fixed for GPT recheck; rev 18: section 1 preview integrated onto main b447251; rev 17: section 1 branch preview built for GPT review; rev 16: section 1 rev 2.3: GPT R1–R4 closed, R5 answered; rev 15: rev 2.2: aerosol QA acquired on Chad's word and analysed, D11 added; rev 14: rev 2.1, USGS caveats read in full; rev 13: rev 2; rev 12: section 1 rev 1; rev 11: section 10 live and closed out; the section 10 assessment, preview, RC and release rows were updated in place during the thread; rev 10 was the section 6 close-out; rev 9 section 6 live; rev 8 its release candidate; rev 7 its preview r1; rev 6 its first preview; rev 5 its assessment rev 2; rev 4 its assessment rev 1; rev 3 the section 5 close-out; rev 2 the section 4 close-out; rev 1 the section 3 close-out). Statuses: done, closed, deferred, remaining, carried.

- Spec: `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (GPT, rev 1, filed unchanged).
- Scope and order: `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`.
- Live releases: section 3 `reviews/2026-12-01-signals-release-record.md` (merge `2dc0942` of `c7a4016`); section 4 `reviews/2026-12-01-signals-sound-release-record.md` (merge `7e2cc53` of `437a362`); section 5 `reviews/2026-12-02-signals-animals-release-record.md` (merge `42fe011` of `302a370`); section 6 `reviews/2026-12-02-signals-seismic-release-record.md` (merge `6b6ec58` of `6aa7ce4`); section 10 `reviews/2026-12-03-signals-solar-release-record.md` (merge `112731a` of `ece7f0f`); section 1 `reviews/2026-12-03-signals-landsat-release-record.md` (merge `049d1a3` of `272413f`); **section 2 `reviews/2026-12-04-signals-spectral-release-record.md` (merge `7886f89` of `ab5bb21`)**; **section 8 `reviews/2026-12-04-signals-schumann-release-record.md` (merge `20cefc9` of `74efdd7`)**.
- Section 7 assessment: `docs/concepts/SIGNALS-SECTION7-ASSESSMENT-AND-PROPOSAL.md` rev 2.1 (GPT recheck PASS; Chad's D1–D11 accepted); preview record `reviews/2026-12-04-signals-infrasound-ui-preview.md`.
- Current handover: `reviews/2026-12-04-signals-handover-after-section8.md` (Project `claude/HANDOVER-SIGNALS.md`). *(Rev 41; the section 2 handover is history.)* *(Rev 33 named `reviews/2026-12-04-signals-handover-after-section2.md`.)* *(Rev 33; the section 1 handover is history.)* *(Rev 24 named the section 1 handover; the section 10 handover is history.)* *(Until rev 11 this line still named the section 5 handover; the section 6 close-out missed it.)*

## Section 3 — Ocean swell (first chunk, with the shared shell)

| # | Item | Status | Record |
|---|---|---|---|
| G0 | GPT's master spec filed unchanged; Chad's scope and order recorded | done | spec; `SIGNALS-SCOPE-AND-SEQUENCE.md` |
| G1 | Step 1: assess the shell plus section 3 with one NDBC buoy (realtime vs QC archive; 41120 vs 41025; audio requirements assessed, not built) | done (GPT PASS on rev 2) | `docs/concepts/SIGNALS-STEP1-ASSESSMENT-AND-PROPOSAL.md` rev 2; `reviews/2026-12-01-signals-step1-independent-review-gpt.md`, `…-step1-rev2-recheck-gpt.md` |
| G2 | Decisions D1–D9 (Chad): 7th tab; all 12 labels, only §3 live; 41025 Oct QC archive; 18–25 Oct; frequency default with period option kept in m²/Hz; computed Hm0/peak shown; no separation line; fixed log scale with zero/missing states; CDIP parked | done | STATUS 1 Dec; assessment §5.6 |
| G3 | Branch preview (`signals-ui`) | done (GPT REVISE: R1 late-hash reveal, R2 partial panel) | `reviews/2026-12-01-signals-ui-preview.md`; `…-preview-review-gpt.md` |
| G4 | R1/R2 fixes: terminal fail, gates, prepare→commit, metadata and grid validation | done (GPT PASS) | `reviews/2026-12-01-signals-ui-r1r2-fix.md`; `…-r1r2-recheck-gpt.md` |
| G5 | Release candidate: Sources section, REGISTER entry, Animals pins (SG_*), 76-path manifest and verifier, final affected validation | done (GPT release review: R1 provenance only; R1 PASS) | `reviews/2026-12-01-signals-release-rc.md`, `…-rc-review-gpt.md`, `…-rc-r1.md`, `…-rc-r1-recheck-gpt.md` |
| G6 | Release on Chad's own Approve line (page only, no hub) | **done, live**: merge `2dc0942` of `c7a4016`; 76/76 (Claude, 10:06:56–10:07:27 UTC) | `reviews/2026-12-01-signals-release-record.md` |
| G7 | GPT independent live check | done: PASS, 76/76 at 12:19:40–12:20:19 SAST; no rollback | `reviews/2026-12-01-signals-section3-independent-live-check-gpt.md` |
| G8 | Close-out: records, Mac mirror, cleanup, handover | done (rev 1) | `reviews/2026-12-01-signals-handover-after-section3.md` |
| G9 | CDIP (wave buoys) access | **closed as access check (1 Dec)**: reachable (HTTP 200, site and THREDDS) through Chad's Netherlands VPN; the cause of the earlier 403 is unestablished. CDIP stays parked; not a dependency. | section 4 assessment rev 2 (header and §9); STATUS 1 Dec |
| G10 | Real phone, Safari, screen reader, hardware GPU; 10 px tabs at 320–340 px | deferred, carried | release record §7 |
| G11 | Forced mixed-stylesheet case (old cached `style.css`) | carried (disclosed limit) | release record §7 |
| G12 | Unexplained earlier parallel-run failure of `signals-ui` | carried | release record §7 |
| G13 | Two stale Animals tamper definitions (`mh-sources-section-edited`, `tl-script-edited`) | deferred (pre-existing test debt) | release record §7 |
| G14 | Animals assessment refresh must integrate current main (Signals nav + Sources) | carried to Animals | GPT live check |

## Section 4 — Underwater sound (NOAA NRS11, one minute)

| # | Item | Status | Record |
|---|---|---|---|
| S0 | Chad's go: docs-only assessment of one deployment and one short clip; small sample acquisition with per-file checkpoints | done | STATUS 1 Dec 12:10 UTC |
| S1 | Assessment rev 1 → GPT REVISE (R1–R6) → rev 2 → GPT PASS | done | `docs/concepts/SIGNALS-SECTION4-ASSESSMENT-AND-PROPOSAL.md` rev 2; `reviews/2026-12-01-signals-section4-assessment-review-gpt.md`, `…-assessment-rev2-recheck-gpt.md` |
| S2 | Decisions D1–D8 (Chad): NRS11 via NOAA; full 60 s; log 10–2000 Hz on real bin edges; fixed 40–120 dB with below/above/masked; original speed and level with volume; separate lazy module; FLAC; 1 s maxima summary plus keyboard readout. Original level "comfortably audible" (Chad) | done | STATUS 1 Dec 12:34 UTC |
| S3 | Sample retained on the Mac (`_source-data/signals-sound/`, 8 files, `CHECKPOINTS.md`, `SHA256SUMS`) | done | assessment rev 2; REGISTER |
| S4 | Branch preview (`signals-sound-ui`, code `e1438cd`) → GPT REVISE (R1 late audio, R2 exposure, R3 Back, R4 no-canvas text) | done | `reviews/2026-12-01-signals-sound-ui-preview.md`; `…-preview-review-gpt.md` |
| S5 | R1–R4 fixes (code `1d35092`) → GPT PASS (real Back-cache restore checked in Mac Chrome) | done | `reviews/2026-12-01-signals-sound-ui-preview-r1.md`; `…-preview-r1-recheck-gpt.md` |
| S6 | Release candidate `437a362` (payload `b8e6ab5`): Sources `#signals-sound`, REGISTER, Animals SD_* pins, 80-path manifest and verifier, serial validation; module budget 28,000 B accepted by Chad | done (GPT PASS; smoke-fixes wording corrected by appendix) | `reviews/2026-12-01-signals-sound-release-rc.md`; `…-release-rc-review-gpt.md` |
| S7 | Release on Chad's own Approve line (page only, no hub) | **done, live**: merge `7e2cc53` of `437a362`; 80/80 at 16:09:50–16:10:23 UTC | `reviews/2026-12-01-signals-sound-release-record.md` |
| S8 | GPT independent live check | done: manifest gate and all 80 live files (relayed by Chad in chat; no review file was provided) | release record; STATUS |
| S9 | Close-out: re-verify 80/80 (16:31:30–16:33:10 UTC), records, Mac mirror, cleanup, handover | done (rev 2) | `reviews/2026-12-01-signals-handover-after-section4.md` |
| S10 | Second browser engine, real phone, Safari, screen reader | deferred, carried | release record §4 |
| S11 | Science limits: nominal UTC (absolute accuracy not established); HMD agreement 10–435 Hz only; recorder/mooring self-noise; Navy redactions' appearance undocumented; tone sources unidentified | carried (shown on the page and in Sources) | Sources `#signals-sound`; REGISTER |
| S12 | `smoke-fixes`: ten failed assertions before its harness timeout, identically on main | carried (baseline exception) | RC record appendix |

## Section 5 — Animal calls (four NOAA SanctSound example clips)

| # | Item | Status | Record |
|---|---|---|---|
| A0 | Chad's go: docs-only assessment; then the bounded 29-file NOAA sample (5,456,858 B) with per-file checkpoints | done | STATUS 2 Dec |
| A1 | Assessment rev 1 → GPT REVISE (four revisions) → rev 2 → GPT PASS | done | `docs/concepts/SIGNALS-SECTION5-ASSESSMENT-AND-PROPOSAL.md` rev 2; `reviews/2026-12-02-signals-section5-assessment-review-gpt.md`, `…-assessment-rev2-recheck-gpt.md` |
| A2 | Decisions D1–D9 (GPT's recommendations, adopted in Chad's build go): NOAA SanctSound; recordings A–D (dolphins "species not identified"); relative levels only; original plus NOAA's 6×; 8 kHz humpback with gated anti-alias filter; no detection marks; sanctuary/site/depth/rounded position; separate lazy module with one player across §4/§5; shared 10 Hz–24 kHz log axis | done | STATUS 2 Dec; assessment rev 2 |
| A3 | Sample retained on the Mac (`_source-data/signals-animals/`, 29 files, `CHECKPOINTS.md`, `SHA256SUMS`, `fetch-log.json`) | done | assessment rev 2; REGISTER |
| A4 | Branch preview `cae6ab5` → GPT REVISE (R1 +6.02 dB playback gain, R2 6× volume, R3 6× intent/ownership, R4 summary winners by code) | done | `reviews/2026-12-02-signals-animals-ui-preview.md`; `…-ui-preview-review-gpt.md` |
| A5 | R1–R4 fixes, preview r1 `21d7d7c` → GPT PASS. Chad accepted **P1** (corrected 4 kHz blue-whale playback) and **P2** (55,000 B module cap) | done | `reviews/2026-12-02-signals-animals-ui-preview-r1.md`; `…-ui-preview-r1-recheck-gpt.md` |
| A6 | Release candidate `302a370` (payload `7980d84`): Sources `#signals-animals`, REGISTER, Animals SA_* pins (13bc–13be, 378 checks), 91-path manifest and verifier, serial validation. GPT REVISE R1 (broad-sweep freeze `1d01688` not retrievable: amended away) → published as a review ref plus bundle → GPT PASS | done | `reviews/2026-12-02-signals-animals-release-rc.md`, `…-rc-review-gpt.md`, `…-rc-r1.md`, `…-rc-r1-recheck-gpt.md` |
| A7 | Release on Chad's own Approve line (page only, no hub) | **done, live**: merge `42fe011` of `302a370`; 91/91 at 08:34:10–08:34:51 UTC | `reviews/2026-12-02-signals-animals-release-record.md` |
| A8 | GPT independent live check | **not done**: GPT read Claude's report only (relayed by Chad; no file); optional, carried | release record §7 |
| A9 | Close-out: re-verify 91/91 (09:50:30–09:51:08 UTC), records, Mac mirror, cleanup, handover | done (this revision) | `reviews/2026-12-02-signals-handover-after-section5.md` |
| A10 | Second browser engine, real phone, Safari/iOS unlock, screen reader, hardware audio timing | deferred, carried | release record §4 |
| A11 | Science limits: nominal UTC; labels are NOAA's with differing same-recorder context; dolphin species not identified; animal positions/numbers unknown; relative, uncalibrated levels (NOAA processing undocumented); blue-whale detector offset unresolved; 6× content ≤ 166.7 Hz, 21.45 dB an RMS estimate; quality bands (A 20–50 Hz Compromised; below 20 Hz unstated) | carried (shown on the page and in Sources) | Sources `#signals-animals`; REGISTER |
| A12 | Chad's listening ("sounded good"): subjective, not tied to an exact freeze | carried (note only) | GPT preview r1 recheck |
| A13 | Temporary review ref `review-signals-animals-sweep-1d01688` | closed: deleted at close-out; bundle retained in `_preserved/` | handover §9 |

## Section 6 — Seismic frequencies (assessment)

| # | Item | Status | Record |
|---|---|---|---|
| E0 | Chad's go: docs-only assessment with small sample acquisition (told before each download) | done: 4 files, 264,968 B, retained in Mac `_source-data/signals-seismic/` with checkpoints | STATUS 2 Dec |
| E1 | Assessment rev 1 (us6000jllz at II.SUR.00.BHZ, 01:15–02:15 UTC; access, rights, timing, response, spectra, audio, sizes, bounded proposal, D1–D10) | done, **for GPT review** | `docs/concepts/SIGNALS-SECTION6-ASSESSMENT-AND-PROPOSAL.md`; evidence `reviews/evidence/2026-12-02-signals-seismic-step1/` |
| E2 | GPT review of rev 1: feasibility PASS, REVISE (R1 PSD scale, R2 filter zones, R3 timing wording, R4 contract) | done; filed unchanged | `reviews/2026-12-02-signals-section6-assessment-review-gpt.md` (`e5792237…943f`) |
| E2a | Rev 2 answering R1–R4 (corrected script, evidence, figure, response) | done, **for GPT recheck** | assessment rev 2; evidence `reviews/evidence/2026-12-02-signals-seismic-step1-rev2/` |
| E2b | GPT recheck of rev 2: PASS, R1–R4 closed | done; filed unchanged | `reviews/2026-12-02-signals-section6-assessment-rev2-recheck-gpt.md` (`e3f0c144…fb93`) |
| E3 | Chad's decisions: the recommended choices (padded window, velocity + counts toggle, filter, 102.4 s/25.6 s, three spectra, predicted marks, ×800 + P excerpt, lazy module, one player); sound level accepted | done (his go, 2 Dec) | STATUS 2 Dec |
| E5 | Padded acquisition (200,704 B + 12,238 B), central 72,000 samples identical, processing differences reported | done | preview record §2 |
| E6 | Branch preview `signals-seismic-ui` (builder 21/21, UI 68/68, 24 breaks, regressions pass) | done, **for GPT review** | `reviews/2026-12-02-signals-seismic-ui-preview.md` |
| E7 | P1 colour range | done: Chad chose −200 to −60 dB (2 Dec) | preview r1 |
| E8 | GPT preview review: REVISE (R1 excerpt ownership, R2 per-minute winner from unrounded PSD, R3 pooled readout; UTC carry, read cap, Sources wording) | done; filed unchanged | `reviews/2026-12-02-signals-seismic-ui-preview-review-gpt.md` (`767ded4b…d14d`) |
| E9 | Preview r1 (targeted tests failing on `f526aff`: 23/53; r1 53/53; UI 71/71; breaks 24/24 + 7 targeted; builder 23/23; regressions pass) | done | `reviews/2026-12-02-signals-seismic-ui-preview-r1.md` |
| E9a | GPT preview r1 recheck: PASS, R1–R3 closed, P1 complete | done; filed unchanged | `reviews/2026-12-02-signals-seismic-ui-preview-r1-recheck-gpt.md` (`856c8ece…8593`) |
| E10 | P2 module cap | done: Chad accepted 55,000 B and retained the 210,000 B first-open cap (2 Dec) | RC record §7 |
| E11 | Release candidate `6aa7ce4` (payload `9ccf1f4`: REGISTER, Sources Files paragraph, manifest 99 paths, pinned verifier; Animals pins 13bf–13bh, 390/0, breaks 100/102; full affected sweep with main baselines) | done | `reviews/2026-12-02-signals-seismic-release-rc.md` |
| E11a | GPT release review: PASS | done; filed unchanged | `reviews/2026-12-02-signals-seismic-release-rc-review-gpt.md` (`9b427cf4…6a3f`) |
| E12 | Chad's Approve line (`6aa7ce4`); merge `6b6ec58` (tree equals the candidate's); pushed 15:51:37 UTC; verified 99/99 live twice; short live functional check | done | `reviews/2026-12-02-signals-seismic-release-record.md`; report `reviews/evidence/2026-12-02-signals-seismic-live-verify-report.json` |
| E13 | Live finding: after a natural end the status line keeps "Playing the …" (the `ended` handler does not update `ss-pmsg`); wording only | **carried** (a fix changes the module: needs its own review and Approve) | release record §3 |
| E14 | GPT's nonblocking `S.pool` retention after `clearView` | **carried** | GPT preview r1 recheck |
| E15 | Close-out: live re-verified 99/99 (15:59 UTC); hub 0.6.25; branches deleted; Mac and Project cleanup; handover | done | `reviews/2026-12-02-signals-handover-after-section6.md` |
| E16 | The pre-amend sweep commit `e3fb685` (never pushed) | **closed**: bundle in Mac `_preserved/` (`e069e323…42b8`, verified) | handover §2 |
| E17 | Independent GPT live check of section 6 | **not done** (optional) | — |
| E18 | Second engine, phones, Safari/iOS, screen readers, bfcache | **deferred** | release record §4 |
| E4 | Authentication: EarthScope dataselect needs an account from 15 Dec 2026 (not a feature deadline; the build uses retained bytes; the anonymous AWS route may remain) | carried | assessment §3 |

## Section 1 — Electromagnetic frequencies (Landsat 9 band comparison, Cape Town, 25 Nov 2025)

| # | Item | Status | Record |
|---|---|---|---|
| L0 | Chad's go: docs-only assessment of one Cape Town-area band comparison; download approved at the Mac (12 files, 562,694,329 B stated before fetching) | done | assessment header |
| L1 | Sample: 11 Landsat C2 L2 files saved after each matched USGS's published SHA-512 (11/11); mirror MTL.json kept labelled (bytes differ, values equal MTL.txt); Mac `_source-data/signals-landsat/` (`SHA256SUMS`, `fetch-log.json`, `check-rev1/`) | done | assessment §2; `reviews/evidence/2026-12-03-signals-section1-assessment/` |
| L2 | Assessment and proposal rev 1 (`70ccb7a`) → GPT feasibility PASS, proposal REVISE R1 (quality contract), R2 (display grid/crop), R3 (representative sizes), R4 (trial manifest) | done | `reviews/2026-12-03-signals-section1-assessment-review-gpt.md` (`507cfb8e…5bf5`) |
| L2a | Rev 2 (`d09f2f6`) and rev 2.1 (USGS Known Issues/SR/ST read in full; flag-location correction; D10 recommended) (no new source bytes): quality policy and counts, crop pinned and extended for Robben Island, PixelIsPoint convention, marker check, RGBA/palette/mask/table sizes, manifest repaired, USGS SHA-512 pins filed, USGS centre wavelengths, MTL group-path compare, D9–D10 | done (GPT rev 2.2 recheck: R1–R4 closed) | assessment rev 2; evidence `…-rev2` files; Mac `check-rev2/` |
| L2b | D10 done: `SR_QA_AEROSOL` acquired (USGS SHA-512 match; manifest 15/15) and analysed; D11 Mark/Exclude measured | done | assessment rev 2.2 §7.4; `aerosol-rev2.json` |
| L2c | GPT rev 2.2 recheck: R1–R4 closed (131 comparisons), REVISE R5 → rev 2.3 (§8.6 overlay contract, aerosol table, pending/failure states, offline check) | done (GPT rev 2.3 R5 recheck PASS, filed `reviews/2026-12-03-signals-section1-assessment-rev23-r5-recheck-gpt.md`, `a10691cd…4e41`) | `reviews/2026-12-03-signals-section1-assessment-rev22-recheck-gpt.md` (`7eda7062…b3f5`); `r5-check.json` |
| L3 | Chad's decisions D1–D9, D11 (and D8 caps) and build go | done (3 Dec: "I accept D1–D9 and D11 as stated in rev 2.3 … Go: build the bounded section 1 branch preview") | assessment rev 2.3 §10 |
| L3a | Branch preview `signals-landsat-ui`: module 21,846 B, first open 276,007 B; page suite 72/72, 17/17 breaks; builder 21/21; shared suites pass (two catalogue pins updated) | superseded by L3b (preserved at `7084b18`) | `reviews/2026-12-03-signals-landsat-ui-preview.md` |
| L3b | Preview integrated onto main `b447251` (Animals live): branch `signals-landsat-ui-r2`; combined diff identical to the preview's; bytes and pins unchanged; Signals suites pass; Animals tab baseline 349/42 unchanged | superseded by L3c (GPT: REVISE R1–R3, C1, `2026-12-03-signals-landsat-integrated-preview-review-gpt.md`) | preview record, addendum |
| L3c | R1–R3 and C1 fixed: deadlines terminal, aerosol default and checkbox truthful, drawing failures contained, bitmaps closed; suite 91/91, 25/25 breaks; module 23,878 B, first open 278,039 B | superseded by L3d (GPT recheck: R2, R3, C1 closed; REVISE R1 drawing boundary, `2026-12-03-signals-landsat-r1-fixes-recheck-gpt.md`) | preview record, addendum 2 |
| L3d | R1 drawing boundary fixed: later-view deadline rechecked after drawing; 14i control + 14j (fails on `62242cd`); suite 95/95; module 24,231 B, first open 278,392 B | done: GPT PASS, R1 closed (`reviews/2026-12-03-signals-landsat-r1b-recheck-gpt.md`) | preview record, addendum 3 |
| L6 | RC `signals-landsat-rc`: served tree = `25e67bb`; manifest 133 paths extending Animals' 124 (added 9, changed 2); pinned verifier | done: GPT PASS for `85da331` (`reviews/2026-12-03-signals-landsat-release-rc-review-gpt.md`) | `reviews/2026-12-03-signals-landsat-release-rc.md` |
| L7 | Release: Chad's Approve line naming the final records-only head; merge, deploy, pinned verifier (manifest_ok and 133/133), live inspection | **done, live**: Chad's Approve line; merge `049d1a3` of `272413f`, pushed 18:15:58 UTC; verifier manifest_ok and 133/133 (18:24:14–18:25:12 UTC); live inspection | `reviews/2026-12-03-signals-landsat-release-record.md` |
| L4 | Sentinel-2 pairing; radar/microwave | deferred (D7) | assessment §3.4 |
| L5 | USGS checksum recheck before freezing any candidate (metadata only) | done 3 Dec 18:02:48 UTC: 12/12 equal | `reviews/evidence/2026-12-03-signals-landsat-rc/` |
| L8 | Close-out: identity recorded (payload `25e67bb` = approved `272413f` = merge `049d1a3` tree = main `1c4bf52`, 133/133 blobs); hub 0.6.25 untouched (read 18:33:48 UTC); branches deleted; Mac/Project sync and cleanup; handover | done (rev 24) | release record §7; `reviews/2026-12-03-signals-handover-after-section1.md` |
| L9 | Independent GPT live check | **not done** (optional) | — |
| L10 | Real phones, Safari/second engine, screen readers, real bfcache, slow real networks, hardware/performance | **deferred** | release record §7 |
| L11 | Animals tab suite baseline 349/42 (historical failures, identical on main); pins not extended | **carried** | preview record addendum 1 |
| L12 | Science limits shown on the page and in Sources (USGS SR/ST caveats, qualitative aerosol rating, ST_QA as estimated uncertainty, no field validation); builder control `stqa-positive` not run (no ST_QA = 0 in the crop) | **carried** | Sources `#signals-em`; REGISTER |
| L13 | Live report is a reconstruction (note in the file), not a browser export | **carried** (disclosed) | release record §7 |

## Section 2 — Spectral fingerprints (USGS Spectral Library Version 7 reference spectra)

| # | Item | Status | Evidence |
|---|---|---|---|
| F0 | Chad's go: docs-only assessment of two or three documented USGS samples; download approved at the Mac (stated list; fallback 29,429,110 B taken because partial reads were refused) | done | assessment header |
| F1 | Sample: 3 zips (ScienceBase MD5 equal), 2 metadata XMLs (sizes equal, MD5s differ), DS 1035; 48 members extracted unchanged; Mac `_source-data/signals-spectral/` | done | `reviews/evidence/2026-12-04-signals-spectral-assessment/SOURCE-HASHES.txt` |
| F2 | Assessment and proposal rev 1 (`8d9dbf1`): three Beckman spectra recommended, values and band reproduction measured, derivative costs, display contract, D1–D7 | done: GPT feasibility PASS, proposal REVISE R1 (band integration bridged gaps, false coverage, zero nodes), R2 (data/failure contract) | `reviews/2026-12-04-signals-section2-assessment-review-gpt.md` (`4f2ecda0…6998`); evidence zip (`ddc7ed2e…054f`) |
| F2a | Rev 2: R1 per-run splines, independent coverage, full-grid integration, 3 kaolinite bands withheld, controls C1–C4 (rev 1 fails, rev 2 passes); R2 §8.4 contract and caps; rights closed (USGS public domain); record corrections (no new source bytes) | done: GPT recheck R1 closed, R2 loading contract accepted; data-size correction requested | `reviews/2026-12-04-signals-section2-assessment-rev2-recheck-gpt.md` (`76e79649…d259`) |
| F2b | Rev 2.1 addendum: complete data file measured (26,115 / 14,820 B); caps data 26,500 / module 18,500 (target) / first open 45,000 B; error-band label; "handled the missing channels" | done (GPT PASS on rev 2.1, F2c; status corrected at close-out from "for GPT check") | assessment rev 2.1; `measure_schema.py`; `schema-size-rev2-1.json` |
| F2c | GPT rev 2.1 recheck: PASS, R1 and R2 closed | done | `reviews/2026-12-04-signals-section2-assessment-rev21-recheck-gpt.md` (`37f5fa54…7b70`; corrected at close-out from "…7d70") |
| F3 | Chad's decisions D1–D7 and build go | done (4 Dec: "I accept D1–D7 as recommended in assessment rev 2.1 … Go: build the bounded section 2 branch preview") | assessment rev 2.1 §10 |
| F4 | Branch preview `signals-spectral-ui`: module 14,224 B, data 26,115 B, first open 40,339 B; page suite 80/80, 21/21 breaks; builder 27/27; shared Signals suites pass (two catalogue pins updated); animals-ui 19b fails by design (page-growth gate), disclosed | superseded by F4a (GPT REVISE R1 band state after reopen/retry; C1 disclaimer lead-in; C2 19b wording) | `reviews/2026-12-04-signals-spectral-ui-preview-review-gpt.md` (`23f86caa…03bd`; corrected from "…024e", the zip's suffix) |
| F4a | Preview r1: band reset per Open (8c–8f, 13b fail on `e766d19`); band breaks retargeted/added (22 definitions: 2 rerun, 20 reused; corrected from "23/23"); C1 "Reference only:"; 19b recorded as a historical whole-page gate, 107/108, +8,521 B; module 14,324 B, first open 40,439 B | done: GPT recheck PASS at `2f2bb09` (R1 closed; C1, C2 addressed) | `reviews/2026-12-04-signals-spectral-ui-preview-r1-recheck-gpt.md` (`3c9a3dfd…986`) |
| F5 | ScienceBase metadata recheck before freeze (size, MD5 of `ASCIIdata_splib07a.zip`) | done 4 Dec 05:31:38 UTC: equal | `reviews/evidence/2026-12-04-signals-spectral-rc/sciencebase-recheck-2026-12-04.json` |
| F6 | RC `signals-spectral-rc`: payload = GPT-passed `2f2bb09` (served files unchanged); manifest 136 paths extending the 133-path base; pinned verifier | done: GPT PASS for `5176ccf` | `reviews/2026-12-04-signals-spectral-release-rc.md`; `reviews/2026-12-04-signals-spectral-release-rc-review-gpt.md` (`2a431722…0dc4`), zip (`07913812…c6bf`) |
| F7 | Release: Chad's Approve line naming the final records-only head; merge, deploy, pinned verifier (manifest_ok and 136/136), settled-section inspection | **done, live**: Chad's Approve line on `ab5bb21`; merge `7886f89` pushed 05:51:14 UTC; Pages 05:52:12; verifier manifest_ok and 136/136 (05:56:36–05:57:29 UTC); live inspection | `reviews/2026-12-04-signals-spectral-release-record.md`; `reviews/evidence/2026-12-04-signals-spectral-live-verify-report.json` |
| F8 | Close-out: identity recorded (136/136 blobs equal across `2f2bb09`, `5176ccf`, `ab5bb21`, `7886f89`, `333a611`; merge tree `6d495188…` = approved head's); hub 0.6.25 untouched (read 06:16:09 UTC); branches `signals-spectral-ui`, `signals-spectral-rc` deleted; Mac/Project cleanup and sync; handover | done (rev 33) | release record §6; `reviews/2026-12-04-signals-handover-after-section2.md` |
| F11 | Live leave/reopen check used synthetic `pagehide`/`pageshow`; drawing-failure retry not injected live (passed in suite before release) | **carried** | release record §6.6 |
| F12 | Science/source qualifications (2003 descriptions superseded; metadata XML MD5s differ, sizes equal; measurement geometry; no identification) | **carried** (on the page and in Sources as applicable) | assessment rev 2.1; Sources `#signals-spectral` |
| F13 | `signals-animals-ui` 19b: 107/108 at `e766d19` (+8,521 B; now +8,529 B), historical whole-page gate; no Animals cleanup or pin extension | **carried** (disclosed) | preview record §6 |
| F14 | ScienceBase metadata recheck yearly and before any rebuild | **carried** | REGISTER |
| F9 | Independent GPT live check | **not done** (optional) | — |
| F10 | Real phones, Safari/second engine, screen readers, real bfcache, slow networks, hardware | **deferred** | release record §5 |

## Section 8 — Schumann resonances (Nagycenk, Zenodo 13220677 v2.0)

| # | Item | Status | Evidence |
|---|---|---|---|
| R0 | Chad's go (4 Dec): docs-only assessment and bounded proposal; download approved at "yes download" (8 measured files 172,848 B + record export) | done | assessment header |
| R1 | Sample: 8 measured files, MD5 equal to Zenodo, SHA-256 recorded; record export 22,180 B; model files not acquired; Mac `_source-data/signals-schumann/` | done | assessment §2; `reviews/evidence/2026-12-04-signals-schumann-assessment/` |
| R2 | Assessment rev 1 (`edd82c5`) for GPT's review (D1–D9) | done: GPT feasibility PASS, proposal REVISE R1 (time/uncertainty wording), R2 (cavity diagram, qualified explanation), source-record corrections | `reviews/2026-12-04-signals-section8-assessment-review-gpt.md` (`781072a0…cb85`); zip (`fa1ac9d4…a359`) |
| R3 | Paper (Sátori et al. 2024) full-text read of §2.1 and §7 | **done by GPT** (publisher full text read directly, Figure 9 inspected; Claude's own read was a summarising fetch). Not a reproduction of the paper's figures or validation of its interpretation | GPT review; assessment §11 |
| R4 | Rev 2 answering R1, R2 and the record corrections (no new source bytes; script rev 2 hashes MD5 from bytes; draft derivative 9,652 B) | done: **GPT recheck PASS at `45f0500`, R1 and R2 closed**; D2 row tidy applied (rev 2.1) | `reviews/2026-12-04-signals-section8-assessment-rev2-recheck-gpt.md` (`272a2678…c63c`); zip (`f901f878…320e`) |
| R5 | Chad's decisions D1–D9 and branch-preview go | done (4 Dec: "I accept D1–D9 as recommended in section 8 assessment rev 2.1. Go: build the bounded section 8 branch preview …") | assessment rev 2.1 §10 |
| R6 | Branch preview `signals-schumann-ui`: data 9,655 B, module 13,195 B, first open 22,850 B (caps 11,000 / 16,000 est. / 27,000); suite 98/98, 25/25 breaks; builder 32/32; shared Signals suites pass (two catalogue pins extended); `signals-animals-ui` 19b disclosed (+8,580 B); static `signals.html` +8,580 B over its ≤ 7,000 B estimate | done: **GPT PASS for RC preparation** (`reviews/2026-12-04-signals-schumann-ui-preview-review-gpt.md`, `961bf4c7…d62d`; zip `ca981094…1fc8`); 390 px x-axis caption clipping carried (nonblocking) | `reviews/2026-12-04-signals-schumann-ui-preview.md` |
| R7 | Chad accepted the disclosed static growth (+8,580 B) and gave the RC go | done (4 Dec: "I accept the disclosed static-page growth. Go: prepare the bounded section 8 RC …") | RC packet §0 |
| R8 | RC `signals-schumann-rc`: payload = preview `8898ac5` (served files unchanged); REGISTER entry; Zenodo metadata recheck 08:30:20 UTC equal; manifest 139 paths extending the 136-path base (`e94e0791…70b3`); pinned verifier (`f52d15db…8929`), local 139/139, negative control 138 | done: **GPT RC PASS for `ea09be3`** (`reviews/2026-12-04-signals-schumann-release-rc-review-gpt.md`, `d6888be1…28e5`; zip `bb8cc78a…d8b1`) | `reviews/2026-12-04-signals-schumann-release-rc.md` |
| R9 | Release: Chad's Approve line naming the final records-only head; merge, deploy, pinned verifier (manifest_ok and 139/139), live inspection | **done, live**: Approve line on `74efdd7`; merge `20cefc9` pushed 08:47:17 UTC; Pages #1299 success 08:48:38; verifier manifest_ok and 139/139 (08:49:13–08:50:05 UTC); live inspection | `reviews/2026-12-04-signals-schumann-release-record.md`; `reviews/evidence/2026-12-04-signals-schumann-live-verify-report.json` |
| R10 | Close-out: identity recorded (payload `8898ac5` = RC `ea09be3` = approved `74efdd7` = merge `20cefc9` tree = records `3717194`, 139/139); hub 0.6.25 untouched (read 08:53:01 UTC); branches deleted; Mac/Project cleanup and sync; handover | done (rev 41) | release record §8; `reviews/2026-12-04-signals-handover-after-section8.md` |
| R11 | Independent GPT live functional smoke | done: PASS, no rollback, 08:56:05–08:56:34 UTC (bounded desktop smoke; not a served-integrity sweep) | `reviews/2026-12-04-signals-schumann-live-smoke-gpt.md` (`cb397231…a788`); zip (`66e86d3a…a1a7`) |
| R12 | Real phones, Safari/second engine, screen readers, real bfcache, slow networks, hardware; 390 px caption clipping | **deferred / carried** | release record §7 |

## Section 7 — Infrasound (BGR maw product, IS26, 14–16 Feb 2013)

| # | Item | Status | Evidence |
|---|---|---|---|
| I0 | Chad's go (4 Dec): bounded docs-only assessment of one BGR derived detection product, one station, a small interval; download go for the ZIP index (A, ≤ 1 MB) and three named members (B, ≤ 5 MB) | done | assessment header |
| I1 | Sample by byte range from `BGR_infrasound_maw_product.zip` (135,729,707 B): index 185,212 B + 3 members 120,463 B = 305,675 B; CRC-32 and sizes equal to the provider's index; Mac `_source-data/signals-infrasound/` with `SHA256SUMS` | done | assessment §2; `reviews/evidence/2026-12-04-signals-infrasound-assessment/acquisition-and-retrieval.json` |
| I2 | Assessment rev 1 (`937ca38`) for GPT's independent review (D1–D11): published Chelyabinsk entry reproduced; `num` column order settled from the data; peak-to-peak amplitude anomaly (157/1,029 rows) recorded and amplitude excluded | done: **GPT feasibility PASS, proposal REVISE** R1 (chart meaning: dominant direction, aggregation spans, dispersion not uncertainty, spread by `n_all`), R2 (round once from source); record corrections (24.8 s discrepancy, zlib vs gzip, maw NUMIS record, direction wording). Filed unchanged: `reviews/2026-12-04-signals-section7-assessment-review-gpt.md` (`eb7d967f…75f9`); zip (`123a656d…ba87`), 6/6 members equal to its MANIFEST | `docs/concepts/SIGNALS-SECTION7-ASSESSMENT-AND-PROPOSAL.md` rev 1; `…/analyse_infrasound.py`; `…/infrasound-assessment-results.json` |
| I2a | Rev 2 answering R1, R2 and the record corrections (no new source bytes): script rev 2 rounds once from source, premature-rounding control (4 cases incl. 16 Feb 20:30 speed 491 not 492), gzip measured (700 B); every source-derived result section identical to rev 1 | done: **GPT recheck PASS at `1b0451e`, R1 and R2 closed** (269 assertions); filed unchanged `reviews/2026-12-04-signals-section7-assessment-rev2-recheck-gpt.md` (`e30130f0…bb0d`); no evidence zip (GPT: workspace disconnected before it was finalised); nonblocking table tidy applied (rev 2.1) | assessment rev 2.1; `…/infrasound-assessment-results-rev2.json` |
| I3 | Chad's decisions D1–D11 and branch-preview go | done (4 Dec: "I accept D1–D11 as recommended in assessment rev 2.1. Go: build the bounded section 7 branch preview") | assessment rev 2.1 §10 |
| I4 | Branch preview `signals-infrasound-ui`: data 1,742 B; module 17,224 B and first open 18,966 B (**over D9's 14,000 B estimate and 17,000 B cap: P1 for Chad**); static `signals.html` +10,607 B (over the ≤ 7,000 B estimate, disclosed); suite 101/101, 32/32 breaks caught (one after an added test); builder 126/126; shared Signals suites pass (two catalogue pins extended); `signals-animals-ui` 19b disclosed (+10,607 B) | superseded by I4a (GPT REVISE R1: malformed required fields reached ready or failed as draw; data rows, packet 20/20 and the repaired controls accepted; `reviews/2026-12-04-signals-infrasound-ui-preview-review-gpt.md`, `0df89180…b2e1`; zip `8f428d70…49e6`) | `reviews/2026-12-04-signals-infrasound-ui-preview.md` |
| I4a | Preview r1: schema requires finite fields in physical ranges, nonnegative spreads (null only at one detection), sensors 3..5 of IS26's 5; builder rules match; data unchanged; UI 122/122 (18 new schema cases, 2 positive controls, 3 isolated breaks); affected breaks 10/10; builder 145/145 (16 new cases fail on the preview builder); module 17,652 B, first open 19,394 B (P1 remeasured: proposed 18,000 / 20,000 B, Chad's decision) | done: **GPT recheck PASS at `88b368b`, R1 closed** (18 malformed fixtures terminal schema; positive controls incl. a 5,000 s duration; isolated breaks bite; P1 figures confirmed); filed unchanged `reviews/2026-12-04-signals-infrasound-ui-preview-r1-recheck-gpt.md` (`4a6612c7…dcd7`), zip (`f56495f9…e326`, 24/24 members) | preview record §9 |
| I5 | Chad's P1 acceptance (module ≤ 18,000 B, first open ≤ 20,000 B; static growth +10,607 B disclosed) and RC-preparation go | **awaiting Chad** | preview record §9 |

## Section 10 — Solar frequencies (GOES-18 X-rays, 11 Nov 2025 X5.1)

| # | Item | Status | Record |
|---|---|---|---|
| X0 | Chad's go: docs-only assessment; download approved at the Mac ("yes download"); 4 files retained in Mac `_source-data/signals-goes/` (`SHA256SUMS`, `fetch-log.json`, `CHECKPOINTS.md`); the flare-report CSV not retained (saved as .xlsx) | done | assessment §2 |
| X1 | Assessment rev 1 (`dcd2df8`) → GPT feasibility PASS, proposal REVISE R1 (encoding/classification), R2 (quality, markers, lifecycle) → rev 2 (`3a1f4e9`; check script, results and trial derivative in `_source-data/signals-goes/check-rev2/`) → GPT PASS | done | `docs/concepts/SIGNALS-SECTION10-ASSESSMENT-AND-PROPOSAL.md` rev 2; `reviews/2026-12-03-signals-section10-assessment-review-gpt.md` (`9999cb79…86cd`), `…-assessment-rev2-recheck-gpt.md` (`2c1f46a2…0ec6`) |
| X2 | Decisions D1–D5 (Chad's build go, GPT's recommendations): GOES-18 science-quality v2-2-2; 11 Nov 2025 08:00–12:00 UTC; both bands, B-only ladder; five markers; GOES-19 in Sources only; imagery later | done | STATUS 3 Dec |
| X3 | Branch preview `f2dacab` → GPT REVISE R1 (loader did not own the pending module after leave), C1 wording, P1 (no Animals RC pin step), E1 (21 page + 2 builder mutations), E2 | done | `reviews/2026-12-03-signals-solar-ui-preview.md`; `…-ui-preview-review-gpt.md` (`3c29f568…f3a`) |
| X4 | Preview r1 `048040c` (loader owns its generation; test 16; 23 page + 2 builder mutations) → GPT PASS | done | `reviews/2026-12-03-signals-solar-ui-preview-r1.md`; `…-ui-preview-r1-recheck-gpt.md` (`1199df05…25c2bd`) |
| X5 | Pre-freeze NOAA recheck (10:18:53 UTC): three files byte-identical, v2-2-2 only, ReadMe unchanged | done | `reviews/evidence/2026-12-03-signals-solar-rc/noaa-recheck-2026-12-03.json` |
| X6 | Release candidate `ece7f0f` (payload `2148dcd`): 106-path manifest, pinned verifier, focused frozen-tree checks → GPT final RC **PASS, completed before release; filed unchanged afterwards at close-out** | done | `reviews/2026-12-03-signals-solar-release-rc.md`; `…-release-rc-review-gpt.md` (`cdf136c1…e935`) |
| X7 | Caps: module 30,000 B (released 24,991), first open 50,000 B (released 41,246, 2 requests) | done: accepted by Chad | REGISTER; suite budget comment |
| X8 | Chad's Approve line on `ece7f0f`; merge `112731a` (tree equal, checked before push); pushed 10:33:43 UTC; pinned verifier 106/106 twice (both full reports filed); live functional check | **done, live** | `reviews/2026-12-03-signals-solar-release-record.md`; `…-live-verify-report-run1.json`, `…-run2.json` |
| X9 | GPT's review of both saved live reports against the frozen manifest: consistent 106/106 (relayed by Chad; no file). A review of Claude's evidence, not an independent live check | done | release record §5 |
| X10 | Close-out: re-verified 106/106 (10:52:41–10:53:28 UTC, report filed); hub 0.6.25; records, Mac mirror, cleanup, handover | done (rev 11) | `reviews/2026-12-03-signals-handover-after-section10.md` |
| X11 | Independent GPT live check | **not done** (optional) | — |
| X12 | Real bfcache (R1 tested with synthetic events only), Safari/iOS, phones, screen readers, second engine | **deferred** | release record §5 |
| X13 | `animals-tab-ui` not run (`globe.gl` missing in that workspace); its historical Signals preservation pins are expected to mismatch; no pin step (standing rule) | **carried** | preview record §6 |
| X14 | `nine-markers` mutation: detected (20 assertions), then a harness error; not a clean completed run | **carried** (test debt) | r1 record §5 |
| X15 | NOAA lists a same-version v2-2-2 re-release on 18 Dec 2026; recheck the server's bytes before any rebuild, then yearly | **carried** | REGISTER |
| X16 | Science limits shown on the page and in Sources: a good flag is processing status, not accuracy; electron estimate removed, no dark-radiation correction for proton contamination; XRS-A not comparable to pre-2017 GOES; flare end is NOAA's threshold; GOES-19 agreement is consistency, not accuracy | **carried** | Sources `#signals-solar` |
| X17 | Solar imagery pairing (D5, e.g. GOES-18 SUVI, verified time overlap) | **deferred** (a separate later step, on Chad's go) | assessment §10 |

## Programme sections (each chunk: assess → proposal → GPT → Chad's go → preview → GPT → RC → Chad's Approve line → release → records)

| § | Section | Status |
|---|---|---|
| 3 | Ocean swell | **done, live** (G0–G8) |
| 4 | Underwater sound | **done, live** (S0–S9): merge `7e2cc53` of `437a362` |
| 5 | Animal calls | **done, live** (A0–A9): merge `42fe011` of `302a370` |
| 6 | Seismic frequencies | **done, live, closed out** (E0–E16): merge `6b6ec58` of `6aa7ce4`; E13–E14 carried; E17 optional; E18 deferred |
| 1 | Electromagnetic bands | **done, live, closed out** (L0–L8): merge `049d1a3` of `272413f`; L9 optional; L10 deferred; L4 deferred; L11–L13 carried |
| 10 | Solar frequencies | **done, live, closed out** (X0–X10): merge `112731a` of `ece7f0f`; X11 optional; X12 deferred; X13–X16 carried; X17 imagery deferred |
| 2 | Spectral fingerprints | **done, live, closed out** (F0–F8, 4 Dec): merge `7886f89` of `ab5bb21` (payload `2f2bb09`); 136/136; F9 optional; F10 deferred; F11–F14 carried. *(Corrected: the tail "recommended, not chosen; no build" was stale from rev 25.)* |
| 8 | Schumann resonances | **done, live, closed out** (R0–R11, 4 Dec): merge `20cefc9` of `74efdd7` (payload `8898ac5`); 139/139; GPT live smoke PASS; R12 deferred/carried; Zenodo 13220677 v2.0, CC BY 4.0; Chad's selected example (D1) 10–20 Feb 2023 f1–f3 30-min UT peak frequencies; amplitude left out (D2); preview `8898ac5` built and passed; RC `ea09be3` passed. *(Corrected at RC filing, per GPT: the tail "recommended example … no build" was stale.)* |
| 7 | Infrasound | **preview r1 passed by GPT** (I0–I4a, 4 Dec): `signals-infrasound-ui` served files at `88b368b`; I5 (P1 acceptance and RC go) awaits Chad; not merged or deployed |
| 9, 11, 12A, 12B | Magnetic field/ionosphere; human-made radio; radio astronomy; gravitational waves | remaining (independent proposals) |

GPT's recommended sequence after section 4 (1 Dec; each only on Chad's go, each a separate proposal): §5 animal calls; §6 earthquake replay; §§1/10 imagery bands or GOES; §§2/8 reference spectra and Schumann resonances; the rest stay independent proposals. Preserve all twelve catalogue names and keep 12A/12B separate.

Animals stays parked pending the IUCN Red List 2026-2 update (3 Dec). Sun B (IS☉IS) stays private. Neither was touched in sections 1–6 or 10. Watkins (section 5 cuts): Chad's application sent 3 Dec 05:42 SAST; reply pending; no permission assumed.
