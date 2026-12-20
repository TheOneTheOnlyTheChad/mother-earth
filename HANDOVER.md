# Mother Earth: HANDOVER (pointer and current summary)

Rev 2 (compact), 10 Dec 2026 · Claude. This file no longer accumulates thread blocks. The previous HANDOVER.md (12 Nov header, with every "NEXT THREAD STARTS HERE" block and live-state row up to 10 Dec) is preserved byte-for-byte in **`docs/archive/boot/HANDOVER-FULL-2026-12-10.md`** (sha256 `70f443a6…0a69`) and in Git history. Older records that cite "HANDOVER §0", "§0a" or "§1" point into that full copy.

## Current handover
**`reviews/2026-12-20-handover-timeline-closeout.md`** (Project copy `claude/HANDOVER-CURRENT.md`, replaced in place at each close-out). It supersedes `reviews/2026-12-19-handover-sun-programme-closeout.md`, which stays the Sun reference, and through it the Sun viewer and Moon viewer handovers and the earlier ones listed there.

## Summary at hand-over (20 Dec 2026, after the Timeline thread close-out)
- **Live:** the Timeline tiles and one central viewer, since 19 Dec. Merge `e18856ac`, RC `e486786b`, served candidate `b2ed7442`, Pages run `50504514605`. GPT's RC and post-release reviews passed, and ME-045 is closed.
- **Pins in force:** the **210-path** manifest `670a11ea…9c11` with verifier `9239ce6b…f711`. Live 210/210.
- **Device smoke:** Chad deferred the Timeline checks into ME-014 (Safari, real-phone touch and rotation, VoiceOver, physical wheel, true browser zoom), so they are **untested**.
- **Single backlog:** `docs/BACKLOG.md`, GPT's master, adopted unchanged at 61,015 B (`d56b918a…1e40`) on 20 Dec after GPT's Tides close-out sync.
- **Also live and unchanged:** Sun globe pausing, the Sun, Moon and SIGNALS viewers, GloTEC and **hub 0.6.26**. Sun is closed with B / IS☉IS blocked (ME-003). SIGNALS is closed with C1 public carried as blocked. Unified Workspace is paused.
- **Next (Chad, 20 Dec):** a Tides layout assessment, docs only, in the new thread; implementation is a later decision.
- **Raise only, don't act:**
  - the XRS recheck is due now (a C1 gate; needs a separate instruction);
  - the organic-soil check is due around 25 Dec;
  - ATAP only after 15 Jan 2027, drafted to Chad first.

## Rule for future handovers
Write each thread's handover as its own file under `reviews/` (or `docs/` when it is a programme document), update the pointer above and `START-HERE.md` §2, §5 and §6, and replace `claude/HANDOVER-CURRENT.md` in the Project. Do not append thread blocks here.
