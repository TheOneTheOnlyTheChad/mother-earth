# Mac review-packet cleanup at the Tides close-out (20 Dec 2026)

About 10:03 SAST (clock reading) · Claude. Scope: `~/Documents/Mother Earth/_review/` only. GPT's folder and `~/mother-earth` were not touched. Delete capability: a probe file in `_review/` was created and removed (OK). Nothing was deleted: packets were moved.

- **Packets checked:** `tides-layout-assessment-7b3be734`, `tides-layout-assessment-51aadd6e`, `tides-viewer-preview-2aa38ad9`, `tides-viewer-rc-b1927475`, `tides-viewer-release-fb814d7b`: 166 files (no tars).
- **Custody:** every file hashed on the Mac (inventory kept as `PACKET-INVENTORY-SHA256.txt`) and compared with the sha256 of every blob in the trees of `7b3be734`, `51aadd6e`, `2aa38ad9`, `b1927475`, `9bde0f7c`, `97a21ccb` and `fb814d7b` (all in main): **153 Git-identical, 13 unique**. The 13 unique files are the packets' own metadata: five README.md, five SHA256SUMS, `CHANGED-SINCE-REV1.txt`, `CHANGED-SINCE-PREVIEW.txt` and `tides.html.diff-from-main.txt`.
- **Retained:** the 13 unique files, copied with their packet paths, plus the inventory, in `_review/_retained-2026-12-20-tides/` with `SHA256SUMS-RETAINED` (14 entries); **13/13 equal to the packet originals** before the move.
- **Moved:** the five packets to `_to_delete/2026-12-20-tides-review-packets/` (166 files) for Chad to empty. No `tides*` packet remains in `_review/`. Older packets and `_retained-*` folders are untouched.
- **Original evidence:** GPT's reviews and zips are filed unchanged in Git and remain in GPT's folder; this thread's own evidence is in `reviews/evidence/2026-12-20-tides-*`.
- **Also moved:** the two transfer parts of the recovery bundle (`part00`, `part01`, joined and hash-checked first) to `_to_delete/2026-12-20-bundle-parts/`.
- Trash was not emptied.
