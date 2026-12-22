# ME-013 live verification (22 Dec 2026)
- Merge `5f84b953a2e81194ce68f074061cf482a1a7cca7` (parents main `fca4195c…` and RC `36a92e72…`; tree = RC tree), pushed 07:15:49 SAST (clock reading).
- GitHub Pages run `50979332629` (pages-build-deployment, head `5f84b953`): success, completed 07:17:42 SAST.
- Built-in browser pane, tab on `https://theonetheonlythechad.github.io/mother-earth/sources.html`:
  - fetched `reviews/evidence/2026-12-21-ux-tidy-rc-live-verify.js` from the live site (`cache: no-store`): HTTP 200, 26,414 B, sha256 `7286553523e8058b2df247f0e7a219fbcac09811d874117cdb73932d5230eba7` = pin; only then executed unchanged with `(0,eval)`.
  - **One run, 07:18:05–07:19:09 SAST: 214/214, manifest_ok true, every status 200, bad [].** No failed attempt; no retry.
- Report: `JSON.stringify(report, null, 2)` in the page = 44,989 B, sha256 `4d6e38f26316a73e78e9d03ce831d0a52a1755afc74d443e6d6043533b0a9049`.
- **Provenance of the retained `live-verify-report.json`:** a direct download from the pane was attempted but not saved (the pane raised a save dialog). The retained file was **rebuilt** in the workspace from the verifier's pinned rows (status 200, ok true for all 214, as read from the page: one status value 200, one key set `path,status,bytes,sha256,ok`, `every(ok)` true, bad []) plus the run metadata read from the page. Its sha256 **equals** the in-page hash above. It is not an independently captured export (same qualification GPT gave the Animals release).
