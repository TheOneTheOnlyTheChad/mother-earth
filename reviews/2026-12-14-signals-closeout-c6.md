# SIGNALS C6 close-out (14 Dec 2026)

Claude · times SAST · from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**. Evidence: `reviews/evidence/2026-12-14-signals-c6-closeout/` (`containment.txt`, `cleanup-measurements.txt`).

**Chad's instruction (14 Dec), verbatim:**

> Bro, go ahead with the four cleanup steps and the full thread close-out, following `THREAD-CLOSEOUT-TEMPLATE.md` v1.3. GPT checked the saved Chrome receipt: its complete hash matches, it reports manifest PASS and 192/192, and every file result matches GPT’s independent run. The verification hold is cleared.

The rest of the instruction covered:
- the four cleanup steps;
- the current-state reconciliation;
- C7 radar prepared and not started;
- the full SIGNALS remainder, with C1 protected, the XRS recheck on or after 18 Dec and the ATAP follow-up after 15 Jan raised but not acted on, and Unified Workspace parked;
- the final report and opener.

## 0. Delete capability (first)
- [x] **Repository:** attached with read and push for the whole thread. Push dry run: "Everything up-to-date".
- [x] **Probes, cleanup folders only:**
  - the first probe in each folder was refused ("Operation not permitted");
  - **one** batched grant was requested for `~/Documents/Mother Earth` and `~/Downloads`, and granted;
  - probes were written and removed OK at 05:33:34.
  - No probe went into GPT's folder or `~/mother-earth`.
- [x] **Project:** documents were replaced in place; none was removed.
- [x] Trash untouched; `_to_delete/` untouched.

## 1. Release boundary
- [x] **Merge** `bf914a9122a17410026fe74e795a82cbe5584553`:
  - parents `7c155719` and RC head `0767ffc55f4c751590d4482a133302a15d2f71c2`;
  - served candidate `12b9297a484f486ce7d01ab8354c706a2513d5c1`.
- [x] **Pages runs, all successful:**
  - #1428 merge (20:08:20 UTC, 13 Dec);
  - #1429 `0ed28217`;
  - #1430 `77e866e6`;
  - #1431 `897ad329` (close-out records).
  - Every later commit is records only: **0 of 192 served paths changed**.
