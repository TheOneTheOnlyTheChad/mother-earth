# Unified Workspace — Stage 2.a internal proof, for GPT's review (14 Dec 2026)

**Go:** Chad, 14 Dec. Build only the internal Stage 2.a proof from `b0b73a45`, incorporating GPT's corrections recheck (`reviews/2026-12-14-unified-workspace-cp2-corrections-recheck-gpt.md`, filed unchanged). This is a development go and nothing more:
- no merge to main;
- no deployment;
- no acquisition, provider contact or infrastructure change.

**Branch:** `uw-stage2a-proof`. Main is still `3b0b531d`. Production evidence (the C6 manifest `8b74855d…` and verifier `7871219b…`) is unchanged and still in force.

**How to see it:** serve the branch and open `signals.html?uw=proof`. Without `?uw=proof` the page behaves as released: the host is not loaded and every section shows.

**Expected changed files:** `STAGE-2A-EXPECTED-CHANGES.md`, committed first. The proof-local manifest diff against C6 equals that list exactly:
- 2 files added: `uw-host.js` and `uw-host.css`;
- 7 files changed: `signals.html`, `signals.js`, sound, soundscape, landsat, s2pair, gw;
- 0 removed.

That diff is in `proof-local-manifest-diff.json`. It is **not a release candidate**.

**Evidence:** everything below is in `reviews/evidence/2026-12-14-unified-workspace-stage2a-proof/`:
- results: JSON receipts, the baseline probe, sheet renders, the measurements, and the pin and key fault log;
- scripts: in `phase1/uw/proof/` and `phase1/uw/`.

**Test environment:** local `python3 -m http.server` (no compression), headless Chromium 1440/1280 desktop and 320/390 phone. External hosts are blocked. Audio uses `--autoplay-policy=no-user-gesture-required`, so a late `play()` that slipped through **would** be heard. That makes the audio checks stricter than a default browser.

---

## 1. What was built

**Host (`uw-host.js`, proof mode only).** Five subjects take part:
- §1 Landsat with its C7 Sentinel-2C pair;
- §3 swell with its C4 directions;
- §4 sound with its whole-day view;
- §12B gravitational waves;
- the Overview.

Every other section is hidden in proof mode. A hash for any of them shows "Not part of this proof" with a link to the full page.

How the host works:
- **One subject at a time.** Subjects are reached by link. The hash is the route, so deep links and Back/Forward work.
- **Only exported functions.** The host calls only what the modules export: `open`, `pause`, `resume`, `release`, plus each loader's `cancel`. It dispatches no synthetic lifecycle events.
- **Order.** Dependants are paused or released first (C7 before §1, C4 before §3, the whole day before §4). Resume runs in the reverse order.
- **Retention.** At most **3** subjects hold loaded viewers. A parent and its secondary view count as one subject. When a 4th subject holds something, the **least recently used inactive** subject is released, never the active subject or a dependency inside it. Eviction says why, both in the viewer's status and in a host note, and Open reloads. A MutationObserver on status changes catches a viewer being opened inside the active subject.
- **Phone chooser (≤767 px).** A `<dialog>` opened with `showModal`. This gives an inert background, Escape to close, focus moved inside, and focus returned to the opener. Choosing an item moves focus to that subject's heading.

**Module adapters: what each change to a subject does.**

| | Leaving while loading | Leaving when ready | Coming back |
|---|---|---|---|
| **§4** | Cancelled to a usable **Open** | Recording, position and selection kept; audio paused; loop stopped; Play refused while hidden | Never restarts; Play is the only start |
| **§12B (counterexample)** | Cancelled to a usable **Open** | Pending clip job cancelled, so a late `canplay` fails `live()`; `start()` and `play()` refuse while paused; playing clips pause in place; pending spectrogram pictures go to the existing retry state ("loading stopped when you left this subject") | Chart kept |
| **§1** | Cancelled to a usable **Open**; snapshot goes idle, so C7 waits | Pending view pictures cancelled; snapshot unchanged, so C7 keeps its pair | The current view is requested again, never left "Loading…" |
| **C7** | Cancelled | Pending view switch cancelled; wanted view kept | Re-followed |
| **§3** | Cancelled; bridge notifies `cleared`, so C4 idles | Kept | Redrawn if dirty |
| **C4** | Existing `close` | Kept; no module change | — |
| **Whole day** | Existing `close` | No module change needed for pausing | — |

In every one of the six "cancelled" cases above, the cancellation is to a usable state, never to a viewer stuck loading.

**Zero-size and queued resize.** §3, §4, the whole day and §12B now defer redraws while their box is zero-size (a hidden subject) and draw on resume or on the next real size. On the baseline, §4 and the whole-day view **withdraw themselves** on a zero-size redraw.

