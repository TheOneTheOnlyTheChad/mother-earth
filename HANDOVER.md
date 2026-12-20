# Mother Earth: HANDOVER (pointer and current summary)

Rev 2 (compact), 10 Dec 2026 · Claude. This file no longer accumulates thread blocks. The previous HANDOVER.md (12 Nov header, with every "NEXT THREAD STARTS HERE" block and live-state row up to 10 Dec) is preserved byte-for-byte in **`docs/archive/boot/HANDOVER-FULL-2026-12-10.md`** (sha256 `70f443a6…0a69`) and in Git history. Older records that cite "HANDOVER §0", "§0a" or "§1" point into that full copy.

## Current handover
**`reviews/2026-12-20-handover-animals-closeout.md`** (Project copy `claude/HANDOVER-CURRENT.md`, replaced in place at each close-out). It supersedes `reviews/2026-12-20-handover-tides-closeout.md`, which stays the Tides reference, and through it the Timeline, Sun programme, Sun viewer and Moon viewer handovers and the earlier ones listed there. (This pointer had not been moved at the Tides close-out; corrected here.)

## Summary at hand-over (20 Dec 2026, after the Animals close-out)
- **Live:** the Animals viewer, since 20 Dec. Merge `b31b86b7`, RC `28944962`, served candidate `7290e919`, Pages run `50639362191`. GPT's preview, RC and post-release reviews passed; ME-046 closed.
- **Pins in force:** the **214-path** manifest `3b851644…4c68` with verifier `5da628ca…7f2d`. Live 214/214. Rollback baseline: the Tides **212-path** pins `3be9fa9d…6b1a` / `2538411e…2267`.
- **Device smoke:** Chad deferred the Animals device/browser checks into ME-014 (real-phone touch and rotation, Safari/Firefox, screen reader, physical wheel/trackpad, true browser zoom), so they are **untested**.
- **Single backlog:** `docs/BACKLOG.md`, GPT's master, adopted unchanged at 62,266 B (`a29a0d1a…04fb`) on 20 Dec after GPT's Animals post-release PASS.
- **Also live and unchanged:** the Tides, Timeline, Sun, Moon and SIGNALS viewers, Sun globe pausing, GloTEC and **hub 0.6.26**. Sun is closed with B / IS☉IS blocked (ME-003). SIGNALS is closed with C1 public carried as blocked. Unified Workspace is paused.
- **Branches:** 13 remote heads including main.
- **Next (Chad, 20 Dec):** none selected. The new thread reads in, checks, reports and HOLDS.
- **Raise only, don't act:**
  - the XRS recheck is due now (a C1 gate; needs a separate instruction);
  - the organic-soil check is due around 25 Dec;
  - ATAP only after 15 Jan 2027, drafted to Chad first.

## Rule for future handovers
Write each thread's handover as its own file under `reviews/` (or `docs/` when it is a programme document), update the pointer above and `START-HERE.md` §2, §5 and §6, and replace `claude/HANDOVER-CURRENT.md` in the Project. Do not append thread blocks here.
