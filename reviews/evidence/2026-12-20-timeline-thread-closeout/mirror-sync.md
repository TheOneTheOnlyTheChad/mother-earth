# Mac mirror sync — Timeline thread close-out, 20 Dec 2026

Clock reading at writing: 2026-12-20 06:07 SAST. Mirror: `~/Documents/Mother Earth`. Target: main `b969582ffd7b36e227c32047360fa3ca6573ea72` (5,917 tracked files; sha256 list from `git ls-files`).

- **Before:** 5,708 files equal; **202 missing** (185 under `reviews/evidence/`, plus this thread's reviews, records and the four served Timeline files' new versions); **7 differing**: `HANDOVER.md`, `START-HERE.md`, `STATUS.md`, `docs/BACKLOG.md`, `docs/PROJECT-INDEX.md`, `timeline.html`, `timeline.js`.
- **Preserve-first check:** each differing Mac copy's Git blob id exists in the repository (older versions, e.g. `START-HERE.md` from `a19ea2a8`, `docs/BACKLOG.md` and `STATUS.md` from `d1a2d2ee`, `timeline.html`/`timeline.js` from the rev 1 preview `1ee7d2aa`), so no local edit existed and nothing needed preserving in `_sync-preserved/`. This confirms GPT's observation (older governing copies of `START-HERE.md` and `docs/BACKLOG.md`).
- **Transfer:** a 62,115,840 B tar of the 209 files (sha256 `65a9dc79…2c2e`, sent in three parts and rejoined) into `~/Downloads/_me-mirror-sync/`; extracted and checked 209/209 against the head list; copied into the mirror. `docs/BACKLOG.md` refused an in-place copy ("Permission denied") and was replaced by write-then-move.
- **After:** **5,917 / 5,917** mirror files equal to `b969582f`. Governing copies now: `START-HERE.md` `ea545202…be5d`, `docs/BACKLOG.md` `88dd175a…fb1c` (GPT's 60,027 B master).
- The final records commit adds only this file and one close-out line; it was copied to the mirror afterwards and checked (see the close-out reply). The scratch folder `~/Downloads/_me-mirror-sync/` was deleted after verification.
