# Mac _review cleanup, Sun viewer packets (18 Dec 2026, about 16:40 SAST)

Scope: six packets in ~/Documents/Mother Earth/_review/ (2026-12-18-sun-layout-assessment, -rev2, 2026-12-18-sun-tiles-preview, -rev2, 2026-12-18-sun-tiles-rc, 2026-12-18-sun-tiles-release). Not touched: every other packet (the older Sun packets sun-additions*, sun-ref-*, sun-step*; the private SIGNALS packets; the paused Unified Workspace packets; earlier _retained-*). Nothing in GPT's folder was moved or changed.

Method: git hash-object of every file on the Mac; compared with all objects reachable from origin/main 6caaf83e (20,133 objects); a file was deleted only if its blob is reachable from main and its hash was unchanged when rechecked immediately before deletion. Every other file was moved to _review/_retained-2026-12-18-sun-tiles/<packet>/ with its sha256 compared before and after the move.

Before: 73 files, 1,558,030 B.
Deleted (49 files, 1,232,728 B; blob, bytes, path):
  7289712e 3,421 2026-12-18-sun-layout-assessment/source-references.txt
  21849f4f 636 2026-12-18-sun-layout-assessment/served-comparison-at-start.txt
  fe772278 1,586 2026-12-18-sun-layout-assessment/sizes-and-hashes.tsv
  918d1a91 3,094 2026-12-18-sun-layout-assessment/layout-and-requests.json
  e0af96b5 137,138 2026-12-18-sun-tiles-preview/shot-desktop-drawing.png
  87314638 331,109 2026-12-18-sun-tiles-preview/shot-desktop-globe.png
  ec7ba5e9 114,951 2026-12-18-sun-tiles-preview/shot-phone-top.png
  ab7b9834 105,546 2026-12-18-sun-tiles-preview/shot-phone-still.png
  007ebc55 3,270 2026-12-18-sun-tiles-preview/memory.json
  c5ede8cf 216,067 2026-12-18-sun-tiles-preview/shot-tablet-globe.png
  be06c5f4 1,557 2026-12-18-sun-tiles-preview/breaks-summary.txt
  013b9037 1,059 2026-12-18-sun-tiles-preview/sizes-and-fingerprints.tsv
  0798f3a5 15,360 2026-12-18-sun-tiles-preview/layout-measure.json
  4812cbe8 3,206 2026-12-18-sun-tiles-preview/sun-tiles.css
  490db5ba 22 2026-12-18-sun-tiles-preview/suite-final.log
  948efecc 324 2026-12-18-sun-tiles-preview-rev2/negative-controls/break-nochartobs.log
  aeed82ae 545 2026-12-18-sun-tiles-preview-rev2/negative-controls/break-focusdrop.log
  6db6952c 213 2026-12-18-sun-tiles-preview-rev2/negative-controls/break-nofocusrescue.log
  8b6065aa 987 2026-12-18-sun-tiles-preview-rev2/negative-controls/reviewed-head-ad85809d.log
  5e5a6c3f 8,595 2026-12-18-sun-tiles-preview-rev2/memory.json
  8aafb7c9 1,449 2026-12-18-sun-tiles-preview-rev2/sizes-and-fingerprints.tsv
  5152e406 46 2026-12-18-sun-tiles-preview-rev2/new-checks-on-patch.log
  99878a03 13,308 2026-12-18-sun-tiles-preview-rev2/sun-tiles.js
  53c583c5 10,855 2026-12-18-sun-tiles-preview-rev2/sun-tiles-memory.cjs
  4812cbe8 3,206 2026-12-18-sun-tiles-preview-rev2/sun-tiles.css
  edb48940 22 2026-12-18-sun-tiles-preview-rev2/suite-final.log
  497a3ca0 27,407 2026-12-18-sun-tiles-rc/SUN-TILES-PREVIEW.md
  f8b22655 15,565 2026-12-18-sun-tiles-rc/evidence/cache-and-full-navigation.json
  042e0198 2,212 2026-12-18-sun-tiles-rc/evidence/sizes-sri-and-urls.txt
  b691cd58 2,450 2026-12-18-sun-tiles-rc/evidence/verifier_local_run.cjs
  d60d0f69 4,198 2026-12-18-sun-tiles-rc/evidence/logs/rc-cache-and-full-navigation.log
  c94569f7 35 2026-12-18-sun-tiles-rc/evidence/logs/rc-signals-nav.log
  edb48940 22 2026-12-18-sun-tiles-rc/evidence/logs/rc-sun-tiles-preview.log
  f85d34a1 48 2026-12-18-sun-tiles-rc/evidence/logs/rc-manifest-check.log
  e69de29b 0 2026-12-18-sun-tiles-rc/evidence/logs/verifier-local.err
  f900edbd 36 2026-12-18-sun-tiles-rc/evidence/logs/rc-wispr-still-ui.log
  df40608c 364 2026-12-18-sun-tiles-rc/evidence/logs/rc-brand-ui.log
  ad05fd5b 3,973 2026-12-18-sun-tiles-rc/evidence/private-material-scan.txt
  da3da367 1,013 2026-12-18-sun-tiles-rc/evidence/verifier-local-run-and-controls.json
  a80cec24 13,377 2026-12-18-sun-tiles-rc/sun-tiles-rc-cache.cjs
  3800f9ac 15,727 2026-12-18-sun-tiles-rc/2026-12-18-sun-tiles-rc.md
  4b9fc1e3 25,853 2026-12-18-sun-tiles-rc/2026-12-18-sun-tiles-rc-live-verify.js
  27e8029d 34,458 2026-12-18-sun-tiles-rc/2026-12-18-sun-tiles-rc-manifest.json
  180cedab 505 2026-12-18-sun-tiles-release/merge-and-push.txt
  033ba985 7,832 2026-12-18-sun-tiles-release/live-smoke-raw.json
  fb2a6de7 3,194 2026-12-18-sun-tiles-release/pages-run-50311082613.json
  737263cb 33,388 2026-12-18-sun-tiles-release/live-verify-raw-compact.json
  d946697d 43,844 2026-12-18-sun-tiles-release/live-verify-raw-pretty.json
  ee6515bf 19,655 2026-12-18-sun-tiles-release/2026-12-18-sun-tiles-rc.md
