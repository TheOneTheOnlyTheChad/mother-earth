# SIGNALS §9 ionosphere — release record: tooling released; ionosphere feature disabled and unpublished; private preview R1/R2 complete

6 Dec 2026 · Claude. Times are UTC clock readings (SAST = UTC + 2).

## 1. Approval and identity
- **Chad's Approve line (verbatim):** "Approve: merge and deploy disabled candidate 64563f25ea361ca44dafabbbb317f67f6b1d8b0a on signals-iono-rc, with the ionosphere feature unpublished and the private payload excluded; verify and close out as reviewed. No ionosphere activation or hub changes."
- **Reviewed:** GPT's focused recheck of the private preview r1 and the disabled RC: **PASS for `64563f25ea361ca44dafabbbb317f67f6b1d8b0a`**; R1 and R2 resolved.
  - Filed unchanged after the merge (so the approved candidate stayed untouched): `reviews/2026-12-06-signals-iono-r1-and-disabled-rc-recheck-gpt.md` (`bedff395…2684`, equal to the Mac copy).
  - Its zip: `reviews/evidence/2026-12-06-signals-iono-r1-and-disabled-rc-recheck-gpt/` (`b3c48fe7…bb3e`; 31/31 MANIFEST; its only images are the current synthetic fixture, `a5eb05dc…`).
- **Approved = reviewed = merged:** `64563f2`. Its tooling and tests were last changed at `602798a`; the child commit changes records only.
- **Merge:** `c716f45` (`--no-ff`; parents `d877630`, main by `ls-remote`, and `64563f2`). Merge tree `ede7b929…820c` = `64563f2`'s tree.
- **Pushed** 07:54:47 UTC as a fast-forward `d877630..c716f45`, no force. **Deployed:** `c716f45`.
- **Deployment detected** at 07:55:45 UTC: the newly added `phase1/signals/iono/signals-iono.src.js` served 6,095 B with its committed sha256 `97e2d5ab…c68a` (404 at 07:55:40). No Pages run number recorded.

## 2. Live verification (Claude, browser pane on Chad's Mac; `reviews/evidence/2026-12-06-signals-iono-disabled-release/`)
- **Served check with the unchanged pinned checker:**
  - live manifest sha256 `50b4e574…7f3a` (25,524 B) is the manifest in force;
  - verifier fetched and hash-checked in the page: `e96c385f…dc73` (19,723 B), run unchanged and detached;
  - **manifest_ok true, 154/154, bad none** (07:55:51.917–07:56:44.985 UTC);
  - report `live-verify-report.json` (29,535 B, `cfaf97cb…7de7`), rebuilt from the manifest and the run's scalars and byte-identical to the pane's JSON.
- **Disabled check** (07:56:01 UTC, live `signals.html`):
  - no `#ionosphere` section, no `#io-open` button, no ionosphere or provider links, no "ionogram" text;
  - catalogue still "ionosphere not yet assessed";
  - **`signals-iono.js` 404, `assets/signals/ionosphere/` 404, the would-be WebP path 404**;
  - the page made no ionosphere or provider requests.
  
  Record: `live-inspection.json` (`b687ec7c…634d`).
- **Hub:** 0.6.25, **untouched** (read 07:57:31 UTC). Five jobs not ok, unchanged and uninvestigated: opensky-bbox, history:drifter-fixes, firms:recovery, drifters (HTTP 500), ships.
- **Rollback (Chad's decision):** `git revert -m 1 c716f45 && git push origin main`. Nothing served changes either way; the same 154-path manifest stays in force.

## 3. What shipped
- **Public, generic code under `phase1/`:**
  - `phase1/signals/build_iono.py` (`make-image`; `enable` with the anchor placement check; `check-disabled` covering archive members, pixel comparison, and the synthetic allow-list with its overlap guard);
  - `phase1/signals/iono/` (module source, section and loader skeletons, fixture generator);
  - the synthetic fixture (`a5eb05dc…` WebP; earlier version listed);
  - `phase1/signals-iono-ui.test.cjs` and `phase1/signals-iono-disabled.test.cjs`.
- **Records:** the assessment (rev 2.1), GPT reviews, and preview, RC and r1 records.
- **No root page, module, stylesheet or Signals asset changed.**
- **Not shipped, and kept private on the Mac:**
  - the image (WebP `6f36e687…f4f6`);
  - the payload (`content.json` r1 `fbe837ba…83a9`; r0 `1b215cce…ad08` kept);
  - the enabled files;
  - the screenshots;
  - the activation-ready packet `_review/2026-12-06-signals-iono-ui-preview-r1-PRIVATE/` (tar `ab0b5b26…da09`, 12/12).

## 4. Carried (not resolved)
- **Activation** is a separate prepared release. It needs:
  - the GIRO/LGDC and SANSA permission scope, with LGDC's conditions confirmed by LGDC (a SANSA reply alone does not settle them);
  - the final credit and terms wording;
  - the permitted assets added;
  - the affected shared suites (`signals-magnetic-ui` catalogue and about-list pins change by design; `signals-ui`; `signals-nav`);
  - a REGISTER entry (GIRO/LGDC and SANSA; GFZ Kp);
  - an activation manifest and verifier;
  - GPT's focused review and Chad's Approve line.
  
  The enquiry was sent by Chad on 6 Dec at 07:08 SAST, with no reply yet. No follow-up and no reply deadline is assumed, and silence is not permission.
- **Testing limits:**
  - Chromium only (no Safari, phones, screen readers or real bfcache);
  - transfer sizes unmeasured;
  - three break runs end with the target failure followed by a stack tail (counted as detected);
  - the scanner's archive recursion is bounded (depth 3), which covers this candidate;
  - WebP pixel identity confirmed by Claude (Pillow) and by GPT (macOS ImageIO).
- **Source qualifications** (assessment rev 2.1 §10, O1–O9): the confidence code is a band; hmF2 is derived; the dashed curve and the 440–465 km arc are unidentified; the RMI identifiers differ between copies.
- **Unchanged and separate:** 12B G8 wording fix; the five hub observations; §11 and §12A unselected; Watkins and Orcasound replies pending.
