# SIGNALS F1 `signals-polish` release candidate, 8 Dec 2026. For GPT's final review

8 Dec 2026 · Claude. No merge or deployment. Production needs Chad's own "Approve: …" line naming the exact RC head. GPT's suggested lines are never his approval.

## 1. Instruction and review
- **Chad (8 Dec):** "GPT PASS at `df16eb42337c4437d7d85df73a8dc860b1cf8cf3`. File GPT's review and evidence unchanged. Prepare the F1 RC with the three reviewed served files unchanged, a fresh 162-path manifest and pinned verifier, local integrity checks and negative controls. Confirm the final scope and private-material boundary, keeping the disclosed exceptions and testing limits. Return the exact RC head, payload and evidence for final review. No merge or deployment yet."
- **GPT preview review: PASS, filed unchanged.**
  - `reviews/2026-12-08-signals-polish-preview-review-gpt.md`: 8,692 B, sha256 `c1670a78e344f9e4d4723670183dadedb94b3ff46d8af814c7f3a620acebc766`.
  - Evidence zip `reviews/evidence/2026-12-08-signals-polish-preview-review-gpt/SIGNALS-POLISH-PREVIEW-REVIEW-EVIDENCE-2026-12-08.zip`: 450,551 B, sha256 `0602e790f44d42e2a386edca3ae38030cbbc886721d9646eabd0d7af9bb8b878`.
  - Both sha256 values were checked equal to GPT's originals in `~/Documents/ChatGPT/Mother Earth/`, and the originals were left untouched.

