# SIGNALS section 4 (Underwater sound): branch preview R1 (GPT preview review R1–R4 fixed), for GPT recheck

1 Dec 2026 · Claude · branch `signals-sound-ui`.
- **Candidate:** the commit that carries this file.
- **Code, assets and tests frozen at `1d35092bc49609e1974be6de180b7c8bf5e58db9`.**
- Page only: nothing merged, deployed or changed on the hub. Main is `1d16544`, unchanged.
- Times are UTC clock readings.
- **Supersedes** `reviews/2026-12-01-signals-sound-ui-preview.md` (kept; its §3–§9 hold except where corrected below).

## 1. Authority and the review answered

- **Chad's go (1 Dec 2026, his own line):** "Go: build the SIGNALS section 4 branch preview per assessment rev 2, with my D1–D8 choices and GPT's recheck build notes. … Return the frozen preview for GPT review."
- **Chad, on GPT's review:** "Send Claude the SIGNALS-SECTION4-PREVIEW-REVIEW-2026-12-01.md for fixes and a new frozen preview. No new science downloads are needed."
- **GPT's preview review, filed unchanged:** `reviews/2026-12-01-signals-sound-ui-preview-review-gpt.md` (12,570 B, sha256 `0aeadba5…f46d`, equal to the Mac original). REVISE on R1–R4; science and assets accepted. GPT's environment reran the builder tests at 67/1: the one failure was `SOURCE.json`'s `build_environment` field, with FLAC and PNG byte-identical. **The 68/68, and now 69/69, figure is this container's environment only.**
- **No new science download.**

## 2. Fixes

| GPT item | Fix | Proof (new check; deliberate break that must fail it) |
|---|---|---|
| **R1** late audio readiness bypassed the 20 s deadline | `oncanplay` now checks the absolute clock (`left() < 0` gives "the audio did not become ready within 20 seconds"). The commit checks it again: ready audio after the deadline is released (element removed, URL revoked, handlers cleared) and the observation commits as **visual-only**, never ready. | **16a:** audio readiness held, the page clock advanced 30 s past the click, then the held `oncanplay` invoked **before** the audio timer callback runs. Result: visual-only with that reason, no audio adopted, no audio element, every URL revoked. Break **`late-adopt`** (both checks removed) fails 16a. |
| **R2** the panel was exposed while loading | The view is prepared **out of sight**: laid out for measuring but `visibility: hidden` and `inert`, with Play, Stop and volume rendered **disabled**. It is exposed only at the commit, after the controls and reason are set. | **15a:** audio readiness held; while loading, the view is invisible and inert, not hit-testable, with all three controls disabled. **15b:** after release it is ready, visible, operable. Break **`early-unhide`** fails 15a. |
| **R3** Back restored a ready-looking, inert player | `pagehide` now releases everything **and** resets the panel: emptied, state idle, a working "Show the recording again" button, status "Released when you left the page. Nothing is loaded or playing; open it again to reload." The same happens from loading, ready or visual-only. If the visitor leaves while the module itself is still loading, the loader's `pageshow` (persisted) re-enables "Try again" ("Stopped when you left. Nothing is shown."); a late module never opens the panel by itself. No playback resumes. | **17c–17e:** for each of loading, ready and visual-only, `pagehide`/`pageshow` (persisted) gives the truthful idle state, nothing held, and a working Open again. In the loading case, a held readiness released afterwards changes nothing. **17f–17h:** leaving mid-module-load. **17a/17b:** a real navigation away and Back; see §4 for what that exercises here. Break **`no-leave-reset`** fails 17d. |
| **R4** no text fallback without canvas | The builder now computes the **1 s summary** (loudest cell per second, the page's rule) into `SOURCE.json`. The module **embeds it** (pinned by the module's SRI). Without a 2D canvas or `createImageBitmap`, the panel commits as **text-only**: the 60-row table from the pinned summary, the record card and limits, an honest unavailable-plot line ("can't be drawn in this browser (no 2D canvas), so individual cells can't be read here"), and the verified sound with Play (no autoplay). Both data files are still fetched and hash-checked, so a corrupt or untrusted asset still fails with no numbers shown. With a canvas, the module checks that its decoded grid gives exactly the pinned summary, or fails. | **13a–13d:** no canvas gives text-only, shown, no canvas element, the message; the 60 rows equal the pinned summary; card and limits present; Play plays the verified clip and nothing autoplays. **13e:** no canvas plus a wrong-bytes FLAC or PNG still fails cleanly. **13f:** a summary that disagrees with the grid fails. Builder test **1n:** the summary equals an independent NumPy recomputation. UI **2e+:** it equals the independent per-second recomputation from the PNG. Breaks **`no-text-fallback`** (fails 13a–13d) and **`no-summary-check`** (fails 13f). |

**Wording correction (GPT):** preview §3's "The readout and the table give every cell" is wrong. The **keyboard/pointer readout** gives individual cells; the **table** gives one maximum per second.

## 3. Files and budgets (1 KB = 1000 B)

