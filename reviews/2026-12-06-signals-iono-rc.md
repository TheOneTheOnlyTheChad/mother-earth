# SIGNALS §9 ionosphere — DISABLED release candidate `signals-iono-rc`: tooling prepared; ionosphere feature disabled and unpublished

6 Dec 2026 · Claude · for Chad's exact-candidate Approve line. Times are UTC clock readings.

## 1. What this candidate is
- **Tooling prepared; ionosphere feature disabled and unpublished.** The candidate adds generic build tooling, a synthetic test fixture, tests and records.
- **It changes no served page, module, stylesheet or Signals asset.** The real-image experience is **not** live, is not in this candidate, and stays private on Chad's Mac until activation.
- **Branch:** `signals-iono-rc`, cut from the GPT-reviewed preview records head `38ee80e` (code and tests `b0b9af5`). The candidate head is the records-only commit on top of `3984a5c`; its hash is given in chat and in STATUS with this commit.
- **GPT's preview review** (`38ee80e`): **PASS for preparation of the disabled RC**; REVISE the private enabled preview before activation (R1 label targeting; R2 evidence wording). Filed unchanged: `reviews/2026-12-06-signals-iono-ui-preview-review-gpt.md` (`87dec5bd…e9e0`) and its zip (`888a16e2…23e0`; 25/25 MANIFEST; its only images are the committed synthetic fixture, so no private bytes).
- **Changes since the reviewed preview, made for GPT's three RC checks:**
  1. **Complete inventory, archives included.** `build_iono.py check-disabled` now walks every file **and every member of zip and tar archives, nested ones included**. It fails on:
     - any forbidden sha256 (the A1/A2/A3 source PNGs, the pending WebP, the pending `content.json`, the three retained lists);
     - payload-shaped content (`me-signals-iono-1`) other than the committed synthetic fixture's bytes;
     - any image with an ionosphere name other than the fixture's bytes;
     - with `--forbid-pixels <private A1>`, any same-size image anywhere whose pixels equal the private source, so re-encodings are caught;
     - an unreadable archive, which fails rather than being skipped.
     
     The served-UI and root-file text checks are unchanged. The **module source and templates are unchanged** since `b0b9af5`.
  2. **New controls** in `phase1/signals-iono-disabled.test.cjs`:
     - **0b:** an image re-encoded as PNG inside a zip, caught by the pixel comparison;
     - **0c:** payload-shaped content inside a tar, caught;
     - **0a:** optionally runs with the private pixel reference when `SIGNALS_IONO_SRC` is given (local only).

## 2. Verification at `3984a5c` (the tooling and tests in this candidate; the records commit changes only records)
| Check | Result |
|---|---|
| `check-disabled` on `git archive 3984a5c` with 7 forbidden hashes **and the private A1 pixel reference** | **passes**: 5,880 blobs scanned, 2,597 of them archive members; no image matched the reference (no same-size image other than the allowed synthetic fixture) |
| `signals-iono-disabled` at `3984a5c` | **10/10** without the private reference; **10/10** with it. Zero requests to the module, asset folder or provider hosts on `index.html`, `signals.html` and `sources.html` (magnetic section opened); no ionosphere section, button, "ionogram" text or link; catalogue still "ionosphere not yet assessed"; module and asset paths 404; controls 0b, 0c, 2a, 2b and 2c all bite |
| `signals-iono-ui` (synthetic) at `3984a5c` | **34/34** (rerun because its checks 0f and 0g call the changed checker) |
| Break controls | **reused from `b0b9af5`** (11/11; the module and templates are byte-identical, testing rule). Two of those runs end with the target failure followed by a stack tail rather than a completed total; they count as detected, as GPT noted. |
| Served comparison: `release_manifest.mjs --check` on `git archive 3984a5c` against `reviews/evidence/2026-12-05-signals-gw-rc-manifest.json` | **equal, 154 paths** (sha256 `50b4e574…7f3a`, unchanged) |
| Files changed against main `d877630` | only under `phase1/` (tooling, fixture, tests), `reviews/`, `docs/` and `STATUS.md`. No root HTML, JS or CSS and no `assets/` change |
| Shared Signals and Animals suites | not run: no served page or module changes (testing rule). They are named for activation in the preview record §4. |

- **Public is not private.** Everything in this candidate is public in the repository and served by Pages as plain files (Pages serves the whole repository, beyond the manifest's scope). That is acceptable for generic code and synthetic fixtures.
- The pending image, WebP, payload JSON, enabled files and private screenshots are **not** in the repository, and the checks above show their bytes are absent.
- Existing assessment and review records already contain factual values and descriptions of A1. This candidate does not claim the branch holds no image-specific facts; the feature payload itself stays private.

## 3. Release plan, on Chad's own Approve line for the exact candidate head
1. `git ls-remote` main = `d877630` (or review against later main), then `merge --no-ff` of the approved head into main. No force push.
2. Pages deploys. Nothing served changes, so the in-force verifier `reviews/evidence/2026-12-05-signals-gw-rc-live-verify.js` (`e96c385f…dc73`) applies unchanged. **Pass = manifest_ok true and 154/154.**
3. A short live disabled check in the browser pane on `signals.html`: no `#ionosphere` and no `#io-open`; requests for `signals-iono.js` and `assets/signals/ionosphere/` return 404.
4. Hub untouched. Rollback: `git revert -m 1 <merge>`; the same manifest stays in force.

## 4. Kept private and waiting (not part of this candidate)
- The private enabled preview (Mac `_review/2026-12-06-signals-iono-ui-preview-PRIVATE/`) and the pending payload (`_source-data/signals-ionosphere/pending-payload/`).
- **R1** (leader lines and endpoints on the real trace and profile pixels, a placement check tied to approved anchors, a fresh screenshot) and **R2** ("autoscaled; no manual scaling recorded"; the topside sentence restricted to the electron-density profile; the units caption) are done on the private preview before any activation candidate.
- Activation needs:
  - the providers' reply and a check of its scope;
  - the settled credit;
  - R1 and R2;
  - the affected shared suites;
  - its own manifest, GPT review and Chad's Approve line.
- No reply deadline is assumed; silence is not permission; no follow-up without Chad.

## 5. Superseded head and the R1/R2 revision (appended 6 Dec 2026)
- **Chad held the approval request for `3a55e95`** and asked for GPT's R1 and R2 on the private preview first. **`3a55e95` is superseded as the candidate and must not be approved.**
- The revision (`a478515`, `602798a`) changes only generic tooling, tests and the synthetic fixture:
  - leader lines and the builder's anchor placement check;
  - the fixture regenerated with anchors;
  - `check-disabled` allows earlier committed synthetic fixture versions, with an overlap guard.
- Still **no served file changes**, and the 154-path manifest is equal. Verification at `602798a` is in `reviews/2026-12-06-signals-iono-ui-preview-r1.md` §5.
- The new disabled-RC head is the records commit that adds that record. Its hash is given in chat and in STATUS. It stays **tooling prepared; ionosphere feature disabled and unpublished**.