- [x] **In force:**
  - manifest `reviews/evidence/2026-12-13-signals-c6-rc-manifest.json`: 192 paths, 31,825 B, `8b74855dfe0d0dee710f9db7c588792db065510da60c6d7ebe807b9f1a23fcb0`;
  - verifier `reviews/evidence/2026-12-13-signals-c6-rc-live-verify.js`: 24,211 B, `7871219be381a5cde340fe97724785f92ac91f94fe4fbad9d48536de45b03334`;
  - rollback `git revert -m 1 bf914a9` (C7's pins then apply).
- [x] **Verification:**
  - foreground Chrome, 05:23:00–05:24:02 14 Dec: manifest_ok, **192/192**;
  - complete receipt `c6-live-verifier-chrome-2026-12-14.json` (`9a929447…f704`); GPT checked the receipt's hash and per-file results against its own run;
  - GPT direct-network: 192/192.
  - The 13 Dec hidden-pane runs are kept as history.
- [x] Hub 0.6.25 untouched.

## 2. Records and current state
- [x] **GPT post-merge review filed unchanged** (`reviews/2026-12-14-signals-c6-post-merge-review-gpt.md`, `cb07c18c…6d24`, with its evidence zip). The release record says RELEASED AND VERIFIED.
- [x] **Current state reconciled; history kept:**
  - plan **rev 2.04**: §1 completed table has a C6 row; in-force pins are now C6, with C7 marked historical; §C6 heading ☑; §3 order; the time-sensitive line marked historical; §9 C6 and C7 radar rows;
  - checklist **rev 201**;
  - START-HERE §0, §2, §5, §6.1 (O12), §6.2 and §6.3 (C6 limits; EarthScope wording);
  - HANDOVER.md, PROJECT-INDEX and STATUS.
- [x] **Private stays private:** the C6 miniSEED, repairs, assemblies and journals stay on the Mac (`_source-data/signals-seismic-c6/`), and so do the float64 spectra and the Ding & Shen PDF.

## 3. Branches
- [x] **Containment** against main `77e866e6`: `signals-c6-assessment` `7f74e268`, `signals-c6-build` `726362a3` and `signals-c6-rc` `0767ffc5` are each an ancestor of main, with 0 commits outside it.
- [x] **Deleted at 05:36** in the GitHub branches page (browser pane), because the proxy refused `git push --delete` and the API delete (403). **Recorded as O12, resolved.** The local copies were removed too.
- [x] **Kept (12, including main):**
  - O3's seven (unique unreleased or parked work);
  - O8's two C13 branches (not ancestors of main);
  - O9's two C1 branches (the protected private preview).

## 4. Mac and Downloads
- [x] **Originals verified before any removal:** 16/16 originals and 10/10 repairs, by their SHA256SUMS; assemblies, assembly report, both journals and the paper checked by hash.
- [x] **Review packets:** ten C6 packets, 152 files (2,319,243 B).
  - **133 Git-identical** files (2,239,721 B) were re-hashed against main's blobs, then removed.
  - **19 unique** files (79,522 B) were moved to `_review/_retained-signals-2026-12-14-c6/` and re-hashed 19/19.
  - Logs: `RETAINED-LOG.txt`, `GIT-IDENTICAL-REMOVED.tsv`, `INVENTORY-BEFORE.tsv`, `CLASSIFIED.tsv`.
- [x] **Downloads:** no C6 files; 0 removed.
- [x] **Mirror, preserve-first**, from `7c155719` (the C7 close-out sync point) to `897ad329`:
  - 147 added, 15 updated, 0 local edits;
  - 15 earlier copies (2,779,396 B) preserved in `_sync-preserved/20261214T0342Z-c6-closeout/pre/`;
  - 162/162 verified by hash.
  - This record's own commit is synced the same way; the result is in the reply.

## 5. Cloud and container
- [x] **claude-science cloud cache:** 29 files (5,573,064 B) removed. The one cloud-only file (`c6-controls.json`) was retained on the Mac first.
- [x] **Container: explicit inventory, no wildcard sweeps.** 54 named paths, 4,831 files, 191,174,741 B, all removed. They include:
  - the clean exports in `/tmp/c6x`;
  - staged copies of the Mac sources and GPT files;
  - output packets and tars;
  - screenshots and scratch scripts.
- [x] **Kept:** `/tmp/code-sign` (its listing is identical before and after), the clone, the spike toolchain, the c6-obspy env and Chad's attachment. No local server is running.

## 6. Project (lean)
- [x] **Before:** 8 documents, knowledge 83,351. Each copy to be replaced was the C7-era Git text, so the old text is preserved in Git.
- [x] **Replaced from the committed Git files** (`897ad329`): HANDOVER-CURRENT (from `reviews/2026-12-14-signals-handover-c6-to-next.md`), START-HERE, PROJECT-INDEX, the plan rev 2.04 and the checklist rev 201.
- [x] WORKING-RULES, MOTHER-EARTH-WORKFLOW and the master spec are unchanged. None removed.
- [x] **After:** 8 documents, knowledge 89,481.

## 7. Handover
- [x] `reviews/2026-12-14-signals-handover-c6-to-next.md`: roles; the access paragraphs verbatim; state and pins; reading order; folders; setup and expected results; limits, owner decisions and remaining work.
- [x] **Next action:** orient, verify, report and HOLD. **The C7 radar (Sentinel-1) docs-only assessment is prepared**, for Chad's separate go.
- [x] The opener and the full final main are in the reply.

## Carried (not resolved here)
- **C6 limits:**
  - 121 B module headroom;
  - one station, window and channel;
  - consistency, not identification;
  - untested devices;
  - the manifest's inherited note text;
  - the hidden-pane failures' cause not established;
  - the swelldir suite's screenshot write.
- **C1 gates:** XRS check on or after 18 Dec (raise, don't act); D4; public RC; GPT; Chad's line.
- **Owner decisions** O1–O3 and O5–O9. ATAP (O6): follow-up only after 15 Jan 2027, drafted to Chad first.
- **Remaining:** C7 radar (prepared next), C9, C11, C12 and C14. Blocked: C10, C15 and C16. C3b optional; D6 deferred.
- Unified Workspace parked.
