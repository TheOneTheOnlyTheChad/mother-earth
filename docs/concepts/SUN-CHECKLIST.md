# Sun programme checklist

**Rev 5, 19 Dec 2026** (completion assessment rev 2, GPT PASS, Chad's E1–E8: `docs/concepts/SUN-COMPLETION-ASSESSMENT.md` §8; WP1 records; rev 4, 18 Dec: S16 done: the Sun viewer released and its release closed out; rev 3, 18 Dec, added S16, the layout assessment; rev 2, 1 Dec, after the Sun additions A + C release; rev 1, 30 Nov, after the first Sun release). Statuses: done, closed, deferred, remaining.
Live main and release identities: `reviews/2026-12-01-sun-additions-ac-release-record.md` (additions A + C, merge `c9c565a`) and `reviews/2026-11-30-sun-release-record.md` (first release, merge `6e2e41a`).

| # | Item | Status | Record |
|---|---|---|---|
| S0 | GPT's spec filed unchanged; scope recorded (assess sun.html, Sky, Tides; build sun.html + Parker only) | done | `docs/concepts/SUN-REFERENCE-GLOBE-AND-PARKER-DATA-SPEC-REV1-2026-11-25.md`, `docs/concepts/SUN-SCOPE-AND-SEQUENCE.md` |
| S1 | Step 1: imagery assessment (A) and Parker data assessment (B) | done (GPT PASS) | `docs/concepts/SUN-REFERENCE-IMAGERY-ASSESSMENT.md` rev 2, `docs/concepts/SUN-PARKER-DATA-ASSESSMENT.md` rev 2.1 |
| S2 | Step 2: validation of the release inputs and the bounded proposal | done (GPT PASS, two build qualifications) | `docs/concepts/SUN-STEP2-VALIDATION-AND-PROPOSAL.md` rev 2 |
| S3 | Decisions: D3a ex2, D3b which-spacecraft toggle, D7 Reference default, D8 arc; R5 halo + label inside | done | STATUS 30 Nov |
| S4 | D9: SDO Rule 9 notice | done (sent 12:37:11 UTC; no reply required) | `docs/concepts/SUN-D9-SDO-RULE9-NOTIFICATION.md` |
| S5 | Branch preview, rev 2, RC (`sun-ref-ui`) | done | `reviews/2026-11-30-sun-ref-ui-preview*.md`, `reviews/2026-11-30-sun-ref-ui-release-rc.md` |
| S6 | Release: reference globe + Recent + Parker field, speed and density | **done, live** (merge `6e2e41a` of `9dac16c`; 68/68) | `reviews/2026-11-30-sun-release-record.md` |
| S7 | Sky and Tides Sun appearances | closed: unchanged by Chad's scope (Tides texture rebuild byte-identical) | `docs/concepts/SUN-SCOPE-AND-SEQUENCE.md` |
| S8 | Addition A: radial proton temperature (COHO `protonTemp`), plus the selected-hour highlight fix (A1) | **done, live** (A `752eb0c`, released inside C; 71/71) | `docs/concepts/SUN-ADDITIONS-ASSESSMENT.md` rev 2 §2, `docs/concepts/SUN-ADDITIONS-AC-IMPLEMENTATION-BRIEF.md` rev 1, `reviews/2026-12-01-sun-additions-ac-release-record.md` |
| S9 | Addition B: one IS☉IS energetic-particle series (EPI-Hi HET hourly, 11.3–13.5 MeV) | **blocked backlog outside the Sun programme** (E1, 19 Dec): private prototype `sun-isois-proto` `95115389` and private assets kept unchanged; all use/publication gates kept; no reply found in Claude's 18 Dec search; a reply prompts Chad's decision, no automatic restart or follow-up. No public numbers. | completion assessment §2.1, §8; `docs/concepts/SUN-ADDITIONS-B-PRIVATE-BUILD-PROPOSAL.md` |
| S10 | Addition C: one dated WISPR inner-camera still (24 Dec 2024 11:50:47 UTC; pinned NASA SDAC copy, NRL equivalence unverified) | **done, live** (`bd81e54`, merge `c9c565a`; 71/71 ×3 incl. GPT). Clip not pursued. | release record |
| S11 | Build or release of any addition | A and C **done**; B: **blocked backlog** with S9 (release preparation listed in completion assessment §2.1) | completion assessment §2.1 |
| S12 | Idle render pausing | **Sun: in progress as WP3** (hidden/offscreen pausing only; E2, E8 caps); Moon a separate decision | completion assessment §2.2, §8 |
| S13 | Real-phone, Safari, screen-reader and hardware-GPU checks | **WP4**: bounded device smoke after the final candidate, when Chad chooses (E6) | completion assessment §2.6 |
| S14 | Two stale Animals tamper definitions | **closed: resolved on main** by the 9 Dec Animals test separation (`RETIRED_13`, `0c5b3b25`, `89815892`) | completion assessment K5 |
| S14a | Clean-tree guard in the outer runners, not the suites; not independently tested by GPT | **accepted limitation** | completion assessment §2.5 |
| S14b | Spacecraft-drawing suite (`skycraft-ui`) coverage | **open (WP2)**. History kept: not rerun on C's tree (1 Dec); Sun blocks not run on any tree since the Moon viewer release (17–18 Dec), because the suite stopped in Moon. A later pass adds a dated result, not continuous coverage. | completion assessment §2.5 |
| S15 | Overall Sun close-out | **remaining**: after WP2–WP4 or their recorded dispositions and Chad's acceptance (E7); B no longer holds it (E1) | completion assessment §4 |
| S16 | Layout: tiles and one central viewer (assessment, preview, RC, release) | **done, live, release closed out** (merge `c92b39db` of served candidate `31b87843`, 18 Dec; live 208/208; GPT post-release PASS; branches retired after custody) | `docs/concepts/SUN-LAYOUT-ASSESSMENT.md` rev 2.1, `docs/concepts/SUN-TILES-PREVIEW.md` rev 2, `reviews/2026-12-18-sun-tiles-rc.md`, `reviews/2026-12-18-sun-tiles-closeout.md` |
| S17 | Carried findings dispositions | F1 recent prefetch **kept** (E3); ~0.85° SPDF difference **accepted limitation**, fit and HelioWeb light-travel documentation recorded, reconciliation unverified, page and catalogue unchanged (E4); `SunGlobe._probe()` **kept**, live references (E5); A/C qualifications and first-release picture limits **accepted, carried** | completion assessment §2.3–§2.6, §8 |

Current (19 Dec): WP1 records done; WP2 harness repair, then WP3 Sun pause preview on `sun-pause-preview`; WP4 after the final candidate; S15 per E7. Earlier current-state notes are in rev 4 (Git history).