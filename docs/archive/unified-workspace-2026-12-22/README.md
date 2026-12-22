# Unified Workspace & Usability — retired programme (archive)

**Retired 22 Dec 2026 on Chad's instruction.** Superseded for current needs by the released page-by-page viewer work. **The original specification was not delivered in full**, and nothing here should be read as saying so. Nothing in this folder is a queue; the only queue is `docs/BACKLOG.md`.

> **Chad (22 Dec, verbatim):** "retire the paused Unified Workspace programme as superseded for our current needs by the released page-by-page viewer work. Do not describe the full original specification as delivered."

## What superseded it, and what did not happen
- **Released separately, each on its own approval:** viewer layouts for SIGNALS (17 Dec), Moon and Sun (18 Dec), Timeline (19 Dec), Tides and Animals (20 Dec), and the bounded ME-013 UX tidy (22 Dec). They were built from their own assessments, not merged from these branches.
- **Not delivered:** the coordinated eight-page programme and its single integrated preview and release; the shared visual and control system; the Earth now reorganisation; the Sources & Details evidence centre; the informal observation of real users. The Stage 2 proofs (Signals host, Moon, Animals, Earth draft) were internal and never released.

## Files here (byte-identical to their originals)
| File | What it is |
|---|---|
| `MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md` | the governing specification |
| `MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV2-DRAFT-2026-12-11.md`, `…-REV1-ORIGINAL-2026-12-09.txt` | earlier revisions |
| `UW-PAUSE-CHECKPOINT-2026-12-15.md` | the pause checkpoint (from `uw-stage2d-earth`) |
| `2026-12-15-handover-paused.md` | the paused-thread handover (from `uw-stage2d-earth`) |
| `STAGE-2D-EARTH-READINESS.md` | read-only Earth check of 15 Dec: imagery, NSIDC credit, suite inventory |
| `ANIMALS-OPEN-WORK.md` | the unfinished Animals items as recorded then |
| `REGISTER-CORRECTIONS-NOT-ON-MAIN-2026-12-15.diff` | two REGISTER corrections that never reached main; **not applied** |

These documents say "paused" because they were written then. This README is the later state.

## Recovering the rest
The proof code, tests, contracts, mock-ups, GPT reviews and evidence are in a full-history bundle on the Mac:
`~/Documents/Mother Earth/_preserved/2026-12-22-unified-workspace-branches/uw-branches-2026-12-22.bundle` (173,563,211 B, sha256 `636293e38dfd41ee2fc69288e90275f9c0e30081d1040e61585fbb29395d289e`).

```
git init --bare restore && cd restore
git bundle verify <path>/uw-branches-2026-12-22.bundle
git fetch <path>/uw-branches-2026-12-22.bundle 'refs/heads/*:refs/heads/*'
```

Restoring is for reading. Restarting any of it is a new decision for Chad. Record, findings and recovery tests: `reviews/2026-12-22-unified-workspace-retirement.md`.
