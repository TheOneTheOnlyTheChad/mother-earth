# Animals conservation assessment card: release record

3 Dec 2026 · Claude (Animals thread). Page only; hub unchanged.

## Identities

- **Chad's merge line (3 Dec 2026):** "Approve: merge animals-assessment-rc 4ef860f6326a947d3261d745d905afc9908f4e5d into main (Animals conservation assessment card goes live; served files equal to GPT-reviewed 357c6a6; release manifest sha256 277b086ddd078eddffd0c6e3c409f6a237fe07cf57a45630dc078ef88e852361)".
- **Earlier lines, same day:** the device decision ("I accept releasing the Animals conservation assessment card with real phones, Safari, screen readers, print and true 200% zoom untested.") and the REGISTER line for draft rev 4.2 (`56746f11…98ec1`), filed at main `9f700b92`.
- **Reviews:** GPT's integration review of `6f618e4` (PASS, `reviews/2026-12-01-animals-assessment-integration-gpt-review.md`) and refreshed-RC review of `357c6a6` (PASS, `reviews/2026-12-03-animals-assessment-refresh-rc-gpt-review.md`, `baee0c74…2a66`), both filed unchanged on the branch.
- **Release merge:** `e0de2e5f310ebb1e12e516a57dbedaea9e9a0cb5` (no-ff; parents main `9f700b92`, candidate `4ef860f6`; commit time 15:36:00 UTC). Its tree equals the candidate's tree. Main had not moved since the REGISTER commit. No force-push.
- **Served files:** equal to GPT-reviewed `357c6a6` (identity addendum `reviews/2026-12-03-animals-assessment-release-identity.md`).

## Live check (browser pane, 3 Dec 2026)

- Deployment seen live at 15:41:28 UTC (the served `animals-assessment.js` carries the new payload pin).
- **Pinned verifier, run unchanged** on a page without a content-security policy (`app.js?relcheck`), after confirming the served verifier's own sha256 is `4dc935208e700e754145fe12027a112f6906af836e82aeb1a778e10f614e63c5`, as reviewed. 15:41:35–15:42:31 UTC (17:41:35–17:42:31 SAST): **manifest_ok true; 124 checked, 124 ok, 0 bad; every path HTTP 200.**
- **Complete report:** `reviews/evidence/2026-12-03-animals-assessment-live-verify-report.json` (19,928 B, sha256 `d676fc08e67fb4d2c422614a27577f07c05df3412ea2e215aa2e39f9c97d7ffe`). The pane cannot write files, so the report was rebuilt in the workspace from the manifest and the run's own timestamps and outcomes; its sha256 equals the sha256 of `JSON.stringify` of the live report object computed in the page (`d676fc08…7ffe`, 19,928 characters), so the stored file is byte-identical to the live report.
- **The five cards on the live page** (`animals.html?rel=20261203a`, read 15:43:20 UTC): each shows its category, species, assessment date and publication wording, "Red List edition 2026-2. Checked by Mother Earth on 3 December 2026.", the full citation ending "Accessed on 3 December 2026.", the DOI and assessment-page links, its "what is shown" sentence and the trend line. Values as reviewed. Requests: `animals-assessment.js?v=202612310100` and `assets/animals/assessments-R1.json`; **no request to iucnredlist.org**.

## Carried, as accepted

- Untested: real phones, Safari, screen readers, print, true 200 % zoom (Chad's decision above).
- Animals tab suite: 42 historical preservation-pin failures, identical on main `dc30bed`; disclosed baseline (GPT §4), not fixed here.
- The 1 Dec carried exceptions stay as GPT qualified them.

## Upkeep

Next check of the five records due **3 Jun 2027**, or when IUCN announces an update naming one of the five. Nothing reminds anyone; the card shows when its check is overdue.
