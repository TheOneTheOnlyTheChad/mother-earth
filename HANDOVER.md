# Mother Earth: HANDOVER (pointer and current summary)

Rev 2 (compact), 10 Dec 2026 · Claude. This file no longer accumulates thread blocks. The previous HANDOVER.md (12 Nov header, with every "NEXT THREAD STARTS HERE" block and live-state row up to 10 Dec) is preserved byte-for-byte in **`docs/archive/boot/HANDOVER-FULL-2026-12-10.md`** (sha256 `70f443a6…0a69`) and in Git history. Older records that cite "HANDOVER §0", "§0a" or "§1" point into that full copy.

## Current handover
**`reviews/2026-12-22-handover-ux-tidy-closed-xrs-next.md`** (Project copy `claude/HANDOVER-CURRENT.md`, replaced in place at each close-out). It supersedes `reviews/2026-12-20-handover-animals-closeout.md`, which stays the Animals reference, and through it the Tides, Timeline, Sun programme, Sun viewer, Moon viewer, SIGNALS tiles, GloTEC, hub 0.6.26 and SIGNALS programme handovers, each kept as its feature's reference.

## Summary at hand-over (22 Dec 2026, after the ME-013 UX tidy close-out)
- **Live:** the bounded ME-013 UX tidy, since 22 Dec. Five files: the Animals archive paragraph, the Moon phone reading order, the SIGNALS GW summary closed by default, and "Back to Earth now" on Moon, Sun and Animals. Merge `5f84b953`, RC `36a92e72`, served candidate `afe837bc`, Pages run `50979332629`. GPT's assessment, preview, RC, post-release and close-out-sync reviews all passed.
- **Pins in force:** the **214-path** manifest `reviews/evidence/2026-12-21-ux-tidy-rc-manifest.json` (`f2ab5275…6cc5`) with verifier `reviews/evidence/2026-12-21-ux-tidy-rc-live-verify.js` (`72865535…eba7`).
  - Live 214/214. The retained 07:18 report is reconstructed with an equal hash, not a direct export; the 07:23 run is summary only; GPT's native-Chrome check was bounded.
  - Rollback baseline: the Animals pins `3b851644…4c68` / `5da628ca…7f2d`.
- **Carried:** the Animals suite stays at 133/1 (historical A22 scope gate; not green).
- **Device smoke:** Chad deferred the ME-013 device/browser checks into ME-014 (real-phone touch and rotation, Safari, Firefox, screen readers, physical wheel/trackpad, true browser zoom). They are **untested, not passed**.
- **Single backlog:** `docs/BACKLOG.md`, GPT's master, adopted unchanged at 64,425 B (`b08b0023…c0a`). The bounded UX release is closed; other ME-013 ideas stay unselected.
- **Also live and unchanged:** the Animals, Tides, Timeline, Sun, Moon and SIGNALS viewers, Sun globe pausing, GloTEC and **hub 0.6.26**. Sun is closed with B / IS☉IS blocked (ME-003). SIGNALS is closed with C1 public carried as blocked. Unified Workspace is paused.
- **Branches:** 13 remote heads including main.
- **After the handover (22 Dec):** the bounded NOAA XRS recheck (ME-004, R6/C28) passed for two GOES-18 files at retrieval (`reviews/2026-12-22-xrs-r6-recheck.md`; GPT PASS), was merged as `0aeadbfb` (records only) and closed out (`reviews/2026-12-22-xrs-r6-closeout.md`). It is not C1 public clearance, and the source check before any C1 RC freeze stays required. **HOLD:** no next task is selected.
- **Raise only, don't act:**
  - the organic-soil check is due around 25 Dec;
  - ATAP only after 15 Jan 2027, drafted to Chad first.

## Rule for future handovers
Write each thread's handover as its own file under `reviews/` (or `docs/` when it is a programme document), update the pointer above and `START-HERE.md` §2, §5 and §6, and replace `claude/HANDOVER-CURRENT.md` in the Project. Do not append thread blocks here.
