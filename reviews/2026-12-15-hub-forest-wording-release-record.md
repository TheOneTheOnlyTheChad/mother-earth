# Hub 0.6.26 release record: forest quantity wording (deployed 15 Dec 2026)

15 Dec 2026 · Claude · SAST from clock readings (UTC as returned by Cloudflare in brackets). Rule: `docs/HUB-DEPLOY-RULE.md`. Candidate packet: `reviews/2026-12-15-hub-forest-wording-candidate.md`. GPT's RC review (PASS), filed unchanged: `reviews/2026-12-15-hub-forest-wording-rc-review-gpt.md` (sha256 `bbcfdb0a9a1998080eafdea17a897f4afa3cfd7803cc134970065138b2560b57`) and `reviews/evidence/2026-12-15-hub-forest-wording-rc-review-gpt/HUB-FOREST-WORDING-RC-REVIEW-EVIDENCE-2026-12-15.zip` (sha256 `d170b19e37814a0439d9fb03e32c522870568a016fe787b64e73cc46951ed631`), both equal to GPT's Mac originals. All readings: `reviews/evidence/2026-12-15-hub-forest-wording-release/readbacks.json`.

## 1. Chad's Approve line (verbatim)
> Approve: deploy hub 0.6.26 from hub-forest-wording-rc 92dbdaac07f2c2c7e606a2142d0a620a3c0d6318, phase1/worker.js sha256 a9f1529e1a7f92b10015d30bdf63ccd5e4a008afd528d3eef1998600a202b616, code only (forest quantity wording, its source comment and the version number), no settings change; complete the fresh drift and trial-window checks, read back hash and settings, verify the next normal forest run without forcing collection or rewriting snapshots, then land it on main and return the release evidence for GPT's post-release check.

Preceded by: "GPT's review is PASS. File the review and evidence unchanged."

## 2. Preflight (20:38:53 SAST; rules 3, 4, 5, 9)
- **Main has not drifted:** `ls-remote` main `a62c0e5a`; its `phase1/worker.js` unchanged since the cut.
- **Live has not drifted:** deployed code 551,780 B `d5432318…e24d`, active version `52a94772`. Re-read again at 20:44:34 in the upload step itself: same hash.
- **Candidate:** `phase1/worker.js` fetched from GitHub at `92dbdaac`: 551,905 B `a9f1529e…b616`, checked in the page before sending.
- **Settings:** 25 bindings (14 plain-text values recorded, 9 secrets by name only, D1, R2); crons `11,41`, `*/15`, `*/5`, `7`; compatibility date 2026-10-30.
- **No Earth from Space trial window:** `EARTHVIEW_ENABLED=manual`, no window variables, the five `earthview/` objects last changed 22 Nov.
- **Health baseline:** `/` and the ten health addresses 200, healthy, 0.6.25.
- The 18:41 UTC forest run was in flight; I waited until it finished (18:43:18 UTC, `ok`, two cells left pending) before uploading.

## 3. Deploy (20:44:36 SAST)
`PUT …/workers/scripts/mother-earth/content`, multipart, `main_module` `worker.js`, from the signed-in dashboard tab: HTTP 200, success. Code only: no binding, variable, secret, cron, compatibility date or D1 change. New deployment `fe892650…`, 100 % version **`1da9aeba-32af-4a6d-b069-9ff00e96ba28`**.

## 4. Read back (20:45:04 SAST; rule 7)
- Code **551,905 B, sha256 `a9f1529e1a7f92b10015d30bdf63ccd5e4a008afd528d3eef1998600a202b616`: exact.**
- Bindings identical to the preflight list (25); crons and compatibility date unchanged; `earthview/` objects unchanged.
- `/` and the ten health addresses: 200, healthy, 0.6.26. Timeline catalogues R1–R4: 200.

## 5. The next normal forest run (verified, nothing forced)
Read at 21:14:02 SAST. Run scheduled 19:11:37 UTC, finished 19:12:28 UTC, `ok`, six cells (including the two left pending at 18:41, now answered).
- `/cells/forest`, `/snapshot/forest` and `/place/g4/21_29?layers=forest` carry the new quantity, exactly as approved, with collector 0.6.26.
- Per-cell fields unchanged in form: 559 cells, each with its own `since` (6–8 Dec), `queried_at` (559 distinct) and `version` (v20261213–v20261215), confidence groups and `partial` coverage. Cells not re-queried keep their earlier values (example `28_23`, queried 18:43:02 UTC).
- Six new `forest_daily` rows, same form as before.
- **Dated snapshots not rewritten:** `snapshots/forest/2026-12-15T18-11Z.json` and `…T18-41Z.json` still hold 0.6.25 and the old wording; `…T19-11Z.json` holds the new.
- Other jobs after the deploy: firms, swpc, co2, drifters, sunface, wind, usgs all `ok`. Ships: existing down/degraded attempts before and after the deploy (before: 17:39 degraded, 18:11 down, 18:30 degraded, 18:42 down UTC; after: 19:00 cloud fallback degraded, 19:13 Mac ingest degraded; Mac connect timeouts and overlong cloud samples). The existing watch item; not touched and not a repair authorised by this release. (Clarified 16 Dec at GPT's post-release review: the earlier wording "as in every ships run … degraded" was too narrow.)

## 6. Rollback (written before the deploy, unchanged)
Previous file: main's `phase1/worker.js` at `a62c0e5a`, sha256 `d5432318…e24d`, 551,780 B (0.6.25, Cloudflare version `52a94772`). Not triggered: read-back exact, health unchanged, forest run `ok`. A code rollback would not undo forest snapshots already written with the new wording. On Chad's authority; Claude does it.

## 7. Landing on main (rule 8)
- `phase1/DEPLOYED-HUB.json`: the candidate entry becomes `deployed` from the read-back (0.6.26, `a9f1529e…b616`, 551,905 B, deployed 18:44:36Z, read back 18:45:04Z, version `1da9aeba`, rollback 0.6.25). `hub-alignment` 6/0 "worker.js = deployed hub 0.6.26".
- Main had not moved (`a62c0e5a`), so main fast-forwards to this branch's landing commit. The landing delta from `a62c0e5a` is: the ten `phase1/` files of code commit `297fb410` (reviewed), the candidate packet and evidence, GPT's review and evidence, this record, its evidence, `DEPLOYED-HUB.json` and STATUS. **No page file**; 0 of the 199 page-manifest paths change.
- After the push: main's `phase1/worker.js` as served by GitHub is read back and must equal the deployed hash (result in STATUS and the reply).

## 8. GPT post-release check (16 Dec)
PASS, no rollback recommended; filed unchanged: `reviews/2026-12-16-hub-forest-wording-post-release-review-gpt.md` (sha256 `f11ff4ed194686116a330250102c4a72828b52f41fd1ee483bed651dc24c9f5f`) and `reviews/evidence/2026-12-16-hub-forest-wording-post-release-review-gpt/HUB-FOREST-WORDING-POST-RELEASE-REVIEW-EVIDENCE-2026-12-16.zip` (sha256 `96950d3faae614a38b44788b8078287e04823f79860cc215850aa7b6c77704e4`), both equal to GPT's Mac originals.

## 9. Not done
No forced collection, no snapshot rewrite, no setting change, no page change, no provider contact. GPT's post-release check is next.
