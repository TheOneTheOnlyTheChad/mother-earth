# Unified Workspace — pause checkpoint (15 Dec 2026, ~06:30 SAST)

**Chad, 15 Dec:** "Pause the UI programme, including the newly proposed smaller Earth change. Save a concise checkpoint … then hold. Don't delete or clean anything up, and don't run more tests solely for this pause. No merge or deployment. … The UI work is preserved, not abandoned."
**State:** paused and held. Nothing merged or deployed. Main is unchanged at `3b0b531d`. No branch, file or evidence was deleted.

## Branches (all pushed to GitHub)

| Branch | Head | What it is | Status |
|---|---|---|---|
| `uw-stage2a-proof` | `8108fe39` | Signals host proof (2.a) | gate disposition accepted by GPT |
| `uw-stage2b-moon` | `739f456c` | Moon proof + follow-through | bounded proof accepted (not a release approval) |
| `uw-stage2c-animals` | `6db20a99` | Animals proof + R1/R2 recheck | GPT PASS (bounded scope) |
| `uw-stage2d-earth` | this commit | records corrections; Stage 2.d preparation; this checkpoint | paused |
| `uw-stage2d-earth-draft` | `b31991b2` | the **larger** Earth draft (state lines on every card and Layers row, Show its card, Readings-only group), expect-mode rev 3 | preserved, **not for review**; superseded by the trim instruction |

## Done this round (on `uw-stage2d-earth`)
- **Filed unchanged, sha256 values match:** GPT's Stage 2.c recheck review (PASS) and its evidence; the owner-supplied Gemini UX review text; GPT's reconciliation note. The input record (`INPUTS.md`) now reads "owner-supplied Gemini review text received 15 December 2026; original file/date/site commit unverified".
- **Records-only corrections (`8b76e6af`):**
  - The REGISTER GIBS heading now reads "NOAA-21 since 8 Nov 2026, NOAA-20 before", with the image-date policy (now − 36 h, UTC date). The C05 credit-map row was corrected in both md and json.
  - NSIDC: the 4 Nov gap is kept as history, the dated correction is added (GPT's read of the deployed `/snapshot/seaice`, 05:23 SAST), and the status lines are reconciled.
  - Attribution placement is still open. No page or hub change.
- **Stage 2.d preparation (`717df1e4`):** the desktop readiness check (1280 px, live page, read-only), the runtime Earth preservation contract (175 controls, 335 text blocks, 11 states at 1280/1000/390 + the `/` route), the expected change list and the affected-test matrix.

## Unfinished work (preserved, not started again)
1. **The trimmed Earth proposal** ("on, but nothing drawn", shown only when relevant). The proposal doc was not yet written. Its evidence is saved in `reviews/evidence/2026-12-15-unified-workspace-stage2d-earth/trimmed-proposal-draft/`:
   - What the released page does today, for 10 cases measured on fixtures: drawn, loading, unavailable (buoys, wind), feed failed, stale, source down, withheld, valid empty, empty file.
   - Mock-ups of now vs the proposed placement: in the legend on desktop/tablet, in the persistent strip under Key/Layers on phone.
   - Main finding: the reason is already on the card, but the card can be far from the globe (below the fold at 1000 px; not on the first phone screen). Meanwhile the globe area says "No layer data is drawn…" and "Key · 0 layers" next to "Layers · 1 on". Withheld-with-outlines is already explained in the legend. A valid empty must not read as a failure.
   - Tools: `phase1/uw/proof/earth-cases.cjs`, and `earth-fixtures.cjs` (edit/split/delay options).
2. **The baseline observation task sheet:** not yet written. Brief from Chad: what people understand, where they get stuck, wrong beliefs; "recent earthquakes" with "what interval is covered?" rather than "today"; no outreach without Chad's instruction; no fixed number of participants.
3. **The larger draft's open defect:** its fault run is partial, and `stale-line` was MISSED by `earth-proof.test.cjs`. Recorded in `…stage2d-earth-draft/faults-partial-summary.txt`.
4. **Released baseline, partial:** 14 of 36 Earth suites ran under expect-mode rev 3 on the released files before the batch stopped (`released-baseline-partial/`). Three baseline failures already exist on the released page: `ux-round1` "core layers still on by default", `drifters-ui` "1 always-on layers rendered", and `quakes-ships-status-ui` "Sources page, ships down…". Not rerun for this pause.
5. **Animals Stage 3 items** (`ANIMALS-OPEN-WORK.md`): the inspector, the study-card information hierarchy, and counts/assessment regrouping.

## Product checkpoint (agreed direction, 15 Dec)
- Technical preservation was over-weighted relative to demonstrated usability (GPT agrees).
- Protect: the evidence labels, freshness words with their reasons, a Key that counts only what is drawn, the bare start, readings while off, dated imagery wording, Sources citations, and contextual returns.
- "Better" is to be judged by informal observation against the current control centre: understanding, sticking points, wrong beliefs (dated read as live, interval read as "today", zero vs unknown). Experts must be no slower. The current control centre stays as the comparison.

## Carried unchanged
- **Holds:** merge and deployment held. Foreground bfcache verification before the Signals host spreads. C1 protected. The SIGNALS remainder paused.
- **Earlier qualifications kept:** G10/G15 and their failure history; Mini-RF Sources wording; old fault patterns (Apollo inctl, Landsat loader-no-pagehide); Safari/iPhone/VoiceOver checks pending.
- **Dated follow-ups:** XRS recheck on or after 18 Dec 2026 (raise, don't act). ATAP after 15 Jan 2027 (draft to Chad first).
- **Attribution placement:** still open.
- **OpenSky (aircraft layer, home ADS-B feeder):** while Chad is away from his home network, an absent or offline OpenSky/receiver feed is **expected, not a fault**. It is not a repair task. Raise it only if it persists after he is back on the home network.

## Not done for this pause
No tests were run for the pause itself; nothing was cleaned up or deleted. Two working copies are left in place: `/home/claude/base-2d` (a worktree at `717df1e4`) and the scratch receipts under `/tmp/m` in the cloud workspace.
