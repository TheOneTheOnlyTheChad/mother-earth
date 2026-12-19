# Sun pause — release candidate record

19 Dec 2026. Sun completion WP3 (Chad's E2, E8). Branch `sun-pause-rc`, cut from `sun-pause-preview` at `ef83ebe40aefbf1b6bbcb611c72cdce98e1a5b03`, which GPT's rev 3 recheck passed for RC preparation (`reviews/2026-12-19-sun-pause-preview-r3-recheck-gpt.md`, filed unchanged with its evidence zip). Records only on this branch after that commit: served bytes are those of `ef83ebe4`. **Released 19 Dec 2026** on Chad's line: "Approve: merge sun-pause-rc 7e4e36ea991ad14067b0c7af1b51700b1016bad5 into main for the Sun globe pausing release, including its reviewed records and harness repair. No hub deployment." Merge `4f4f797d9ca37bd4b0cb9897055a1a28b97dab78` (tree equal to `7e4e36ea`); hub untouched (0.6.26).

## 1. What changes on the site

| Path | Base (Sun viewer release, manifest `6800446f…`) | Candidate | Change |
|---|---|---|---|
| `sunglobe.js` | 32,145 B, `97a769a9…d07a` | 33,594 B, `8a352400…2066` | idle pausing gate, +1,449 B (accepted cap +1,450 B) |
| `sun.html` | 17,531 B, `aaa155c9…c9e3` | 17,531 B, `7b69a46a…1f7c` | `sunglobe.js?v=202612191300` cache key only |

No path added or removed. All other 206 served paths are byte-identical to the in-force manifest.

## 2. Pins

| Item | Path | sha256 |
|---|---|---|
| RC manifest (208 paths, 34,179 B) | `reviews/evidence/2026-12-19-sun-pause-rc-manifest.json` | `e7c2547e8b5376ad3e717ca13a7b56227451a7bc6002d5b0cfcd8ab202682927` |
| Live verifier (25,853 B) | `reviews/evidence/2026-12-19-sun-pause-rc-live-verify.js` | `b1f62851abc27118987b38f4d113a21982f312be9b2a699182b12a5b7315fd4a` |
| Base manifest (in force) | `reviews/evidence/2026-12-18-sun-tiles-rc-manifest.json` | `6800446f515242d50582b38038774eda22538c6bdea7ac83a3526750e6fbff0c` |

Both written by `phase1/signals/release_manifest.mjs` on a clean export of `ef83ebe4` with `--candidate ef83ebe40aefbf1b6bbcb611c72cdce98e1a5b03`. Expected values come only from the manifest; nothing on the live site chose them.

## 3. Checks on the exact RC

| Check | Result | Evidence |
|---|---|---|
| `--check` on a clean export of the RC branch head | `equal: 208 paths; added 0, changed 2, removed 0` | reproduce with the command in §5 |
| Pinned verifier, unchanged but for `SITE`, on a local server of the export | 208/208, manifest ok; tamper `sun.html` → only it fails; tamper `sunglobe.js` → only it fails; tamper manifest → `manifest_ok` false; after restore 208/208 | `reviews/evidence/2026-12-19-sun-pause-rc/verifier-local-run-and-controls.json`; tool `…/verifier_local_run.cjs` (Sun viewer RC tool, first line only changed) |
| Real HTTP cache (`phase1/sun-pause-cache.cjs`, main `e3fc3b51` / negative control / RC export) | 17 passed, 0 failed. Candidate runs A–E: new `sunglobe.js` running, hidden frames 0. Negative control N (old key, old cache) and F (old page cached): old module, 120 hidden frames, as expected | `…/pause-cache.json`, `…/logs/pause-cache.log` |
| Private-material scan, branch vs main | no emails, no phone-like strings; two `_source-data` hits are one prose line naming where data stays | `…/private-material-scan.txt` |

The behavioural suites are not rerun here: the served bytes are those GPT rechecked at `ef83ebe4` (focused suite 46/0 and rev 3 breaks in `reviews/evidence/2026-12-19-sun-pause-preview-r3/`; the other suites and breaks carried from rev 2, as recorded in `SUN-PAUSE-PREVIEW.md` §R3).

## 4. Timing (committed figures, accepted targets)

From the committed rev 3 record, `reviews/evidence/2026-12-19-sun-pause-preview-r3/measurements.json` (the `run-r3.sh` suite run):

| Return path | First draw | Canvas shown | Target |
|---|---|---|---|
| Viewer (tile back to globe) | 19.7 ms | 34.4 ms | ≤100 ms |
| Full page (scroll back) | 13.5 ms | 27.4 ms | ≤100 ms |
| Late start (globe sized after start) | 81.5 ms | 146.5 ms | ≤100 ms draw; ≤250 ms shown (Chad's accepted exception) |

Canvas shown is the time the canvas is unhidden after a frame was counted at box size. It is not a proof that pixels were painted on screen (GPT r3 note); the device smoke (WP4) is where that is seen.

## 5. Reproduce

```
git archive <RC head> | tar -x -C <clean dir>
cd <clean dir> && node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-18-sun-tiles-rc-manifest.json --out reviews/evidence/2026-12-19-sun-pause-rc-manifest.json --candidate ef83ebe40aefbf1b6bbcb611c72cdce98e1a5b03 --check
```

After an approved release, run `reviews/evidence/2026-12-19-sun-pause-rc-live-verify.js` unchanged in a browser tab on the site: 208/208 and `manifest_ok` true are required.

## 6. Rollback

On a branch, `git revert -m 1 <release merge commit>`, released only on Chad's Approve line; the Sun viewer pins `6800446f…bfff0c` / `76c58a2d…cb86` then apply, 208/208. The pause is additive to `sunglobe.js`, so a revert returns the released Sun viewer unchanged.

## 7. Release

Pages build on `4f4f797d` succeeded (07:25 UTC). The pinned verifier, fetched from the site (sha256 matched) and run unchanged in the browser pane, 09:25:27–09:26:30 SAST: 208/208, `manifest_ok` true, nothing bad (`reviews/evidence/2026-12-19-sun-pause-rc/live-verify-after-release.json`). `sun.html` loads `sunglobe.js?v=202612191300`; globe ready and shown. Rollback per §6 with merge `4f4f797d`.

## 8. Still open

- GPT's post-release review. His RC review was not returned before Chad's Approve line.
- WP4 device smoke after the final candidate, when Chad is available (E6).
- S15 Sun close-out (E7), then the records-only backlog consolidation.
- Carried, accepted: the no-IO late-start sizing delay (pre-existing on main); the `no-draw-wait` break not caught by the suite (draw guard kept).
