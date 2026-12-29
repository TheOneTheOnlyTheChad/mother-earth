# Night-sky preview rev 2 — focused GPT R1–R3 recheck

24 December 2026 · ME-052 / SPEC-026 · **PASS in the focused correction scope; HOLD.**

Candidate `night-sky-preview` at `a8edc031813d6d049f2548e7a93b6a34c0049eaa`. Main remains `b43b68b6e263af92e5fab780c62064044bb652f4`; held rain records remain `638ca557e012ddcd5cd629f5659802262b3ccbab`. GPT freshly checked all three tips through GitHub. The repository page also displayed 15 branches and 0 tags; GPT did not enumerate and compare every retained tip. This is a focused correction review, not release approval or a claim that the previously failing native desktop viewer has now been independently proved working.

## R1 — PASS for the delivered repair, with the actual-viewer limit retained

- The rev 2 ZIP is **1,581,487 B**, SHA256 `64c72e3e3a847abfd0d85c1a558d8f2838fce5d443408949629fcbc6a643e825`. All **27 entries** in its SHA256SUMS match. Unlike the earlier packet, it includes the offered one-file artifact and its builder/test.
- Delivered `night-sky-try-it.html`: **78,553 B**, SHA256 `451e32d50509b5020732564c740b067e390c9c4b834406ef88680e30d6927630`. GPT ran `build-single.mjs` twice into separate reviewer scratch files. Both rebuilds match the delivered file byte for byte.
- GPT extracted the inert `application/json` block and compared its parsed content with the branch data. They agree. The inline JavaScript and stylesheet equal their branch inputs exactly; brand assets are embedded and the header/preview notice changes are explicit. The startup code reads the JSON script element directly and reaches `fetch` only when that element is absent. The delivered copy therefore removes the data-fetch dependency behind the reported failure; it does not bypass the viewer's restriction.
- The regular branch page retains its separate JSON fetch. The fix does not claim every delivery route has become a standalone file.
- The copy/paste save and reopen controls and explicit Add note button address the viewer's download/form restrictions. GPT inspected their implementation and the new tests. The copy area warns that a private save includes private notes. It is hidden while a shared copy is being prepared and overwritten with the actual shared export when that save is made.
- **Fresh GPT rules:** 78 passed, 0 failed. All 18 deliberate weakened-rule controls produce asserted failures. These include the data/fingerprint and source-wording checks.

**Evidence attribution:** Claude reports page 180/0 and single-file 28/0, with 38 failure controls across all three suites. GPT inspected these test sources, including the fetch-blocked frame and allowed/blocked download journeys, but did not freshly run the browser suites. Claude reports startup/first view in Chad's Chrome on claude.ai, and a full journey using the viewer code in his container. The latter is not the native desktop app; the packet says so.

**GPT browser limit:** direct navigation to the local HTML was rejected by browser policy because file URLs are unsupported. GPT did not use another surface, protocol or server to bypass that denial. No successful native Claude desktop, phone or other real-device journey is claimed. Playwright remains unavailable on the checked local Node path. The exact original failure file was not independently rerun by GPT; its reported `data:`-fetch cause and reproduction remain attributed to Claude. The new source/build and test evidence support this bounded correction PASS; actual native-app use remains unconfirmed, and an observed recurrence would reopen R1.

## R2 — PASS

`docs/BACKLOG.md` equals GPT's current **v87**, byte for byte: **137,829 B**, SHA256 `b690105a7c4c83b02d15cec8dd34e9adb2ccc2369ec0476eebcb4631e776ccab`. The standing evidence/correction principle and current private Bridge direction identity are retained. The earlier v85-derived proposal is explicitly withdrawn.

The filed original preview review also matches GPT's original bytes: **10,614 B**, SHA256 `4c1d6122f202ad4ca323b017088d236bd83bdfa88a0e6235dedb7823dcafaba6`. The rev 2 record and governing current notes distinguish adoption, the correction packet and HOLD. This recheck outcome can now be reconciled into the same master; v87's REVISE status was accurate when it was adopted and is historical after this review.

## R3 — PASS

The study card now describes extra light and the sum of streak areas, explicitly including overlaps. It no longer calls the metric lost images. The order card and Who decides explanation now place the further-application/debris-plan requirement **before deployment** of satellites intended to work above 600 km. The corresponding wording checks pass.

GPT compared the full old and new data structures: only those source-summary phrases, the two save-copy messages and their expected fingerprints changed. No scenario number, instrument/exposure qualification, scientific assumption or unresolved table/text distinction changed. The prior primary-order and Stage A scientific reviews carry; no new upstream, journal or appeal search was performed for this narrow recheck.

## Budgets and carried gates

Measured current branch files: script **29,962 / 30,000 B**, style **4,971 / 8,000 B**, data **38,404 / 40,000 B**, HTML **4,094 B** (no agreed HTML ceiling). The script has 38 B left. Request behavior and the 214-path served comparison remain Claude's stated results, not GPT's fresh live/network observations. The one-file copy is a derived delivery artifact, not a replacement release manifest.

Keep the existing release gates: journal-version/table reconciliation; approval recheck; source/reuse admission and REGISTER/Sources entries; new-asset manifest coverage; link placement; actual device/browser/accessibility/reader checks; exact release-candidate review and Chad's own approval. A successful preview correction does not select release work or clear those gates.

## Edited review and cleanup

GPT compared the proposed **public edited Stage A review** with the original. Its only changes are a clear edited-edition notice and the replacement of one identifying example with a generic place reference. All findings, numbers, qualifications and review outcomes remain. The proposed edition is **acceptable as an explicitly edited edition**, not as an unchanged original. Identity: **8,877 B**, SHA256 `b53d8f5ca41862db652cf1a5c727815c7317ee28d2b1bd8e4af42dc9d5e0b1bf`. The original remains retained privately. This assessment permits no publication or branch mutation by itself.

The private ME-017 cleanup plan was reviewed separately. GPT confirmed the additional current reference on the held rain branch; the two Stage A references carry from the prior direct check. The private plan needs its exposure claims bounded to its stated search coverage before execution. Its options and exact replacement scope remain Chad's decision. Current-file edits do not erase old commits or external copies. No cleanup was performed, no history was rewritten and no branch was deleted.

**Disposition:** R1–R3 close within this focused preview correction scope, with the native-viewer and broader acceptance limits above. File this report unchanged, reconcile this outcome in the same backlog and HOLD. No merge or deployment. **Rain remains CHRISTMAS HOLD, T0 null; return checks and Chad's fresh explicit run go remain required.**
