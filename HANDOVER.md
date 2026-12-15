# Mother Earth: HANDOVER (pointer and current summary)

Rev 2 (compact), 10 Dec 2026 · Claude. This file no longer accumulates thread blocks. The previous HANDOVER.md (12 Nov header, with every "NEXT THREAD STARTS HERE" block and live-state row up to 10 Dec) is preserved byte-for-byte in **`docs/archive/boot/HANDOVER-FULL-2026-12-10.md`** (sha256 `70f443a6…0a69`) and in Git history. Older records that cite "HANDOVER §0", "§0a" or "§1" point into that full copy.

## Current handover
**`reviews/2026-12-15-signals-handover-c7r-to-next.md`** (Project copy `claude/HANDOVER-CURRENT.md`, replaced in place at each close-out). It supersedes `reviews/2026-12-14-signals-handover-c6-to-next.md`, which superseded `reviews/2026-12-13-signals-handover-c7-to-next.md` and the earlier chain (all stay in Git).

## Summary at hand-over (15 Dec 2026, after the C7 radar release, verification and close-out)
- **Live:** SIGNALS C7 radar (§1 Sentinel-1A VV/VH beside the Landsat views) since 15 Dec: merge `99db054c` of RC head `b786c8db`, served candidate `b6835f35`, Pages #1440. The served comparison in force is the C7 radar 199-path manifest and pinned verifier (START-HERE §2): live 199/199 in foreground Chrome; GPT post-merge review PASS. Hub 0.6.25 untouched.
- **Direction (Chad, 15 Dec):** control-centre first; **Unified Workspace paused and preserved** (six branches; pause checkpoint on `uw-stage2d-earth`). SIGNALS runs to Chad's bounded finish (`reviews/2026-12-15-signals-bounded-finish-scope-decision.md`): C7 radar delivered; **C1 public gated** (protected private preview `504a4ded`, unchanged), carried as blocked while unresolved.
- **Next:** none started. The next thread reads in, checks access, reports and **HOLDS**. Raise only: XRS on or after 18 Dec; ATAP after 15 Jan 2027 (drafted to Chad first).
- **Open:** O1–O3, O5–O9, O13 (small remainder), O14 and the rest of START-HERE §6.

## Rule for future handovers
Write each thread's handover as its own file under `reviews/` (or `docs/` when it is a programme document), update the pointer above and `START-HERE.md` §2, §5 and §6, and replace `claude/HANDOVER-CURRENT.md` in the Project. Do not append thread blocks here.
