# ME-004 / R6 XRS recheck — GPT review
22 December 2026 · PASS (bounded source identity and C28) · records wording revisions below

Exact branch: xrs-r6-recheck, 11a21eee40a49506cd2a41efde2ba722ebcc63bc.
Base/current remote main checked: e4eae4cb836d215b1728d3e2b74d745780e3809b.
No merge, deployment, public-C1 clearance or provider contact is authorized by this review.

## 1. Verdict and exact scope
Both fresh files on the Mac independently match the pinned body hashes and sizes. The new gate and C28 pass under an independent run. A separate end-to-end negative run returns failure as required. The dated R6 result is valid for the retrieved file bodies at the recorded acquisition times.

This does not establish completion, delay or non-occurrence of NOAA's announced 18 December re-release. Keep the pre-freeze source/version recheck explicit. No new source download is required just to record the result of this bounded check.

## 2. Direct file checks (GPT)
Read the actual files in the private fresh folder, not only receipt JSON:
- sci_xrsf-l2-avg1m_g18_d20251111_v2-2-2.nc: 300,960 B; SHA256 81394ea3cb5c88ab79408c4517e626ab33a6a885ab9cac660418e16d8f87050a.
- sci_xrsf-l2-flsum_g18_d20251111_v2-2-2.nc: 45,953 B; SHA256 cc36df6bb93f85f30cd31f94df111b630dc3ea0d11a1cb75d64800202411d47f.
- Total: 346,913 B. Both equal their retained originals and the pins in C1 assessment §13.

Inspected Claude's C28 fixture directly: 300,960 B, exactly one differing byte at offset 150,480 (0 to 1), SHA256 560f9b3a02ee375416112809d5c16bef07f7d19e1a441c8e2a115d2a4fa7469a.

Its filesystem mtime equals the prescribed archived HTTP Last-Modified value (16 November 2026, 07:51:01 UTC). That is NOT the retained Mac file's filesystem mtime, which reflects its December acquisition. Describe this distinction accurately. The script does not use time as an acceptance criterion.

## 3. Gate and C28 review/rerun
xrs_r6_gate.py SHA256 e0a4f67a599c692296e0e48b901d974d840e989b3dc5f2dfd39e62960fef8b94.
One body-hash comparison function serves both fresh-file checks and the C28 controls; sizes/times cannot make a changed body pass.

Executed this exact script against the actual private fresh and retained files, with fixture/output writes confined to GPT's own review workspace:
- Positive run: exit 0; both fresh bodies identical; C28 pass true.
- Changed-byte control: changed, same size, prescribed archived Last-Modified preserved on the local fixture.
- Retained-original control: identical.
- End-to-end negative run with the changed fixture in the fresh avg1m slot: exit 1; avg1m changed, flsum identical; C28 still passes; overall pass false.
- Independently checked before/after contents and filesystem mtimes of both fresh and both retained inputs: unchanged.

This validates the bounded local gate, not an HTTP acquisition pipeline, NetCDF decoding, scientific correctness or a hardened general-purpose file-writing tool. No code revision is needed for the tested invocation. GPT made no upstream request and did not repeat acquisition.

## 4. Commit, packet and receipt consistency
- One commit on the stated base, changing only six reviews/evidence paths. No served-file delta; all 214 served blob IDs equal main.
- All six packet files match the exact branch commit's blob IDs.
- All four listed SHA256SUMS entries pass.
- Original report SHA256: 249aaaa499f9944304b8b315f53d7f7c923add5a01a5edd93e40daa4c8a03503.
- Recorded receipts, file hashes and gate JSON are mutually consistent. HTTP 200/no-redirect/times and listing observations remain Claude's transcribed browser evidence, not GPT's independent network capture.
- Acquisition recorded: avg1m 07:07:36–07:07:39 UTC; flsum 07:07:44–07:07:45 UTC on 22 December (09:07 SAST).

## 5. Records wording to apply before records merge
### R1 — separate identity from the planned re-release
Accept §3's main limitation. Tighten statements derived only from listing dates:
- Do not add “no re-release visible” to REGISTER as if this establishes the re-release did not occur.
- Say instead: “The two specified GOES-18 v2-2-2 bodies retrieved on 22 December 2026 were byte-identical to the retained pins. Whether NOAA's previously announced 18 December re-release occurred, completed, affected these files or left their contents unchanged remains unverified.”
- If keeping the listing observation, attribute it as Claude's contextual listing read; it is not a version-completion or unchanged-content proof.
- The ReadMe was not freshly read and no later version was scientifically assessed. Preserve those limits.

### R2 — retain the pre-freeze requirement; it already exists
REGISTER's GOES-R XRS entry already says: before any release freeze or rebuild, recheck server bytes and data version for the three registered files, then yearly. That is an existing maintenance requirement, not a new optional control invented by this review.

Recommended disposition:
- Record the 22 December R6/C28 check as passed for the two GOES-18 bodies at retrieval.
- Keep an explicit repeat/current source-version check before freezing any C1 RC. If a future source change is found, stop at preview and bring the separate §10 data decision to Chad.
- Do not create a daily/weekly schedule or arbitrary freshness period. No additional acquisition is commissioned now.
- GOES-19 was outside this two-file go. Its source check remains last recorded 3 December; do not change the all-three-files “last checked” date to 22 December.
- A future full REGISTER maintenance check must respect its three-file scope and receive the appropriate bounded go.

Suggested ME-004 text:
“Public remains blocked. Two GOES-18 XRS source bodies rechecked 22 December 2026, R6/C28 PASS; byte-identical to retained pins at 07:07 UTC. Completion of NOAA's announced re-release is unverified. Repeat the source-body/version check before any C1 RC freeze; existing REGISTER cadence remains. NOAA/NCEI answer (D4), public RC, GPT review and Chad's exact-candidate approval remain outstanding.”

Suggested ME-020:
Replace the expired one-off 18 December reminder with the dated R6 result and the triggered pre-C1-freeze/rebuild requirement under ME-004. Retain all unrelated dates unchanged. Do not erase the future source check by simply dropping the XRS line.

Suggested REGISTER update:
Add a two-file-specific dated result and link to this record, preserving the older three-file check and GOES-19 date. The two acquisition intervals above are more precise than implying a single acquisition instant.

START-HERE:
Record the bounded result and keep BOTH the pre-freeze source check and D4/public-RC/review/owner approval gates explicit. Do not label C1 cleared.

## 6. Next
File this review/evidence unchanged; apply these records qualifications and adopt the same refreshed GPT master backlog. Return the revised records head with served identity maintained, then HOLD. No merge, deployment, source replacement, derivative rebuild, repinning, extra download or provider contact on this review alone.

C1 public and its private Worker/R2/Access protections remain unchanged. Other programmes and deferred device checks are untouched. Raw NetCDF bodies and C28 binary fixtures remain private and are not included in this evidence zip or Git.

## Evidence
XRS-R6-RECHECK-REVIEW-EVIDENCE-2026-12-22.zip includes this report, GPT's actual file verification, full independent positive/negative result JSON, the independent rerun harness, commit/receipt checks and the inspected packet. Every other ZIP member is covered by SHA256SUMS.

