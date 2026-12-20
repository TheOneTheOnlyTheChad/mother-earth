# Mother Earth — Animals viewer exact-RC review

20 December 2026 · GPT independent review · **PASS — exact RC; owner release gates remain.**

**RC:** `289449623b4eb2233d18163d241ed58d58690d62` on `animals-viewer-rc`.

**Served candidate:** `7290e91935e1b90cc2d00c128a44780e4d78c1b0`, unchanged from the passing preview. **Main:** `00b9c778794133c601b0285830cae11fe61882a7`, unchanged.

The exact candidate passes technical review. No served change or further technical RC revision is requested. Production still requires Chad's own exact-candidate Approve line and completion or explicit deferral of the Animals device-smoke gate. At report time the device decision is pending; the preselected option in the clarification prompt is not a submitted answer or approval.

## Identity and approved scope

- Fresh remote checks confirm the RC and main above; **16 heads** (13 retained baseline heads and the three Animals branches). Retirement belongs to close-out after recovery checks, not this review.
- **14/14** packet checksums pass. Eleven payloads map byte-identically to exact-head committed files. The other three are the packet brief, a verified STATUS excerpt and a generated diff-stat: they are metadata, not complete committed-file copies. The nested evidence checksum list also passes **7/7**.
- All **214 manifest entries** match their file length, SHA256 and exact RC Git blob ID. Every served blob is identical to the passed preview, including the loader. Against Tides, only `animals.html` changes; `animals-viewer.js` and `.css` are added; nothing is removed. The other **211** in-force served files are unchanged.
- JS **10,879 B**, CSS **2,002 B**, HTML **+753 B** remain within Chad's accepted caps. Original modules, animal data, scientific text, other pages, hub and dependencies are unchanged.
- `docs/BACKLOG.md` matches the 61,801 B current master exactly. The earlier PASS filing was independently verified at `ead1bb75` and remains in this descendant. No deployment or production approval has been inferred from preparing this RC.

## Pins

| Item | Bytes / count | SHA256 |
|---|---|---|
| `reviews/evidence/2026-12-20-animals-viewer-rc-manifest.json` | 34,422 B; 214 paths | `3b8516442604d370636dd24cb58a38a9b788fadafe2af899837c36b87f674c68` |
| `reviews/evidence/2026-12-20-animals-viewer-rc-live-verify.js` | 26,428 B | `5da628ca4b2399bc9d39aa14cd69ef212f2eff93ca025a02b98d0998b6a87f2d` |
| Tides base manifest, still in force | 212 paths | `3be9fa9d64d70cf27ff1462748227426715a6c12caa376a8f63cb0dba6df6b1a` |

The new pins are candidates, not yet production pins. The Tides verifier remains `2538411e7940ed9184074e4666d30652ec9d3975efc89596a6309d9f46d22267`.

## Independent manifest and verifier checks

I enumerated the complete manifest policy from the exact Git tree: all base-manifest paths, all eligible root HTML/JS/CSS and every file in the tool's listed data directories. That inventory equals the 214 manifest paths; it does not merely assume the manifest contains every eligible file.

Constructed a clean **served-policy export**, not a full repository archive. All input bytes were verified against both the manifest and RC Git blob IDs. Unchanged inputs came from the local mirror and reviewed packet where identities matched; this avoided fetching unrelated repository archives.

- The unchanged trusted `release_manifest.mjs` reports **“equal: 214 paths; added 2, changed 1, removed 0.”**
- Regenerating the manifest and verifier with the exact candidate, note and base produces both pinned files **byte for byte**. No expected value was selected from a live response.
- Executed the exact pinned verifier, without changing its source, in Node VM with a committed-byte fetch shim. This is not a browser or HTTP-server run. It makes the expected 215 logical requests (manifest plus 214 files):
  - normal: **214/214, manifest true**;
  - each of the three served-file byte tampers: **213/214**, only that path fails;
  - manifest byte tamper: manifest false while the 214 original files remain valid;
  - HTTP 503 with otherwise matching file bytes: that file fails, proving status is not ignored;
  - restored input: **214/214, manifest true**.

Claude's separate local-browser/server verifier report is consistent: 214/214, three isolated file failures, manifest rejection and restoration. His report is attributed to that supplied run; the independent VM check does not claim to reproduce browser networking.

## Cache and integration evidence

Read the real-cache harness and audited the retained JSON/log evidence: **63/0 across exactly 18 scenarios**. No Playwright routes disable the HTTP cache; the local server uses `max-age=600`. The library is a local HTTPS fixture and fonts/GIBS are blocked, as disclosed. This is local Chromium cache evidence, not the Pages CDN or another browser.

Recomputed coherence from every saved state: each is wholly host-on or wholly released, with correct panel/reading placement, phone link, host-owned nodes/classes and tile count. The checks cover:

- fresh RC at three widths and a no-WebGL fallback;
- cached main by reload and new URL;
- fresh/cached `?design=full`, including cached host files;
- whole cached main HTML at the same URL until revalidation;
- negative control without the bootstrap and rollback with host files cached;
- missing CSS/JS, SRI-invalid JS or CSS, and stylesheet-only fallback;
- the existing journey switches reaching ready/replay in all applicable cases.

The released module URLs and bytes are unchanged, so reusing their cached copies is correct. New host URLs were not in the previous production page. Freshness, science and functional preview findings remain those of the passing preview; the **134/0** result and its limits are reused, not rerun here.

## Small records note, not a release blocker

RC §3 says “28 named breaks.” The evidence is **25 rev 1 break runs plus three rev 2 harness runs**, with reuse; the current suite has 26 distinct break names. Correct this wording in the next appropriate records update, preserving attribution. No additional served-file or test run is needed for that wording correction. The bootstrap's word “preview” is also only a comment and may remain to preserve the reviewed bytes.

## Release gate and after release

The Animals device-smoke choice remains Chad's. Real phone/touch/rotation, Safari/Firefox, a screen reader, physical wheel/trackpad and true browser zoom have not been tested. No Sun/Timeline/Tides deferral is silently inherited. Record Chad's actual completion/deferral, with deferred checks marked **untested, not passed**, in ME-014 and the release record. The pending clarification is not authorization to release.

Once that gate is resolved, Chad may issue his own Approve line naming this exact RC. GPT's PASS and any draft approval wording are not his approval. If a different head is proposed, establish the exact identity and changes before applying this review to it.

After an approved release, verify the merge's served tree equals this candidate, confirm Pages succeeds, then fetch/hash-check the pinned live verifier and run it unchanged on the site. Require **214/214 and `manifest_ok: true`**; preserve failures and retries honestly. Return the post-release packet for GPT. Keep the Tides 212-path pins as rollback baseline and `?design=full` as the existing fallback. No rollback deployment is authorized here.

## Limits and synchronization

Independent work: exact Git/hash/packet/manifest-policy/source audit, trusted-tool pin reproduction, exact-verifier VM controls and supplied-cache-state recomputation. No new native browser, live Pages, device, screen-reader, native bfcache, performance, provider-data or mail run. The 337-line private-material scan is Claude's scoped reported check, not a whole-history privacy clearance.

The single master now records exact-RC PASS with the device/owner approval gates open. Only its top status paragraphs and ME-046 change; every other queue row/spec is preserved. Production and the implementation mirror were not edited. Maintenance flags remain raise-only; no next programme is selected.
