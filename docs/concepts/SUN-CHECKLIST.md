# Sun programme checklist

**Rev 4, 18 Dec 2026** (S16 done: the Sun viewer released and its release closed out; rev 3, 18 Dec, added S16, the layout assessment; rev 2, 1 Dec, after the Sun additions A + C release; rev 1, 30 Nov, after the first Sun release). Statuses: done, closed, deferred, remaining.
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
| S9 | Addition B: one IS☉IS energetic-particle series (EPI-Hi HET hourly, 11.3–13.5 MeV) | **remaining: private prototype only** (`sun-isois-proto` `9511538`, code only; 120/120 hours matched by GPT). Hour-level context chosen by Chad. Enquiry: first send to `cjjoyce@princeton.edu` bounced; replacement to `dmccomas@princeton.edu` sent 30 Nov 22:18:21 SAST, no reply recorded. No public numbers. | `docs/concepts/SUN-ADDITIONS-B-PRIVATE-BUILD-PROPOSAL.md`, release record §5 |
| S10 | Addition C: one dated WISPR inner-camera still (24 Dec 2024 11:50:47 UTC; pinned NASA SDAC copy, NRL equivalence unverified) | **done, live** (`bd81e54`, merge `c9c565a`; 71/71 ×3 incl. GPT). Clip not pursued. | release record |
| S11 | Build or release of any addition | A and C **done**; B **remaining**: needs the use question answered, a B release brief (rebase onto main, asset integrity pin, full row validation, synthetic edge-case tests, midpoint display precision), GPT review and Chad's own Approve line | `docs/concepts/SUN-ADDITIONS-B-PRIVATE-BUILD-PROPOSAL.md` |
| S12 | Idle render pausing (shared with Moon) | deferred (Chad) | 30 Nov release record §4 |
| S13 | Real-phone, Safari, screen-reader and hardware-GPU checks | deferred, carried | 30 Nov release record §4 |
| S14 | Two stale Animals tamper definitions | deferred (test debt, pre-existing) | 30 Nov release record §4 |
| S14a | Clean-tree guard: belongs to the outer test runner, not the suite scripts; not independently tested by GPT | carried | 1 Dec release record §6 |
| S14b | Spacecraft-drawing suite not rerun on C's tree | carried (code byte-identical) | 1 Dec release record §4 |
| S15 | Overall Sun close-out | **remaining: held for B's disposition** (Chad, 30 Nov; GPT 1 Dec) | release record |
| S16 | Layout: tiles and one central viewer (assessment, preview, RC, release) | **done, live, release closed out** (merge `c92b39db` of served candidate `31b87843`, 18 Dec; live 208/208; GPT post-release PASS; branches retired after custody) | `docs/concepts/SUN-LAYOUT-ASSESSMENT.md` rev 2.1, `docs/concepts/SUN-TILES-PREVIEW.md` rev 2, `reviews/2026-12-18-sun-tiles-rc.md`, `reviews/2026-12-18-sun-tiles-closeout.md` |

Current (18 Dec, after the Sun viewer close-out): S16 done. Open: **S9/S11 B** (private prototype on `sun-isois-proto`; use question, B release brief, GPT review, Chad's Approve line), **S12**, **S13**, **S14/S14a/S14b**, **S15 held for B**. HOLD for Chad's next instruction; each item only on his go. Earlier note (1 Dec): next programme **Animals** (Chad, 1 Dec close-out). Animals first item per the earlier order: assessment card first, then the IWC-only whale summary; then the control-centre tidy. Each item only on Chad's go.
