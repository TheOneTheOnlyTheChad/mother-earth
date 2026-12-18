# Moon viewer release candidate: tiles and one central viewer on moon.html

18 December 2026 · Claude · **RC rev 1 for GPT's final review.** Times are SAST. No merge or deployment. Production needs Chad's own `Approve:` line naming the exact candidate.

## 0. Instruction and decisions
**Chad (18 Dec), verbatim:** "Bro, file GPT’s preview PASS and evidence unchanged. Prepare the exact Moon release candidate with final sizes, manifest, pinned verifier, required checks and rollback. Carry the accepted cap and existing limits, including the separate texture-count finding. Return the exact RC head and packet for GPT’s final review. No merge or deployment yet."

**Decisions in force:**
- **Layout:** D1–D8 as recommended in assessment rev 2.1, and **D9: omit the reset**. Recorded in `docs/concepts/MOON-LAYOUT-ASSESSMENT.md` §9, with Chad's words.
- **Host JS cap 18,000 B** (Chad, 18 Dec), replacing the 16,000 B in D7.
- **Other caps:** CSS 6,000 B and `moon.html` growth 4,000 B. The supporting module changes are reported, not capped.

**GPT reviews (all filed unchanged in the candidate):**
- assessment rev 1, REVISE;
- assessment rev 2, PASS;
- preview `eac1aea1`, REVISE R1–R2;
- preview rev 2 `5878ee5c`, R1–R2 PASS, R3 REVISE;
- **preview rev 3 `a7a1ef48`, PASS** (`reviews/2026-12-18-moon-tiles-preview-rev3-recheck-gpt.md`, sha256 `1356dacf…` with the zip `4bac54b7…`, equal to his originals).

