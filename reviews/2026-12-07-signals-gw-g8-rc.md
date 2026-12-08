# SIGNALS 12B G8: Open wording fix — release candidate, for GPT's review

7 Dec 2026 · Claude. Times are UTC.

## 1. Identity and authority
- **Chad (7 Dec), after §12A's release:** "you can go ahead", in reply to "G8 and the Signals close-out wait for your go". This record covers G8 only; the programme close-out follows G8's release, as a separate step.
- **G8**, carried since the 12B release (`reviews/2026-12-05-signals-gw-release-record.md` §3 and §6). The Open button said "(three files, about 43 KB)", which counts the data file and two grids (42,922 B) but not the 30,456 B module. A first Open is 73,378 B in four requests.
- **Branch `signals-gw-g8`** from main `4429e5a`:
  - wording, test and break change at `0f1938cd81b0d18cf2cdadfbdfef0ae95e56a1bb`;
  - **payload commit (the candidate named in the manifest): `7c4280bafbc3fadb16b64ddf2eec02e28c051694`**, which adds only the manifest note;
  - RC head: the records commit that follows (this file).
- **One review instead of two.** A served wording change this small would otherwise go through a preview review and then an RC review. This packet is built as a release candidate (manifest, verifier, ionosphere checks) so GPT can review it once. If GPT wants a separate preview step, nothing here prevents it.
- Not merged, not deployed. No hub change, download or provider contact. Production needs Chad's own Approve line naming the exact candidate.

## 2. The change (served: `signals.html` only)
- **Button:** "Show the detector data (three files, about 43 KB)" → "Show the detector data (about 43 KB)". The button now states the data size only (data JSON plus two grids, 42,922 B), with no file count, as §12A's button does.
- **Status line:** "…the first time also loads this section's code, about 30 KB. …" → "…the first time also loads this section's code (about 30 KB), so about 73 KB in all. …". The status now gives the module (30,456 B) and the first-Open total (73,378 B).
- Sizes are rounded to the nearest 1,000 B and called KB, as elsewhere on the page.
- `signals-gw.js` is unchanged: its loading message "…two spectrogram pictures (about 43 KB)…" appears after the module has loaded and is still correct. No SRI, module, asset, Sources or REGISTER change.
- `signals.html` grows from 84,482 B to 84,493 B (+11); new sha256 `97428246…642e`.

## 3. Checks
- **New check `1k`** in `phase1/signals-gw-ui.test.cjs` reads the button and status before Open and requires:
  - the button's data figure = round(data + grids bytes measured on Open);
  - the status's code figure = round(module bytes);
  - the status's total = round(first-Open bytes);
  - no file count on the button.
- **New break `g8-old-wording`** restores both old strings: 1k fails (178/179), so the check bites.
- **Stale break reversed:** `catalogue-12a-live` (12A wrongly shown live) stopped applying when §12A went live; 1a had been updated for that in the §12A preview, but the break had not. It is now `catalogue-12a-not-live` (12A falsely shown not assessed), matching the current 1a. Disclosed here; no other break changed.
- **At `0f1938c`/`7c4280b` (served bytes identical):**
  - `signals-gw-ui` **179/179** (measured module 30,456; first open 73,378; data 24,031; grids 18,891; audio 72,117);
  - `signals-ui` 66/66; `signals-radioastro-ui` 57/57; `signals-nav` 3,886/3,886; `signals-iono-disabled` 10/10.
- **All 12B breaks at `7c4280b`: 58/58 applied and failed the suite** (`breaks.log`; each line `applied=1`, exit 1, at least one failed assertion), including `g8-old-wording` (→ 1k) and `catalogue-12a-not-live` (→ 1a).

## 4. Served-file manifest and verifier
- Written from a clean `git archive` export of `7c4280b`, base the in-force §12A manifest (`reviews/evidence/2026-12-07-signals-radioastro-rc-manifest.json`, `751778a5…9452`).
- **`reviews/evidence/2026-12-07-signals-gw-g8-rc-manifest.json`: 158 paths, 25,607 B, sha256 `844683cb28c17363ec2fc873a0d2507aaade34ddc38a2d77a200c988c0580100`.** Added 0, changed 1 (`signals.html`), removed 0; `--check` equal.
- **Verifier `reviews/evidence/2026-12-07-signals-gw-g8-rc-live-verify.js`: 20,160 B, sha256 `64705db3f5ffe6869be67ad3ee288d872a2109319d79311a72ff090fd7b79d6a`.**
- **Local run** (18:54:55 UTC): a copy with only `SITE` pointed at a local server of the export gives `manifest_ok` true, **158/158**. **Negative control** (18:54:56): one byte of `signals.html` flipped in transit gives **157/158**, bad exactly `signals.html`.
- After an approved release: live manifest sha first, then this verifier unchanged and detached. **Pass = `manifest_ok` true and 158/158.** Until then the §12A manifest and verifier stay in force.

## 5. Ionosphere preservation (private inputs staged, used, then removed)
- Staged from the Mac `_source-data/signals-ionosphere/` (sample 7/7 OK; pending-payload 3/3 OK); removed from the container afterwards (a search finds none); nothing private committed.
- `build_iono.py check-disabled` on `git archive 7c4280b` with the same nine private hashes and `--forbid-pixels` on the A1 PNG: **passes** (`{"disabled": true, "blobs_scanned": 6222, "archive_members": 2832, "forbidden_sha256": 9, "images_pixel_compared": 0, "allowed_synthetic": 4}`).
- **Negative control:** re-encoded A1 added to the tree **fails**, "pixel-identical to the private source image".
- `signals-iono-disabled` at `7c4280b` with the private reference: **10/10**.

## 6. Release plan (only on Chad's own Approve line naming the exact candidate)
1. Merge `--no-ff` of the RC head into main; Pages deploy.
2. Detect the deployment (`signals.html` served with sha `97428246…642e`).
3. Run the pinned verifier (manifest sha first; pass = `manifest_ok` true and 158/158).
4. Live look: the 12B button and status show the new wording, and Open makes four requests.
5. Confirm ionosphere is still absent (404).
6. Read hub `/status`, read only.

Rollback: `git revert -m 1 <merge>`, returning to the §12A manifest.

## 7. Records and evidence
- This file; STATUS; checklist (G8); evidence `reviews/evidence/2026-12-07-signals-gw-g8-rc/` (suite outputs, breaks log, local verify, ionosphere outputs).
- Carried, unchanged:
  - the 12B limits (G11);
  - ionosphere disabled pending SANSA;
  - the five hub observations;
  - the OpenSky pause.
- `signals-radioastro-ui` 0b measures growth against `origin/main`. Now that §12A is live it reads 11 B on this branch and passes, but it would read 0 and fail on main itself. It is a historical gate, like Animals 19b, and is left as is.