Retained (24 files, 325,302 B; 18 named files plus 6 packet SHA256SUMS files), all sha256-equal after the move ("retained-verified"); 0 skipped, 0 mismatched. The retained folder holds its own SHA256SUMS (18 files) and CLEANUP-LOG.txt.
Retained files: the six README-FOR-GPT.md, the six packet SHA256SUMS, the assessment rev 1 and rev 2 texts, the preview record rev 1 and rev 2 texts, the preview rev 1 sun-tiles.js, rev1-to-rev2.diff, served-modules.diff (two), test-changes.diff, rev2-vs-reviewed-head.diff, rc-vs-passed-preview.diff, served-vs-main.diff (the earlier texts are also in the branch bundle).
Empty packet folders removed: 6.
Delete probe: _review/_delete-probe-sun.txt created and deleted (DELETE-OK). _review/_to_delete (empty, made by Claude 12:42 this session) removed.

## Downloads
One file from this work: sun-tiles-release-live-verify-raw-2026-12-18.json, 43,844 B, written 2026-12-18 14:07:43 UTC by the release's in-page download, sha256 c9cea4a4e748203c80d3eac4f74c30632b70f996fc7d9ee1ff58a378128fe355 (Git blob d946697d), byte-identical to reviews/evidence/2026-12-18-sun-tiles-release/live-verify-raw-pretty.json on main; deleted after the hash check. Nothing else in Downloads is newer than 18 Dec 09:00 UTC.