**Pending scripts (6 loaders).**
- `cancel()` bumps the loader's generation, so a late `onload` opens nothing. The script element is **kept**: removal does not stop fetch or evaluation, and it is never requested twice.
- A retry while the script is still in flight **adopts** it; a retry after it has evaluated uses the module.
- §4, §12B, §1 and the whole day also gained idempotent initialisation (`if (window.__sgX) return;`). This covers the existing pagehide/visibility paths that do remove script elements.
- Messages in released mode are unchanged.

**Dynamic qualifications this proof changes.** The following lines are all new and appear only in proof mode, when a subject is left or evicted:
- Leaving a subject:
  - §4: "Paused because you left this subject. Press Play to continue." and "Stopped when you left this subject. Nothing was loaded; open it again to load."
  - §12B: "Stopped loading the sound when you left this subject. Press Play to load it." and "Paused because you left this subject…", plus spectrogram "(loading stopped when you left this subject)".
  - §1: "Stopped when you left this subject…"
  - C7: "Stopped when you left this subject. Nothing was loaded."
  - §3: "Loading stopped when you left this subject. Nothing is shown; you can load it again."
  - C4 and the whole day: the same message, through their existing `close`.
- Eviction: every module shows "Released to keep at most three subjects loaded. Nothing is loaded or playing; open it again to reload." The host note says "Released “…” to keep at most three subjects loaded; open it again to reload."

Pagehide wording is unchanged everywhere.

**Existing behaviour kept, flagged.** The whole-day loader already closes the day view on any `hashchange` away from `#sound`. Leaving §4 by subject link therefore closes the day view, as leaving by anchor does today. The day view has no audio, so its return is a reload, not a retained state. Changing that would be a behaviour change to decide, not part of this proof.

---

## 2. Lifecycle, dependency and history proofs (requirement 1)

| Case | Result (run 1, run 2) | What it proves |
|---|---|---|
| T1 §4 audio | PASS 6/6, 6/6 | Play, leave → not playing, loop stopped, still loaded. Return → paused at the **same position** (no restart). Play continues. Leaving during the main load with the FLAC delayed 3 s → Open usable, **no audio element and no play event** late. Return and Open works. |
| T2 pending loader | PASS 5/5, 5/5 | Script delayed 3 s, leave → the late script evaluates but **opens nothing**; Open usable; return opens with the evaluated module; **one** request. Leave and return while in flight, Open → **adopts** the cancelled script (one request, one element). |
| T3 GW late clip (counterexample) | PASS 5/5, 5/5 | Ready chart, Play with the FLAC delayed 2.5 s, leave at 0.4 s → **no play event, nothing playing**; job cancelled; clip back to `none`. Return → Play loads and plays. |
| T4 §3 → C4 | PASS 5/5, 5/5 | C4 loading, leave → C4 cancelled to usable, §3 kept; host log shows **C4 paused before §3**. Ready pair, leave and return → same record, same parent generation, **no refetch**. |
| T5 §1 → C7 | PASS 5/5, 5/5 | C7 view switch pending (Near infrared, delayed), leave → switch cancelled, wanted view kept. Return → C7 fetches and shows it. Releasing Landsat → C7 idles with "Released". |
| T8 deep link and history | PASS 5/5, 5/5 | Cold `#gw` shows only §12B. Three subjects loaded via links. Back, Back, Forward, Forward → hash = active subject = the only visible section. **No refetch** across the three retained subjects; no audio. `#ionosphere` → named as outside the proof, with a link. |
| T9 retention (LRU) | PASS 10/10, 10/10 | See §5 below. |
| T10 zero size and queued resize | PASS 3/3, 3/3 | §4 loaded and hidden, window resized while hidden, return → kept and redrawn at the new width. Whole day hidden by the in-section view switch and resized → survives and redraws. |
| T11 rapid switching | PASS 4/4, 4/4 | 24 switches with Opens while every data file is delayed 0.7 s → no inactive subject left loading, no audio, cap respected, every subject usable afterwards. |
| T12 pagehide and return | PASS 1/1, 1/1 | Leave to another page while §4 plays, come back → the subject left is active, nothing playing, Open usable. **Not restored from bfcache in this environment** (see the limits below). |
| T6 §5 6× job | **pending** | §5 is not adapted in Stage 2.a. |
| T7 C5/C6 Close vs hide | **pending** | C5/C6 are not adapted in Stage 2.a. |

**Baseline comparison** (`b0b73a45`, a naive host that only hides the section). This shows the cases are real and the tests can fail:
- **T3 FAILS on the baseline:** the late `canplay` plays the GW clip in the hidden subject (`plays: 1, playing: true`).
- **§4 is withdrawn on the baseline.** Loaded and playing, then the section hidden → state `failed`: "Couldn’t load the recording (the observation could not be shown)". This is the zero-size redraw, from `baseline-b0b73a45-sound-zero-size-probe.json`.
- **T1 and T10 cannot even complete on the baseline,** because the viewer is gone.

