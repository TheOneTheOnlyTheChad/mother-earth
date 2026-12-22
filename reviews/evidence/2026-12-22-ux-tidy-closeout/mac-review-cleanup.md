# Mac `_review/` cleanup: ME-013 UX tidy close-out (22 Dec 2026, about 07:55 SAST)
- Delete capability probed first (07:49:49 SAST): a probe file written and deleted in `~/Documents/Mother Earth` and `~/Downloads` (the 21 Dec session grant still active). GPT's folder and `~/mother-earth` were not probed.
- Review copies: four extracted packets (73 files) and four packet zips, 12,124 KB in all.
  - 72 of the 73 extracted files are byte-identical to their commit (`86496831`, `afe837bc`, `36a92e72`, `241786f2`; sha256 compared with `git show`). The four zips are `git archive` outputs of those commits (hashes logged in the retained folder).
  - 1 unique file: `served-delta-vs-main-fca4195.diff` (packet metadata added to the preview zip, not committed).
- Actions (moves only, nothing deleted):
  - unique file copied to `_review/_retained-2026-12-22-ux-tidy/` with `SHA256SUMS-RETAINED` (1/1 OK), the zip hashes and the 73-line inventory;
  - all eight UX packet items moved to `_to_delete/2026-12-22-ux-tidy-review-packets/` (12,124 KB) for Chad to empty. `_review/` 152,848 KB → 140,692 KB (the retained folder 32 KB).
  - A glob moved the new retained folder too; it was moved straight back and re-checked (1/1 OK).
- Trash and `_to_delete/` left for Chad. GPT's originals untouched.
