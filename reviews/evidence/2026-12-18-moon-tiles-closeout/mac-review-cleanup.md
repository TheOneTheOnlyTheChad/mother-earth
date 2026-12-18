# Mac _review cleanup, Moon packets (18 Dec 2026, ~11:15 SAST)

Scope: seven packets in ~/Documents/Mother Earth/_review/ (2026-12-17-moon-layout-assessment, 2026-12-18-moon-layout-assessment-rev2, 2026-12-18-moon-tiles-preview, -rev2, -rev3, 2026-12-18-moon-tiles-rc, 2026-12-18-moon-tiles-release). Not touched: 2026-12-14-unified-workspace-stage2b-moon and -recheck (Unified Workspace, protected), and every other packet.

Method: git hash-object of every file on the Mac; compared with all objects reachable from origin/main (19,987 objects); a file was deleted only if its blob is reachable from main and its hash was unchanged when rechecked immediately before deletion. Every other file was moved to _review/_retained-2026-12-18-moon-tiles/<packet>/ and its sha256 compared before and after the move.

Before: 28 files, 5,134,545 B.
Deleted (5 files, 130,392 B):
  2644a49d 10,664 2026-12-18-moon-tiles-rc/2026-12-18-moon-tiles-rc.md
  696ab547 25,675 2026-12-18-moon-tiles-rc/2026-12-18-moon-tiles-rc-live-verify.js
  723d9e50 34,260 2026-12-18-moon-tiles-rc/2026-12-18-moon-tiles-rc-manifest.json
  8cc1659b 30,015 2026-12-18-moon-tiles-rc/MOON-TILES-PREVIEW-rec.md
  c3c04454 29,778 2026-12-18-moon-tiles-preview-rev3/MOON-TILES-PREVIEW.md
Retained (23 files, 5,004,153 B; 19 named files plus 4 packet SHA256SUMS files), all sha256-equal after the move ("retained-verified").
Empty packet folders removed: 7.
Delete probe: _review/_delete-probe-moon.txt created and deleted (DELETE-OK).
