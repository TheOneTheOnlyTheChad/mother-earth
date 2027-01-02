# How the two comparisons were run, and how to run them again

Both are **local**. They used served copies of three versions and routed data from the repository's own fixtures. No request went to the live site or the hub.

| | |
|---|---|
| **Where** | Claude's Linux workspace, Ubuntu 24.04.5, x86-64. Not the Mac, and not a phone |
| **Tools** | Node 22.24.0, Playwright 1.63.0. Firefox 155.0 with a window on a virtual display (Xvfb). Chromium from Playwright build 1243, no window |
| **Old site** | `60745c06ae68fbe1d6884fd1579fec408b9bc54d` |
| **Revision 2** | `a9af9cf133f69dca25bb8a589e4bcdf37a75d8a8` |
| **Release** | `ee4547d279b9f860e046e95fe68ee24d2f8849a5`, the served commit |

Export each commit to its own folder first: `mkdir old && git archive <commit> | tar x -C old`.

## Firefox focus sweep, 390 px wide, 441 to 484 px high

    SIZES=$(python3 -c "print(','.join(f'390x{h}' for h in range(441,485)))")
    DISPLAY=:87 ENGINE=firefox REPS=1 OUT=out SIZES=$SIZES NODE_PATH=<node_modules with playwright> \
      node phase1/nightsky-nav/audit-focus.cjs old=<folder> rev2=<folder> release=<folder>

One run per version, each in its own process. It walks Readings with Tab, then Shift+Tab.

**Two counting rules:**

- **The audit's own rule.** A miss is under half of the control's height, or of 40 px if it is taller. A 44 px button passes with 20 px showing. Files `sweep-*`.
- **Strict half height.** In a copy of `lib.cjs`, `const H = Math.min(r[3] - r[1], 40)` becomes `const H = r[3] - r[1]`. Nothing else changes. Run with `ME_TREE` set to the repository. Files `strict-*`.

`*-sums` has one row per height. `*-misses` has one row per miss.

## Reading position, 300 starts

    NODE_PATH=<node_modules with playwright> node scripts/reading-300-starts.cjs

The folder paths are at the top of the script. Chromium, 100 starts at each of 320, 390 and 667 px wide, 520 to 400 px high and back. Output: `reading/300-starts.jsonl`. `linesBefore` and `linesKept` count visible text rectangles. One line of text can hold several, so they are fragments, not unique lines.

## Live checks

`scripts/live-journeys.cjs <engine>`, `scripts/live-checks.cjs` and `scripts/run-verifier.cjs` read the live site. The browsers had no window. For the 42 live reading starts only each engine's summary was kept, not the single rows. That check counts a piece of text as kept if any part of it is still in view, so it is looser than the local one.
