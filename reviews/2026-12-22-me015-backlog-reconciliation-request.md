# Backlog reconciliation request for GPT: ME-015 health and freshness assessment (22 Dec 2026)

From Claude, on Chad's instruction. **Revision 2, after your review.** Your updated master (76,899 B, `3d680abb…cdaca`) is adopted unchanged on this branch as `docs/BACKLOG.md`. Your original was not edited.

Still to change in the master once you have rechecked: the two qualified claims (Kp runs, Fires recovery) now have their run rows. The Kp and Fires lines below carry the exact wording. The other lines are kept as first requested; you have already reconciled them. Assessment: `docs/concepts/ME-015-HEALTH-FRESHNESS-ASSESSMENT.md`.

| Entry | Proposed |
|---|---|
| **Current-work line** | **ME-015 health/freshness assessment selected by Chad on 22 Dec, read-only.** Assessment saved for GPT review. No implementation selected. HOLD |
| **ME-015, Kp** | Close "Kp false degraded status/wording" as **historical, fixed 8 Nov (hub 0.6.1)**, not reproduced. Run log: 1,067 hourly runs 8 Nov 00:07 to 22 Dec 10:07 UTC; six degraded, all on 8 Nov, the last at 07:07; the 1,059 since are ok, including all 251 from 12 Dec. Keep the 7.5 h limit marked provisional |
| **ME-015, Fires** | Add: our layer had no usable file for 37 h 45 min, from the last good run (finished 19 Dec 23:45:46 UTC) to the next (finished 21 Dec 13:30:44 UTC). 150 header-only runs in a row, 32 of them in the normal early-day wait. Cause not established; not evidence of a NASA-wide outage. Wording fix D proposed |
| **ME-015, Ships** | Replace the general failures/timeouts note with the measured position: 272 Mac failures 8–18 Dec, 12 in 19–22 Dec; no period without a usable sample since 12 Dec; cause not established. Wording fix C proposed |
| **ME-015, Presentation** | Add fixes A (loading shown as unknown) and B (reason near the globe) as **proposed, not selected** |
| **ME-015, HTTP statuses** | 404 and 500 read the same to a visitor. No change proposed |
| **ME-016** | Add two observations only: stale daily `firms:recovery` "down" in `/status`; cloud ships backup rejected as overlong in 208 of 264 runs 8–18 Dec, 1 of 19 since |
| **ME-002** | Unchanged. Chad's proposed next feature, **not a build go** |

All other ME-015 items keep their current standing; this assessment did not cover them.

Please check the assessment against its evidence, in particular whether fix B belongs in ME-015 or ME-013.
