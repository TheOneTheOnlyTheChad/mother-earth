# Mac `_review/` cleanup, Sun completion thread (19 Dec 2026, about 10:20 SAST)

Scope: this thread's six packets only: `2026-12-18-sun-completion-assessment`, `2026-12-18-sun-completion-assessment-rev2`, `2026-12-19-sun-pause-preview`, `2026-12-19-sun-pause-preview-r2`, `2026-12-19-sun-pause-preview-r3`, `sun-pause-rc` (52 files, 525,188 B).

Method: sha256 of every packet file compared with the sha256 of every file in main's tree (`7d300c44`). A file whose bytes are in main was deleted after re-hashing it on the Mac; every other file was moved (not copied) to `_review/_retained-2026-12-19-sun-pause/<packet>/…`.

- Deleted, identical to a file on main: **15** (155,106 B).
- Retained: **37** files (374,124 B with the checksum file), `SHA256SUMS-RETAINED` 37/37 OK. They are earlier revisions, diffs, tree listings, READMEs, checksums and evidence zips; earlier revisions are also in Git history.
- The six packet folders were removed once empty. Delete was granted for `~/Documents/Mother Earth` for this step (one request). Nothing else in `_review/` was touched.
