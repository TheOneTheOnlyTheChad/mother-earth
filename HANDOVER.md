# Mother Earth: HANDOVER (pointer and current summary)

Rev 2 (compact), 10 Dec 2026 · Claude. This file no longer accumulates thread blocks. The previous HANDOVER.md (12 Nov header, with every "NEXT THREAD STARTS HERE" block and live-state row up to 10 Dec) is preserved byte-for-byte in **`docs/archive/boot/HANDOVER-FULL-2026-12-10.md`** (sha256 `70f443a6…0a69`) and in Git history. Older records that cite "HANDOVER §0", "§0a" or "§1" point into that full copy.

## Current handover
**`reviews/2027-01-02-handover-night-sky-nav-closed-usability-next.md`** (2 Jan 2027; Project copy `claude/HANDOVER-CURRENT.md`). Night sky navigation is released and closed out (merge `15285358`, 218-path pins `339620ce…6fc9` / `6b361ef4…aefdb`, 14 branches). **Next, on Chad's go: the Earth now usability assessment.** Then sustainability and independence, then rain preparation only on his fresh go; rain is unarmed, `T0` null. It governs where the 23 Dec summary below differs.

**Night-sky page and rain readiness reference, superseded as current:** `reviews/2026-12-29-handover-night-sky-closed-rain-readiness.md` (29 Dec).

**Method and setup reference, superseded as current:** **`reviews/2026-12-23-handover-me015-fixes-closed-hold.md`** (23 Dec). It superseded `reviews/2026-12-22-handover-r6-closed-backlog-hold.md`, which stays the R6 / XRS reference, and through it `reviews/2026-12-22-handover-ux-tidy-closed-xrs-next.md`, which stays the ME-013 reference, and through it the Animals, Tides, Timeline, Sun programme, Sun viewer, Moon viewer, SIGNALS tiles, GloTEC, hub 0.6.26 and SIGNALS programme handovers, each kept as its feature's reference.

## Summary at hand-over (23 Dec 2026, after the ME-015 fixes thread close-out)
- **HOLD. Precipitation (ME-002) is Chad's next item, on his go; not started.** The two jobs he selected on 23 Dec (Moving Earth public-spec correction, ME-014 carried-test pass) are closed: `reviews/2026-12-23-carried-test-repair-closeout.md`.
- **Last page release:** ME-015 fixes A–D, 23 Dec (merge `233523aa`), live 214/214. GPT's post-release review is PASS; closed out 23 Dec.
- **Pins in force:** the **214-path** manifest `reviews/evidence/2026-12-23-me015-fixes-rc-manifest.json` (`100717bc…6842`) with verifier `reviews/evidence/2026-12-23-me015-fixes-rc-live-verify.js` (`976b17d1…9845`). Rollback baseline: the UX tidy pins `f2ab5275…6cc5` / `72865535…eba7`.
- **R6 (ME-004 XRS recheck):** passed for two GOES-18 files at retrieval, merged and closed (`reviews/2026-12-22-xrs-r6-closeout.md`). NOAA's announced re-release is unverified.
- **Blocked or paused:** C1 public (the source check before any RC freeze stays required; GOES-19 last checked 3 Dec); Sun B / IS☉IS (ME-003).
- **Unified Workspace: retired 22 Dec** (superseded for current needs; not delivered in full). `reviews/2026-12-22-unified-workspace-retirement.md`.
- **Single backlog:** `docs/BACKLOG.md`, the one master, 97,882 B (`6105af3d…0134`): GPT's v67 plus close-out facts, awaiting his sync. Moving Earth (ME-049), Atlantic Sargassum (ME-047) and Mars HCl (ME-048) are unselected.
- **Carried:** Animals suite 133/1 (A22, an explained historical release check; not green). `quakes-ships-status-ui` 124/0, `osmc-reliability-ui` 42/0 and `place-ui` 36/0 since the 23 Dec repair; all device and browser checks untested, not passed (ME-014); the live-evidence limits in the handover §3.
- **ME-015 health/freshness assessment: complete and filed 23 Dec.** ME-015 stays open; fixes A–D were released 23 Dec (`docs/concepts/ME-015-FIXES-RC.md` §9). `reviews/2026-12-23-me015-assessment-closeout.md`.
- **Hub 0.6.26**, unchanged. **10 remote heads** including main, after the carried-test close-out.
- **Raise only, don't act:** the next organic-soil check around 25 Jan 2027 (the December check was done 29 Dec); ATAP only after 15 Jan 2027, drafted to Chad first.

## Rule for future handovers
Write each thread's handover as its own file under `reviews/` (or `docs/` when it is a programme document), update the pointer above and `START-HERE.md` §2, §5 and §6, and replace `claude/HANDOVER-CURRENT.md` in the Project. Do not append thread blocks here.
