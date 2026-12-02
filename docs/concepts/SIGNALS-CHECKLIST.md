# SIGNALS programme checklist

**Rev 2, 1 Dec 2026** (section 4 close-out; rev 1 was the section 3 close-out). Statuses: done, closed, deferred, remaining, carried.

- Spec: `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (GPT, rev 1, filed unchanged).
- Scope and order: `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`.
- Live releases: section 3 `reviews/2026-12-01-signals-release-record.md` (merge `2dc0942` of `c7a4016`); **section 4 `reviews/2026-12-01-signals-sound-release-record.md` (merge `7e2cc53` of `437a362`)**.
- Current handover: `reviews/2026-12-01-signals-handover-after-section4.md` (Project `claude/HANDOVER-SIGNALS.md`).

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
| G8 | Close-out: records, Mac mirror, cleanup, handover | done (this revision) | `reviews/2026-12-01-signals-handover-after-section3.md` |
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
| S9 | Close-out: re-verify 80/80 (16:31:30–16:33:10 UTC), records, Mac mirror, cleanup, handover | done (this revision) | `reviews/2026-12-01-signals-handover-after-section4.md` |
| S10 | Second browser engine, real phone, Safari, screen reader | deferred, carried | release record §4 |
| S11 | Science limits: nominal UTC (absolute accuracy not established); HMD agreement 10–435 Hz only; recorder/mooring self-noise; Navy redactions' appearance undocumented; tone sources unidentified | carried (shown on the page and in Sources) | Sources `#signals-sound`; REGISTER |
| S12 | `smoke-fixes`: ten failed assertions before its harness timeout, identically on main | carried (baseline exception) | RC record appendix |

## Programme sections (each chunk: assess → proposal → GPT → Chad's go → preview → GPT → RC → Chad's Approve line → release → records)

| § | Section | Status |
|---|---|---|
| 3 | Ocean swell | **done, live** (G0–G8) |
| 4 | Underwater sound | **done, live** (S0–S9): merge `7e2cc53` of `437a362` |
| 5 | Animal calls | **branch preview for GPT review** (`signals-animals-ui`, record `reviews/2026-12-02-signals-animals-ui-preview.md`): assessment rev 2 PASS (GPT recheck filed); four NOAA SanctSound recordings, relative levels, NOAA 6×, 8 kHz humpback, separate lazy module, one player across §4/§5; suite 98/0, 18/18 breaks, builder 17/0; regressions 86/66/3,886 all 0 failed. **P1 (4 kHz blue-whale playback) and P2 (module 52,533 B) await Chad.** Not merged. |
| 6 | Seismic | remaining; GPT's suggested order after §5: earthquake replay (EarthScope login required from 15 Dec 2026) |
| 1 | Electromagnetic bands | remaining |
| 10 | Solar frequencies | remaining |
| 2 | Spectral fingerprints | remaining |
| 8 | Schumann resonances | remaining |
| 7, 9, 11, 12A, 12B | Infrasound; magnetic field/ionosphere; human-made radio; radio astronomy; gravitational waves | remaining (independent proposals) |

GPT's recommended sequence after section 4 (1 Dec; each only on Chad's go, each a separate proposal): §5 animal calls; §6 earthquake replay; §§1/10 imagery bands or GOES; §§2/8 reference spectra and Schumann resonances; the rest stay independent proposals. Preserve all twelve catalogue names and keep 12A/12B separate.

Animals stays parked pending the IUCN Red List 2026-2 update (3 Dec). Sun B (IS☉IS) stays private. Neither was touched.
