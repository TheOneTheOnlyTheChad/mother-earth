# Sun programme checklist

**Rev 1, 30 Nov 2026** (first revision; written at the hand-over after the first Sun release). Statuses: done, closed, deferred, remaining.
Live main and release identities: `reviews/2026-11-30-sun-release-record.md`.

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
| S8 | Addition A: radial proton temperature (COHO `protonTemp`) | **remaining: assessment authorised** (docs and small samples only) | `docs/concepts/SUN-OPTIONAL-ADDITIONS-ASSESSMENT-BRIEF-2026-11-30.md` §1 |
| S9 | Addition B: one IS☉IS energetic-particle series | **remaining: assessment authorised** | brief §2 |
| S10 | Addition C: WISPR encounter stills or clip | **remaining: assessment authorised** | brief §3 |
| S11 | Build or release of any addition | remaining: needs Chad's choice, a build go, review and his own Approve line | — |
| S12 | Idle render pausing (shared with Moon) | deferred (Chad) | release record §4 |
| S13 | Real-phone, Safari, screen-reader and hardware-GPU checks | deferred, carried | release record §4 |
| S14 | Two stale Animals tamper definitions | deferred (test debt, pre-existing) | release record §4 |
| S15 | Overall Sun close-out | **remaining: held until the additions are decided** (Chad, 30 Nov) | — |

Next after Sun: Animals (assessment card first, then the IWC-only whale summary); then the control-centre tidy.