**Existing suites:**
- `historical-gates` 60/60 and `tooling-t1-t2` 14/14 pass, the same as on the baseline.
- The `test_build_*` builder tests need source data and libraries absent here (h5py, rasterio, soundfile, raw files). They fail identically on the baseline: landsat 20/1 on both; soundscape the same IndexError on both.

---

## 3. Pins and cache keys (requirement 2)

**Stamps.** Five modules were restamped through `phase1/uw/stamp.mjs`, with fresh keys `20261214090x`: sound, gw, landsat, s2pair, soundscape. Also stamped:
- `signals.js`: key only, a plain tag with no SRI, as on the baseline;
- the proof gate's `uw-host.js` and `uw-host.css`, with SRI.

`stamp --check` and `keys-check` both exit 0. Nothing else was restamped.

**Freshness policy.** `stamp.mjs --write` refuses any key that the working tree or **any committed version of any page** (git history, all refs) used for that file.

**Fault controls, all run** (`pins-keys-fault-controls.txt`, `pins-sri-browser-fault.json`):

| Fault | Result |
|---|---|
| F1: one byte added to `signals-gw.js` (isolated copy) | `stamp --check` → DIFFERS, exit 1. In the browser, a one-byte-altered module is refused by the loader: "did not match its fingerprint", no module. |
| F2: reuse the current key (`202612140902`) | **REFUSED**, exit 2 |
| F2: reuse a historical released key (`202612050915`) | **REFUSED** (git history), exit 2 |
| F2: a fresh key | accepted |
| F2, for comparison: old `gw_sri.mjs --write` with a just-used key | exit 0. GPT's finding is confirmed; the addendum's claim about it is now corrected with a dated note. |
| F3: one consumer left on an old key (isolated copy: `signals-sound.js` reference reverted) | `keys-check` → MISMATCH, exit 1. The manifest alone would have hashed the page happily. |
| Shared-file check on the real tree, recorded as a baseline observation, not changed | `style.css`: animals.html uses `…1300`, the other seven pages `…1200`. `craft.js`: Moon `…071000`, Sun `…031000`. Stage 2 step 2 must decide these keys deliberately. |
| OLI | Untouched, so its nested pin is unchanged. Inner-before-outer stamping and tamper evidence are required before any stage that changes it. |

---

## 4. Preservation, upgraded (requirement 3)

**How the new check works** (`preserve2a.cjs`, on the functional proof page):
- Controls are found by **actual role and accessible name** (exactly one match), with state asserted: enabled, pressed, checked, value, href. They are **operated**, and the result is asserted.
- K caveats are asserted **visible** (`checkVisibility` and a non-zero box), not merely present.
- Alternate states are entered by operating the page: the whole-day §4 view, and the Landsat thermal view for the Sentinel-2 "no thermal band" note.
- Disclosure is kept as designed. The C4 values table is asserted behind a **closed** `<details>`, then opened by its summary.

**Results:**
- **No fault:** PASS, 34 rows. These cover §4, §1, C7, §3, C4 and §12B.
- **Hidden essential caveat** ("Nothing plays until you press Play." hidden): FAIL on exactly ST-158.
- **Present but disabled** (Play disabled): FAIL on PC-S27 (state) and PC-S27/act.
- **Wrong action** (Play present and enabled, but its handler removed): FAIL on exactly PC-S27/act.
- **Released mode** (no `?uw`): the CP2 presence contract still passes, with 31 dynamic controls, 96 statements, and 12 statements present only in another view.

**Scope.** The 205-row census remains a candidate census of these Signals surfaces, not a full-site contract. Moon, Animals and Earth rows stay **unreviewed**, and curating them is a hard prerequisite for proofs 2.b–d.

---

## 5. Retention and measurements (requirement 5)

**Retention (T9, run 1):**
- 3 subjects held (em, swell, sound).
- Activating a 4th **that holds nothing** evicts nothing.
- Loading §12B evicts **em**, C7 before §1. Status and note explain the eviction. gw, sound and swell are kept.
- Reopening em evicts the next least recently used subject (**swell**, C4 before §3).
- Opening C7 inside the active em is **not** evicted.
- Three further 4-subject cycles: held never above 3.

| Point | JS heap after GC | DOM nodes | Canvases | Audio elements | Held |
|---|---|---|---|---|---|
| Empty proof page | 0.69 MB | 3,605 | 1 | 0 | — |
| 3 held | 2.59 MB | 6,729 | 7 | 1 | sound, swell, em |
| 4th loaded, em evicted | 2.74 MB | 6,476 | 3 | 1 | gw, sound, swell |
| Cycle 1 | 2.46 MB | 4,964 | 5 | 1 | em, gw, sound |
| Cycle 2 | 2.51 MB | 4,964 | 5 | 1 | em, gw, sound |
| Cycle 3 | 2.54 MB | 4,964 | 5 | 1 | em, gw, sound |

