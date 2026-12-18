# Pinned verifier run 1 (live): 205/206, one transient 503

- **When:** 18 Dec 2026, 10:16:07–10:17:12 SAST, built-in browser pane on the Mac, page `sources.html`. The pins had been checked first at 08:16:04Z: manifest 200, 34,260 B, `c158d77f…`; verifier 200, 25,675 B, `0ba4f2b2…`.
- **Result:** `manifest_ok` true; 205 of 206 rows ok. The one bad row was `assets/signals/animals/sa-b-humpback-ci02-20200225T123154Z-grid-R1.png`, HTTP **503**. That file is unchanged by this release (a SIGNALS asset).
- **Recheck of that path:** three refetches each gave 200, 53,753 B, sha256 `fd7e79b8…`, equal to the manifest.
- **Then:** the pinned verifier was run again unchanged (run 2): 206/206, `manifest_ok` true, bad [] (`live-verify-run2.json`).
- **Raw report:** the run-1 report object stayed in the browser page and was lost when the tab navigated to the smoke checks; it was not written to disk. The facts above are from the report as displayed during the session.
