# SIGNALS programme checklist

**Rev 1, 1 Dec 2026** (the first revision, written at the section 3 close-out). Statuses: done, closed, deferred, remaining, carried.

- Spec: `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (GPT, rev 1, filed unchanged).
- Scope and order: `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`.
- Live release: `reviews/2026-12-01-signals-release-record.md` (merge `2dc0942` of `c7a4016`).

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
| G9 | CDIP (wave buoys) access | **parked**: 403 from Chad's network; reachable through a Netherlands VPN on 1 Dec (200 on the site and THREDDS catalogue); cause of the refusal unestablished. Not a dependency. | STATUS 1 Dec 12:10 |
| G10 | Real phone, Safari, screen reader, hardware GPU; 10 px tabs at 320–340 px | deferred, carried | release record §7 |
| G11 | Forced mixed-stylesheet case (old cached `style.css`) | carried (disclosed limit) | release record §7 |
| G12 | Unexplained earlier parallel-run failure of `signals-ui` | carried | release record §7 |
| G13 | Two stale Animals tamper definitions (`mh-sources-section-edited`, `tl-script-edited`) | deferred (pre-existing test debt) | release record §7 |
| G14 | Animals assessment refresh must integrate current main (Signals nav + Sources) | carried to Animals | GPT live check |

## Programme sections (each chunk: assess → proposal → GPT → Chad's go → preview → GPT → RC → Chad's Approve line → release → records)

| § | Section | Status |
|---|---|---|
| 3 | Ocean swell | **done, live** (G0–G8) |
| 4 | Underwater sound | **assessment rev 2 for GPT recheck** (`docs/concepts/SIGNALS-SECTION4-ASSESSMENT-AND-PROPOSAL.md`, branch `signals-sound-assess`; rev 1 REVISE R1–R6 answered): NRS11 via NOAA's anonymous bucket, 60 s clip, consistency with NOAA's HMD over 10–435 Hz; NOAA PAD Open Data Policy; decisions D1–D8 open. No build. |
| 5 | Animal calls | remaining (may reuse §4's player) |
| 6 | Seismic | remaining (EarthScope login required from 15 Dec 2026) |
| 1 | Electromagnetic bands | remaining |
| 10 | Solar frequencies | remaining |
| 2 | Spectral fingerprints | remaining |
| 8 | Schumann resonances | remaining |
| 7, 9, 11, 12A, 12B | Infrasound; magnetic field/ionosphere; human-made radio; radio astronomy; gravitational waves | remaining (independent proposals) |

Animals stays parked pending the IUCN Red List 2026-2 update (3 Dec). Sun B (IS☉IS) stays private. Neither was touched.