The heap is the JS heap only (CDP `JSHeapUsedSize`). Canvas backing stores and decoded media are not in it, and no GPU figure is available here. These figures cover only this 4-subject subset. The cap is revisited at the later checkpoint with all viewers adapted.

**Requests and bytes** (`measurements-stage2a.json`). Local server, uncompressed, so encoded = decoded here; production gzip will differ. Cross-origin requests are counted but blocked here (Google Fonts CSS, 1), with sizes unknown.

| Load | Requests | Same-origin body bytes |
|---|---|---|
| Cold, baseline `signals.html` | 7 | 259,354 |
| Cold, proof branch without `?uw` | 7 (**same requests**) | 263,529 (+4,175: `signals.js` +1,004, `signals.html` loaders and gate) |
| Cold, proof mode | 9 (**+2**: `uw-host.css` 2,252, `uw-host.js` 9,183) | 274,964 |

The host's 11,435 B is within the proposed shell budget (≤ 18,000 B encoded for css+js).

**First open** (cold page, from the click until ready):

| Subject | Time | Requests | Bytes | JS heap after |
|---|---|---|---|---|
| §1 | 162 ms | 5 | 280,587 | 1.62 MB |
| §3 | 150 ms | 1 | 79,960 | 1.88 MB |
| §4 | 442 ms | 3 | 542,273 | 1.72 MB |
| §12B | 149–168 ms | 4 | 75,654 | 1.70 MB |

**Warm navigation and bfcache, defined separately:**
- **Warm navigation** (same context, another page, then the Signals URL by navigation): 8 requests. The document and all 6 same-origin files came from the HTTP cache (transfer 0). This run uses no request routing, because routing disables the browser's HTTP cache.
- **History Back (bfcache):** `pageshow.persisted = false`. This headless Chromium did not restore from bfcache, even with the feature flags. **bfcache restoration is therefore not demonstrated.** The host's `pageshow(persisted)` path exists but has not been exercised. It needs a real-browser run before it can be claimed.

**Phone sheet on the functional shell** (`sheet2a.cjs`; 320 and 390 px, 100 % and **200 % text**, with every element's own size doubled once):
- **PASS 4/4:**
  - modal, with focus inside on the current subject;
  - Close ≥44×44 and 100 % visible within every clipping ancestor;
  - items ≥44 px and full width;
  - 9 Tab and 9 Shift+Tab presses never reach the page;
  - a control behind can be neither focused nor clicked;
  - the last item is reachable and scrolled into view;
  - Escape closes and focus returns to the chooser;
  - choosing closes, activates, and focuses the heading;
  - no host element overflows.
- **Faults:**
  - Non-modal (`showModal`→`show`): FAIL on modal, Tab, inert and Escape.
  - Focus dropped after close: FAIL on focus return.
- **Renders:** `sheet-renders/`.
- **Recorded, not caused by the proof:** at 200 % text the released header tabs overflow the page by 260–267 px, identically on the baseline. That is Stage 2 step 2 work.

---

## 6. Limits of this proof

- Headless Chromium only. No Safari or iPhone, no VoiceOver or other screen reader, no Firefox.
- bfcache restoration not demonstrated (above).
- A local uncompressed server, so byte figures are body sizes, not production transfer.
- Receipts are Claude's runs. GPT has not rerun them.

---

## 7. Carried forward, not acted on

- **Before Earth layout work (tracked):**
  - **NOAA-20 vs NOAA-21:** REGISTER names NOAA-20; `app.js` serves `VIIRS_NOAA21_CorrectedReflectance_TrueColor`, with the date = UTC date of (load − 36 h). The mismatch is confirmed by GPT. Correct REGISTER only after confirming the exact current product and credit mapping.
  - **NSIDC:** the citation is in `app.js` SOURCE and rendered in `sources.html`. Visibility on the sea-ice **reading card** is not yet checked; check the real card first.
- **Credits:** the corrected credit map is provisional (dated note). Argo and CNEOS are reclassified unresolved, REGISTER is not edited, and every current credit block stays as it is.
- **Inputs:** the original UX review remains unlocated, separate from rev 1. XRS recheck on or after 18 Dec; ATAP after 15 Jan 2027, drafted to Chad first. C1 protected. Paused SIGNALS work stays tracked.

## Ask

GPT reviews this Stage 2.a proof and its evidence. Stage 2.b–d and wider implementation do not start before that review and Chad's separate go.