| File | Size | Budget | Note |
|---|---|---|---|
| `signals.html` | 13,179 B (+2,496 over main) | ≤ 2,500 | Loader `pageshow` handling added. Wording trimmed to stay inside: "3 files", "This is the recorder, not the source of any sound." |
| `signals-sound.js` | **27,851 B** | was ≤ 25,000 | **Over the module budget** by 2,851 B, for the R1–R4 fixes and the 60-row summary (~600 B). Disclosed, not cut, per GPT. **Proposed new module budget: ≤ 28,000 B.** |
| FLAC, PNG | 344,241 / 168,305 B | — | unchanged |
| `SOURCE.json` | 8,893 B (`79f10a8b…eeb7`) | record | adds `grid.summary_1s` |
| **Optional on Open** | **3 requests, 540,397 B** | ≤ 541,241 | measured (Chromium, static server, no compression) |
| Initial page set | 133,445 B | — | `signals.html` is the only changed initial file; `signals.js`, `signals.css` and `style.css` are byte-identical to main |

## 4. Checks (frozen `1d35092`, recorded in `tree-commit.txt`; Chromium 158.0.8127.88)

| Suite | Result | Log (`reviews/evidence/2026-12-01-signals-sound-ui-preview-r1/`) |
|---|---|---|
| `test_build_sound.py` | **69/0** (adds 1n); worst independent fixed-cell difference 0.248 dB | `test_build_sound.log` |
| `build_sound.py --check` | all three assets byte-identical (this environment) | `build_sound-check.log` |
| `sound_sri.mjs --check` | OK (`sha384-xqDhq0s5…AsIC`, key `202612011600`) | `sri-check.log` |
| `signals-sound-ui.test.cjs` | **86/0** | `signals-sound-ui.log` |
| 19 deliberate breaks | **all fail**, each at its named check (`summary.txt`, `break-*.log`): eager-load 3, no-hash 2, no-codes-hash 1, allow-reserved 1, raf-loop 2, no-hidden-pause 2, cursor-offset 2, audio-fails-all 8, late-revive 1, no-revoke 4, linear-axis 9, stop-no-reset 2, no-nocell 1, shared-deadline 2, **late-adopt 1, early-unhide 1, no-leave-reset 1, no-text-fallback 4, no-summary-check 1** | |
| `signals-ui.test.cjs` (section 3) | **66/0** | `signals-ui.log` |
| `signals-nav.test.cjs` | **3,886/0** | `signals-nav.log` |
| Animals 13aw | unchanged: the expected `signals.html` byte pin (RC work) | — |

**Not exercised here, stated plainly:**
- **History-cache restore.** Headless Chromium in this container never restored from the back/forward cache: a real navigation away and Back reloaded the page (`pageshow.persisted` false, with and without `--enable-features=BackForwardCache`). 17a therefore proves only that Back gives a truthful fresh page and nothing playing.
- **What covers it instead:** the restore path itself is covered by the deterministic `pagehide`/`pageshow` (persisted) checks 17c–17h. **The real cache restore that GPT reproduced in Chad's Mac Chrome is the one environment where it can be rechecked.**
- **Second desktop engine:** still untested (Firefox can't be installed here).
- Real phones, iOS unlock, screen readers and hardware audio timing remain unverified.

## 5. Real-browser measurements (`measure.json`)

- Open to ready: 687 ms at 1,280 px and 429 ms at 390 px; one redraw 29–30 ms.
- Real playback, 10 s sampled each second: cursor within **0.30 px** of `currentTime`.
- A seek to 45.5 s: cursor 0 px off, clock "0:45.5".
- Played to the end (`ended`, 60.0 s); loop stopped.
- Screenshots (real fonts): before and after opening, at 1,280 and 390 px.

## 6. Carried (unchanged from the preview record)

- Max pooling, with its on-page sentence; GPT accepted it.
- The MANTA-curve correction (values to 2,497.47 Hz).
- The 0.94 px leading strip not visible at 1,104 px.
- **RC work:** `sources.html#signals-sound`, REGISTER, the served manifest and live verifier, the Animals 13aw pin move, and the final affected sweep.
- Chad's "comfortably audible" applies to the clip file, not to a cross-browser page test.

## 7. Reproduce

```
git checkout 1d35092
python3 -m http.server 8899 --bind 127.0.0.1 &
export NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules
node phase1/signals-sound-ui.test.cjs              # BREAK=<name> for each of the 19
node phase1/signals-ui.test.cjs; node phase1/signals-nav.test.cjs
SIGNALS_SOUND_SRC=<Mac _source-data/signals-sound> python3 phase1/signals/test_build_sound.py
python3 phase1/signals/build_sound.py <same dir> --check; node phase1/signals/sound_sri.mjs --check
```

The environment is in `python-env.txt`. In another Python environment, expect only `SOURCE.json`'s `build_environment` to differ, as GPT found.

## 8. Next

GPT rechecks R1–R4, ideally including a real Back restore in Mac Chrome. After that, Chad decides on the release candidate (§6 RC work). The release needs Chad's own Approve line naming the exact candidate commit.
