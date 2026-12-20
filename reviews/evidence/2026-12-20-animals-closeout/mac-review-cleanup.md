# Mac review-packet cleanup at the Animals close-out (20 Dec 2026)

About 17:12 SAST (clock reading) · Claude. Scope: `~/Documents/Mother Earth/_review/` only, and only the seven packets of this thread. GPT's folder and `~/mother-earth` were not touched. Nothing was deleted: packets were moved.

- **Packets checked:** `2026-12-20-animals-layout-assessment`, `…-rev2`, `…-rev3`, `2026-12-20-animals-viewer-preview`, `…-rev2`, `animals-viewer-rc-28944962`, `animals-viewer-post-release-6d1d495e`: **212 files, 63,648 KB** (no tars). `2026-12-14-unified-workspace-stage2c-animals` is a paused Unified Workspace packet, not this thread's, and was left in place.
- **Custody:** every file hashed on the Mac (inventory kept as `PACKET-INVENTORY-SHA256.txt`) and compared with the sha256 of every blob in the trees of `a205e915`, `61569d8d`, `eff29b6b`, `7290e919`, `dadc4863`, `ead1bb75`, `3eb487ee`, `28944962`, `b31b86b7` and `6d1d495e` (all in main): **190 Git-identical, 22 unique**. The 22 unique files are the packets' own metadata: README-FOR-GPT.md and 00-GPT-BRIEF.md (7), SHA256SUMS (7), CHANGES-SINCE-*.txt (4), STATUS-entry.md (2), `identity.txt`, `diff-stat-candidate-to-RC.txt`.
- **Retained:** the 22 unique files, copied with their packet paths, plus the inventory, in `_review/_retained-2026-12-20-animals/` with `SHA256SUMS-RETAINED` (23 entries); **22/22 byte-equal to the packet originals** (cmp) before the move.
- **Moved:** the seven packets to `_to_delete/2026-12-20-animals-review-packets/` (212 files, 63,648 KB) for Chad to empty. No 20 Dec Animals packet remains in `_review/`. Older packets and `_retained-*` folders are untouched.
- **Downloads:** the two transfer folders (`me-pkt-28944962`, `me-pkt-6d1d495e`) were removed right after each packet was extracted and hash-checked; nothing of this thread remains there.
- **Original evidence:** GPT's reviews and zips are filed unchanged in Git and remain in GPT's folder; this thread's own evidence is in `reviews/evidence/2026-12-20-animals-*`.
- Trash was not emptied. `/tmp/code-sign` untouched.
