# Mac _review cleanup — Timeline thread (ME-045), 20 Dec 2026

Clock reading at writing: 2026-12-20 06:03 SAST. Folder: `~/Documents/Mother Earth/_review/` (device bridge; delete probe OK in Mother Earth and Downloads at 06:01 SAST, probes removed).

## Inventory and verification
- Six packet folders from this thread: `2026-12-19-timeline-layout-assessment`, `…-layout-assessment-rev2`, `2026-12-19-timeline-tiles-preview`, `…-tiles-preview-r2`, `…-tiles-rc`, `…-tiles-release`: **207 files**.
- Each file's Git blob id (`git hash-object` on the Mac) was checked against the repository object store (`git cat-file -e`): **195 files (46,390,218 B) are identical to Git blobs**; **12 files (27,504 B) are unique**: the README.md and SHA256SUMS of each packet (packet metadata).
- Three tars (`timeline-tiles-preview-r2.tar`, `timeline-tiles-rc.tar`, `timeline-tiles-release.tar`): each extracted and compared with `diff -r` against its packet folder: identical.

## Actions
- **Retained (unique):** the 12 metadata files copied to `_review/_retained-2026-12-19-timeline/<packet>/` with `SHA256SUMS-RETAINED` (12/12 OK).
- **Moved, not deleted:** the six folders and three tars (**210 files, 75,212,314 B** on disk) to `~/Documents/Mother Earth/_to_delete/2026-12-20-timeline-review-packets/` for Chad to empty. `_review/` went from 217,727,050 B to 142,514,800 B.
- **Kept on purpose:** every other `_review` entry (SIGNALS, Unified Workspace, older Sun packets, all earlier `_retained-*`).
- Downloads: the temporary inventory file `_tl-review-inventory.txt` was removed after staging; nothing of this thread left there.
- Trash not touched; nothing deleted from `_to_delete/`.