## 2. Identities
| | |
|---|---|
| Main / base | `3d3c78d73fae0cc5fdc00cf67b6ffa9f7e930d5d` (`git ls-remote origin main`, rechecked at 21:18:58 SAST on 8 Dec; unchanged since the preview) |
| Reviewed preview | head `df16eb42337c4437d7d85df73a8dc860b1cf8cf3`, served payload `5345860d857be9006475797f91bb4a808abfa14e` |
| RC branch | `signals-polish-rc`, from `df16eb4` |
| **Candidate (payload)** | **`755b37f873b1db71a96e8ea77d5c498b059f976f`**: files GPT's review; adds the F1 note to `phase1/signals/release_manifest.mjs`; served files unchanged |
| RC head | the records commit that carries this file (named in STATUS and in Claude's message to Chad) |

The three served files are the same Git blobs at `5345860` and `755b37f`:
- `signals.html`: blob `5220803f…`, 114,437 B, sha256 `f612e74d…a693`
- `signals-seismic.js`: blob `4cef2072…`, 51,834 B, sha256 `b387493d…8e5b`
- `signals-schumann.js`: blob `91e46dbd…`, 13,838 B, sha256 `e6c16ea5…499f`

## 3. Final scope (against base `3d3c78d`)
- **Served paths (the manifest's 162):** exactly `signals.html`, `signals-seismic.js` and `signals-schumann.js` change. None is added or removed.
- **Protected paths, identical blobs to base:** `signals-iono.js`, `signals-overview.js`, `sources.html`, `assets/signals/ionosphere/SOURCE.json`, the GR13L WebP, `REGISTER.md`.
- **`signals.html`:** same length; only the two loader cache keys (`202612081900`) and the two SRI values change. The word diff is in the preview record; GPT independently confirmed it.
- **Non-served changes:**
  - `phase1/signals-seismic-ui.test.cjs` and `phase1/signals-schumann-ui.test.cjs` (reviewed);
  - `phase1/signals/release_manifest.mjs`: its note and header comment only; coverage and logic are unchanged, and T2 stays separate;
  - records under `reviews/`, `docs/`, `STATUS.md` and `START-HERE.md`.

## 4. Served-file manifest and verifier
- **Source:** written from a clean `git archive` export of `755b37f`, run from the export root with repo-relative paths. Base: the in-force `reviews/evidence/2026-12-08-signals-iono-activation-rc-manifest.json` (162 paths, `756b72ab…a965`).
- **Manifest `reviews/evidence/2026-12-08-signals-polish-rc-manifest.json`:** 162 paths, 26,745 B, sha256 `30138af27de93347e6ad0f25cbf32df05aa086a23a3531f162b7c8c50e5ce2b8`.
  - Added 0, changed 3, removed 0; `--check`: equal.
  - Independent check: the same 162-path set as the in-force manifest. The changed entries are only the three files above (old sha256 → new). All 162 export files hash to their manifest values. The ionosphere entries are carried unchanged.
  - The script's console line still lists only the older asset folders (T2, cosmetic; coverage is correct).
- **Verifier `reviews/evidence/2026-12-08-signals-polish-rc-live-verify.js`:** 20,609 B, sha256 `a186c7bbf34af2637860485ac0bce05cb290ef8499cba55c0d73388db36baf44`. It pins `MANIFEST = "reviews/evidence/2026-12-08-signals-polish-rc-manifest.json"`, its sha256 and candidate `755b37f`.
  - **Disclosed:** a first generation in this thread used an absolute container path as `--out`. That verifier pinned an unusable manifest location: its clean local run gave `manifest_ok` false. It was deleted before any commit, and both files were regenerated with the relative path. The manifest bytes were identical both times; only the verifier changed.

## 5. Local integrity and negative controls
Files: `reviews/evidence/2026-12-08-signals-polish-rc/local-verify-and-negative-controls.txt`, runner `local-verify.mjs`.
- The runner is a copy of the ionosphere RC runner with three changes: it names this manifest, and it adds two controls (`missing-schumann` and `old-seismic`).
- It serves the clean export plus the new manifest, and replaces only the verifier's `SITE` constant.

| Mode | `manifest_ok` | Result |
|---|---|---|
| clean | true | **162/162** |
| one byte of `signals.html` flipped | true | 161/162, exactly `signals.html` bad |
| one byte of the manifest flipped | **false** | 162/162 |
| ionosphere WebP removed (404) | true | 161/162, exactly the WebP bad |
| `signals-schumann.js` removed (404) | true | 161/162, exactly `signals-schumann.js` bad |
| main's old `signals-seismic.js` served | true | 161/162, exactly `signals-seismic.js` bad |

**After an approved release:** check the live manifest's sha256 first, then run this verifier unchanged and detached. **Pass = `manifest_ok` true and 162/162.** Until then the ionosphere RC's 162-path manifest and verifier stay in force.

## 6. Tests: reused evidence, attributed
- **Unchanged since the preview:** the served bytes are identical to the reviewed payload and the suites are byte-identical. So Claude's preview evidence stands and is reused, not rerun: seismic-ui 80/80, seismic-targeted 53/53 (7/7 breaks), Schumann-ui 150/150, signals-ui 66/66, the new checks failing on main's code and under the four F1 breaks, and the full break sets (seismic-ui 26/26).
- **GPT independently confirmed** (its review): the served custody; the scope; the SRIs; caption bounds at eight widths; native-media natural end, replay, Stop and variant switching for both clips; 16/16 extracted-function probes.
- **Carried as ruled by GPT:**
  - **Animals 13bf:** the narrow disclosed historical-pin exception. Main 349/42, preview 348/43; the one extra failure is `signals-seismic.js` against `9ccf1f4`. The pin chain is not extended, and the Animals suite is not described as green.
  - **Activation suite 0g/0k:** they fail on main too and stay visible. The direct F1 boundary audit in §3 replaces them for this line; the whole activation suite is not claimed as passing.
  - **Schumann `draw-failure-ready`:** caught in isolation 3/3, but it falsely passed once in a parallel sweep (cause not established). It is a harness reliability limit; run it in isolation for attributable evidence.
- **Untested:** Safari/iPhone, VoiceOver, real bfcache, slow networks, hardware audio timing. No live verification before release.

## 7. Private-material boundary
- **At the preview head `df16eb4`:** local `check-activated` passed (Claude, preview record and evidence). It used the private inputs, and the `pre_existing_in_base` set matched the RC-head evidence.
- **At this RC head:** the final local scan runs after this records commit, so that every new record is scanned. It covers `signals-iono-activated` in local mode with the private inputs, plus a standalone `check-activated` against base `3d3c78d` and the activation base `48ac68e`. The results go in GPT's packet on the Mac and are filed in the release record. They are not committed here, because a log of the head cannot be inside that head.

## 8. Carried, unchanged
- T1–T3.
- Chad's two privacy decisions.
- The eleven merged branches for Chad.
- Baseline exceptions: `signals-overview-ui` 0g, `signals-radioastro-ui` 0b, `signals-animals-ui` 19b, `smoke-fixes`, the Animals historical pins, now including 13bf `signals-seismic.js`.
- Branch `signals-polish` (the reviewed preview) is kept until close-out.