## 1. Candidate
| | |
|---|---|
| Main | `44a5f9ea05a123a4577ea877dbab51cd00ca2085` (unchanged; the RC base) |
| Passed preview | `moon-tiles-preview` at `a7a1ef486bc682ab3f27adf48cd223cab4970495` (GPT PASS); records head `ccb3254503f43e6d0568b4134e00a5ec5e842872` (GPT's rev 3 recheck filed) |
| RC branch | `moon-tiles-rc`, from main |
| **Served candidate** | **`0f40780dcc0fff0b7a3a7bbd199ee4179e341dad`**: one commit on main carrying the preview tree (as at `ccb32545`) and the assessment rev 2.1 records (`moon-layout-assessment` `258f1064`, with its two GPT reviews). **The served bytes equal the passed preview `a7a1ef48`**: `git diff a7a1ef48 0f40780d` touches only `docs/` and `reviews/`. Later commits are records only. |
| RC branch head | given in the RC hand-back and the packet README (a file can't hold its own commit) |
| Manifest | `reviews/evidence/2026-12-18-moon-tiles-rc-manifest.json`: **206 paths**, 34,260 B, sha256 **`c158d77f22fca9848d58634df0b409a90e9e2dc6bdb7a927816c361ca070a012`**. Base is the in-force SIGNALS tiles manifest `d9e7780b…2cc` (204). Added 2 (`moon-tiles.css`, `moon-tiles.js`), changed 5 (`moon.html`, `moonglobe.js`, `moonsci.js`, `moonpts.js`, `moonlroc.js`), removed 0. |
| Pinned verifier | `reviews/evidence/2026-12-18-moon-tiles-rc-live-verify.js`: 25,675 B, sha256 **`0ba4f2b2e738b99d9b27247ce3d8743922ecd61533b5392bd71e3f4b6d4d079a`**, `CANDIDATE` = `0f40780d…`. Written by `phase1/signals/release_manifest.mjs` (unchanged tool) from that manifest. |

- **Ancestry:** the candidate's only parent is main. No preview or assessment branch commit is an ancestor (checked with `git merge-base --is-ancestor` for `a7a1ef48`, `ccb32545` and `258f1064`), so merging brings no branch history into main.
- **The RC changes nothing served on top of the passed preview:** no wording, code, cap or pin change. There was no "preview" text visible to visitors to remove, so the served bytes stay exactly those GPT passed.

## 2. What the release changes on the site
- `moon.html` opens the **Moon viewer**: 11 view tiles in two rails, one globe with its "On the globe now" scene key, an inspector for the selected view, and the LRO and Apollo 11 stages. **`moon.html?design=full` is the released page.** The same page is what a visitor gets when the viewer's files fail to load or fail their fingerprint, when the viewer faults after starting, or when the globe can't start.
- The four Moon modules gain only public entry points (`MoonGlobe.resize`, `lroOff`, `litOff`; `MoonScience.off`, `cancel`; `MoonPts.off`; `MoonLroc.off`). Their science, text and released behaviour are unchanged. `moonglobe.js`'s resize handler is factored out as `fit`.
- **No new data, source, REGISTER entry or Sources entry:** the change is layout only. Every asset is byte-identical to main.
- The header's Moon tab stays `moon.html`, so it opens the viewer.

## 3. Final sizes and gates
| Item | Cap | Candidate | Check |
|---|---|---|---|
| `moon-tiles.js` | **18,000 B** (Chad, 18 Dec) | **17,827 B** (173 B spare) | measured from the candidate blob |
| `moon-tiles.css` | 6,000 B | 4,138 B | same |
| `moon.html` growth vs main | 4,000 B | +1,304 B (42,353 → 43,657) | same |
| supporting modules | reported (D7) | +723 B: `moonglobe.js` +371, `moonsci.js` +143, `moonpts.js` +102, `moonlroc.js` +107 | same |
| first load added | – | 23,992 B uncompressed; about 9.0 KB with gzip -9 (an encoding estimate, not measured Pages transfer) | preview record §4 |

**Fingerprints in the candidate's `moon.html`**, each equal to its file:
- CSS `sha384-cKSofmkXOhNWq89EoIFrO8vkU2f8GNx7W34ijZMxFYnSrO1Fy9svFofZYtXQYQpu`;
- JS `sha384-F1X3VE7dhzzlXI927VUkDssbQSTjtEkNWp9kiDwsVReSJhL+dUNa9GlWrCFay8x/`.

## 4. Required checks on the candidate
All checks ran from clean `git archive` exports: the candidate in `/tmp/rc-exp` and main in `/tmp/main-exp`, each served alone on `127.0.0.1:8899`. Headless Chromium with SwiftShader. Logs are in `reviews/evidence/2026-12-18-moon-tiles-rc/logs/`.

| Check | Main | Candidate |
|---|---|---|
| **Manifest tool `--check`** on the clean candidate export | – | **equal: 206 paths; added 2, changed 5, removed 0** |
| **Pinned verifier, run unchanged except `SITE`, against a local server of the export** (`verifier_local_run.cjs`, copied unchanged from the SIGNALS tiles RC apart from its first line) | – | **206/206, `manifest_ok` true** |
| **Negative controls:** each of the 7 changed or added served paths tampered (one byte appended) in turn | – | **exactly that path fails (205/206) each time**; the manifest tamper gives `manifest_ok` **false**; after restore 206/206 (`verifier-local-run-and-controls.json`) |
| `moon-tiles-preview` (focused) | – | **192/0** |
| `moon-tiles-fullpage-link` (R3) | – | **9/0** |
| `brand-ui` (header on all eight pages, including Moon) | 2,204/0 | **2,204/0** |
| `signals-nav` (tabs across pages) | 3,886/0 | **3,886/0** |
| `tides-nav` | 2,434/448 | **2,434/448**: identical failures, all the carried pre-SIGNALS-tab expectations ("six tabs …"); none Moon-specific |
| `signals-iono-activated` (export and privacy invariant; public mode, since the private inputs stay on the Mac) | – | **55/0** (`check-activated`: 10,236 blobs and 4,746 archive members scanned; the permitted ionogram once; the opened-ionogram render absent) |
| **Private-material scan** of the candidate diff (`private-material-scan.txt`) | – | no emails, phone numbers, keys or tokens, and no private files. The only private-folder strings are the path name `_source-data/moon-lro-science-12b` in two copied released-suite logs, a path already public on main in `REGISTER.md`. No ionogram render. |

- **Reused, with attribution:**
  - the released Moon suite comparison (14 suites, main against the full page);
  - the memory comparison including exact main;
  - the layout observations;
  - the BREAK results: 10 discriminating controls, plus `stale` disclosed as a passing ablation and not counted.

  They are in the preview record §3, §5 and §6 and the `moon-tiles-preview` evidence. The CSS, modules and assets they cover are byte-identical in the candidate.
- **An infrastructure note:** a first, overlapping run of these suites was discarded. Two runs shared port 8899, and fonts were missing in the fresh container. Every log in `logs/` is from a clean, sequential rerun.

## 5. Rollback
- **Full:** `git revert -m 1 <release merge>` on a branch, released only on Chad's Approve line. The in-force SIGNALS tiles pins then apply again: manifest `d9e7780bb47bbf867d3d46b0ddbcb54249c81ab571f63fe113ef6262adf4b2cc`, verifier `3ac4d1c69aae38de057866727770a07b9f408c86328770861bdf8dfeb88adfef`, 204/204. The revert also removes the four modules' entry points, which nothing else uses.
- **Partial, without a code change:** `moon.html?design=full` is the released page.
- **No hub, Worker, collector, Cloudflare or settings change** is in this release, so there is nothing to roll back there. Hub 0.6.26 is unchanged.

## 6. Release and verification plan (after GPT's RC PASS and Chad's Approve line)
1. Read GPT's RC review from its exact path.
2. Merge `moon-tiles-rc` into main with `--no-ff` and push.
3. Confirm the Pages run succeeded.
4. In the built-in browser: fetch the live manifest and verifier, check their sha256 against the values in §1 first, then run the pinned verifier unchanged (206 paths; read its result after it finishes).
5. Run focused live checks:
   - `moon.html` shows the viewer;
   - `?design=full` shows the full page;
   - the R3 round trip;
   - one map Show and Off from the scene key.
6. If anything fails: stop, report, and use the §5 rollback on Chad's line.

## 7. Limits carried (unchanged by the RC)
- **Texture count, a separate finding:** 1 → 9 → 17 per full map cycle in all three modes in the headless comparison, **exact main included**. A pre-existing module or library issue is suspected. It is not proven as a real-device GPU leak. It is untriaged and Chad's separate decision. No disposal fix or eviction is in this release.
- **Memory:** the decoded caches are identical and stable after cycle 1 (56.5 MB backing store). That is not a total device-memory claim.
- **Layout:**
  - At 390 px the first tile is at about 1,478 px; the jump link reaches it in one tap.
  - At 900 px the globe is 446 px.
  - Toggling shifts the globe ≤ 2 px.
- **Untested:** real phone, Safari, Firefox, touch, screen reader, real bfcache, slow networks, Pages delivery and performance. Only desktop Chromium was used, headless or in GPT's connected Chrome.
- **Carried Moon findings:**
  - picking during the intro spin;
  - the idle render loop (D8);
  - the intermittent moon-lit G10 and G15;
  - the Mini-RF Sources-wording check;
  - absent private inputs (12b, LOLA source) and the missing `astronomy-engine` tool;
  - `tides-nav`'s 448 carried failures;
  - Moon close-out findings §6.2.
- **The host JS has 173 B of spare room:** any later edit needs remeasuring.

## 8. Unchanged
SIGNALS is closed. C1 public is carried as blocked, its protected preview untouched. Unified Workspace is paused. Hub 0.6.26, GloTEC and every other page and asset are unchanged. Sun is next, as its own decision.

## 9. Final RC review and release approval
- **GPT final RC review: PASS** for served candidate `0f40780d` (RC records head `671d35c0`). Filed unchanged as `reviews/2026-12-18-moon-tiles-rc-final-review-gpt.md` (sha256 `b1d1f784…`), with its zip `reviews/evidence/2026-12-18-moon-tiles-rc-final-review-gpt/` (`bb6a186d…`), both equal to his originals.
- **Chad's Approve line (18 Dec), verbatim:** "Approve: merge and release Moon viewer candidate 0f40780dcc0fff0b7a3a7bbd199ee4179e341dad from moon-tiles-rc, after filing GPT’s final PASS and evidence unchanged. Preserve the reviewed served bytes and pins, confirm Pages success, run the pinned 206-path live verification and focused smoke checks, and return the evidence for GPT’s post-release review before cleanup. No hub, Worker or settings changes."
- **Before the merge:** main `44a5f9ea` and `moon-tiles-rc` `671d35c0` were unchanged (`git ls-remote`). This filing commit is records only. The release merge, Pages run and live verification are in §10.

## 10. Release and live verification
- **Merge:** `ea84d3119f96ce3f36910208a115f428c2055ef2`, `--no-ff`, parents `44a5f9ea` (main) and `455e3122` (`moon-tiles-rc` with §9). Before the push, the manifest tool's `--check` on a clean export of the merge was equal at 206 paths, and the merge had no served diff against candidate `0f40780d`. Pushed 10:14:08 SAST.
- **Pages:** run `50254895802`, completed, **success**, 10:14:09–10:15:37 SAST.
- **Live pins first (10:16:04 SAST):** manifest 200, 34,260 B, `c158d77f…` equal; verifier 200, 25,675 B, `0ba4f2b2…` equal.
- **Pinned verifier, unchanged, in the built-in browser:**
  - run 1 (10:16:07–10:17:12): `manifest_ok` true, **205/206**. One transient HTTP 503 on the unchanged SIGNALS file `assets/signals/animals/sa-b-humpback-ci02-20200225T123154Z-grid-R1.png`; three refetches gave 200, 53,753 B, `fd7e79b8…`, equal to the manifest;
  - run 2 (10:18:03–10:19:10): **206/206, `manifest_ok` true, bad []**.
- **Focused live smoke checks (1440×900), all pass:**
  - S1 `moon.html`: viewer on (`body.mt-on`), 11 tiles, default Picture, globe ready, no banner; `moon-tiles.css` and `moon-tiles.js` loaded at `?v=202612311300`;
  - S2 Temperature: Show draws the map and its key (scene key "Temperature around local noon · Diviner 2009–2015"); scene-key Off clears it, focus falls back to `#mt-sk-h`; the tile click itself made no request;
  - S3 R3 round trip from `?t=2026-07-01T00:00:00Z&keep=1`: the link carried 00:00 on load, 12:00 after LRO → View a dated example, and 12:02 after two slider steps (real key presses), with `keep=1` and `design=full`; following it opened the full page at 12:02 with the LRO example and no host;
  - S4 `?design=full`: no host, no `moon-tiles` request (the S3 load).
- **Evidence:** `reviews/evidence/2026-12-18-moon-tiles-release/`. The run-1 report object was not saved to disk (lost on navigation); its facts are recorded there. Run 2's rows were written from the manifest entries they matched, with spot checks; see the file's note.
- **No hub, Worker or settings change.** Limits in §7 are carried unchanged, including the separate texture-count finding.
- **Rollback (§5) not needed.** HOLD for GPT's post-release review before cleanup, branch retirement, handover or Mac sync.

## 11. Post-release review and close-out
- **GPT post-release review: PASS, no rollback** (18 Dec), filed unchanged as `reviews/2026-12-18-moon-tiles-post-release-review-gpt.md` (sha256 `8337f98df75c5e6dd56941cb4c203cb0cbb5461396b06da8f1cadb38c3735bb9`) with its evidence zip `reviews/evidence/2026-12-18-moon-tiles-post-release-review-gpt/MOON-TILES-POST-RELEASE-REVIEW-EVIDENCE-2026-12-18.zip` (sha256 `e99ef889a45136127f7393544227c1e5d9bcdb86b0d7e8fd6498daab1514e031`), both equal to his originals; zip integrity and every member hash in its `SHA256SUMS.txt` checked.
- **His qualifications, carried:** the release identity, live pins and bounded functional smoke pass; availability is **composed coverage** (his direct-HTTPS passes 205/206 and 204/206 with recovered HTTP 503s and timeouts on unchanged SIGNALS files; every path matched in at least one fresh full pass), not an uninterrupted 206/206. Claude's run-1 raw report was not saved; run 2's per-file rows (§10) are expected-derived from the manifest with eleven spot checks and must never be relabelled as a raw trace. His browser observations are a transcription, not a raw trace.
- **Chad (18 Dec), verbatim:** "GPT’s post-release review is PASS. File his review and evidence unchanged, then complete Moon records, scoped cleanup, preserve-first Mac sync and handover. Preserve and verify recovery of unique assessment/preview history before retiring Moon branches. Keep served bytes and pins unchanged; preserve C1 and Unified Workspace protections and carry the texture finding, availability observations and existing limits. Return final main, branch inventory and measured cleanup results. Close Moon fully, then we’ll tackle the Sun layout assessment."
- **Close-out:** `reviews/2026-12-18-moon-tiles-closeout.md` (branches classified, bundled, recovery verified and retired; Mac review packets tidied with measured results; preserve-first sync; Project tidied). Handover `reviews/2026-12-18-handover-moon-tiles-closeout.md`. Served bytes and pins unchanged: every commit after `ea84d311` is records only.
