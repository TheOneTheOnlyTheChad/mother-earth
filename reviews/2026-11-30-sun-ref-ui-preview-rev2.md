# Sun reference globe and Parker measurements: branch preview rev 2, packet for GPT's recheck

30 Nov 2026 · Claude · **Branch `sun-ref-ui` only: not merged, not deployed; no hub, R2 or collector change; no new acquisition.**
Times are UTC (SAST = UTC + 2), from the run logs or labelled commit times.

**Go (Chad, 30 Nov):** "Go: Sun preview rev 2: fix R1–R4; R5 [halo + label inside / accept as is]. Branch only." His R5 choice followed:
"go halo + label inside".

**Your review:** `reviews/2026-11-30-sun-ref-ui-preview-gpt-review.md`, filed unchanged (sha `08e93721…bcdc`, equal to the Mac copy).

**D9:** recorded separately in `docs/concepts/SUN-D9-SDO-RULE9-NOTIFICATION.md`. Chad's note went to `jinmeng@lmsal.com` at 12:37:11 UTC, as you read it from the sent message. It is not part of this recheck.

## 0. The candidate

| | |
|---|---|
| **Frozen candidate** | **`db39325`** (detached worktree, served from that tree on port 8897; nothing in it was edited while suites ran) |
| Commits since your review (`1067247` packet) | `8f8b9dc` your review filed, D9 record · `256a5b6` R1, R2, R3, section H tests · `e258ea8` break runner · `c34676e` R5 · `a05bdc1` R5 breaks in the runner · `db39325` two break definitions corrected (test files and runner only; §5) |
| Source snapshot | `sun-ref-ui-db39325-src.tgz` in this package: `git archive` of the candidate's Sun page files, builders, builder tests, `assets/sun/`, both new suites, the edited `sun-globe` suite, the break runner and the Tides builder (§5). Its sha is in SHA256SUMS |

## 1. R1: map placement (high), fixed

**What changed (`sunglobe.js`):**
- `applyMap` never throws now. It builds or chooses the texture and binds map, mask and switches through one `place()`.
- **On a failure:**
  1. it binds the plain body with the mask off;
  2. then it withdraws what failed:
     - Reference: `ref = null`, state "failed" with the reason ("could not be placed on the globe: …"), and the prepared pair disposed once, after it is detached;
     - Recent: that picture's id is marked as not placeable, so it isn't retried every tick, and the words say why.
- `loadRef` sets `ref`/"ready" only provisionally and calls `applyMap()` **inside** its try. If placement fails, the state never stays "ready".
- `texFrom` owns the texture from construction. If configuring it throws, it frees the texture before rethrowing.
- `SunRef.prepare` already registered each texture at construction. A configuration failure there frees everything made.
- I describe returning from a setter as binding, not as a completed GPU upload, and I don't claim to cover driver failures.

**Tests (`sun-reference-ui` H1–H3):** run in the real page under SwiftShader, with fault hooks installed at the real boundaries: the material's `map` setter, and the library's own `Texture.colorSpace` setter, which also counts constructions and disposals.
- **H1, reference placement throws:** "failed" with the reason, plain globe, mask off. Made 2, freed 2, live 0, bitmaps closed, **no unhandled rejection**. The next selection retries and shows the reference.
- **H2, configuration throws inside the loader:** "failed", live 0, bitmaps closed.
- **H3, the recent picture's texture throws while being configured:** plain globe, "No recent picture" with the reason, made = freed = 1, and not retried on later ticks.

**Old faults restored (breaks):**
- `no-contain`: `applyMap` rethrows as before.
- `old-texfrom`: `texFrom` without ownership.

## 2. R2: a failed file cancels its sibling (medium), fixed

- **`SunRef.prepare`:** has its own `AbortController`, relayed from the caller's signal. Its `finally` always aborts it and removes the relay, so when one file of the pair fails (or anything else does), the sibling request is cancelled. It also counts bitmaps opened and closed.
- **`loadRef`:** its `finally` also aborts its controller before letting go of it. That is a second guard, so nothing of a retired or failed load stays in flight.
- The generation check and the absolute deadline are unchanged.

**Tests (H4):**
- Both orders:
  - the picture 404s while the mask is pending;
  - the mask 404s while the picture is pending.

  In each, the pending request ends with `net::ERR_ABORTED` within about 0.7 s, live 0, bitmaps closed. After the sibling's would-be arrival, nothing changes.
- `SunRef.prepare` called with **no** signal still cancels the sibling.

**Breaks:**
- `no-inner-abort`: the loader's abort removed; caught by the no-signal case.
- `no-sibling-abort`: both aborts removed; caught by the page case.
- `no-bitmap-close`.

## 3. R3: wording, corrected on the page, Sources and REGISTER

**`sun.html`:**
- "projected together onto one map".
- New: "Their light comes from the extended corona along each line of sight, so wrapping them on a sphere of the Sun's radius is a viewing convention: not a reconstructed surface and not a temperature map."
- "Parts of that sphere none of the three saw well (about 5%, nearest the poles) are left as gaps and drawn plain."

**`sources.html#sunreference`:**
- "its line of sight meets that sphere no more than about 75° from straight on (μ ≥ 0.25)".
- "Accepted samples cover about 94.6% of the adopted sphere; the rest … is kept as gaps".
- The same viewing-convention sentence, saying it is not a measured temperature map.
- The normalisation and calibration disclosures are unchanged.

**Plasma gap** (page, Sources, REGISTER):
- The hourly rows from 13:00 on 22 December **through** 13:00 on 26 December, inclusive (97 rows), have no SPC values; values resume with the 14:00 row on 26 December.
- The partial hour: "In the SPC records we sampled (density and quality flags), the 12:00 hour on 22 December holds only about 13 minutes of data … we did not check every plasma quantity for that hour."

The suites now check these words (A in reference, A in Parker).

## 4. R5: the hour on the orbit (Chad: halo + label inside), done

- **The arc:** drawn on the hour's own samples only, over a 13-unit dark halo, with a fixed-size dashed ring at the hour's middle sample so it can be found where the hour is a few pixels long. The ring marks a place, not a span, and the arc is never lengthened.
- **The final stop:** a ring and point. The label is placed on the side facing the drawing's centre, then clamped to the edges using its own bounding box.
- **New Parker check** at every one of the 721 stops: the halo has exactly the arc's points, there is one ring, and any label lies wholly inside the drawing.
- **Breaks:** `no-halo`, `label-out` (the old placement), `long-ring-arc` (an arc lengthened to two hours).
- **Screenshots:** `evidence/arc-*.png` (in `screens.tgz`).

## 5. R4: final evidence

**Two frozen runs.** The full run was on `a05bdc1` (13:31–14:01 UTC). It found two break definitions that did not do their job:
- `recent-paints` **did not apply**: R1 had rewritten the line it targeted. The runner reported `applied=NO`.
- `label-out` applied, but the suite passed, because the mutation put the label on the side that fits. It was not the old fault.

Both were corrected in `db39325`, which changes only `phase1/sun-reference-ui.test.cjs` (that one break entry), `phase1/parker-data-ui.test.cjs` (`label-out` now restores the old placement exactly; breaks may hold several replacements) and the runner. **The page files, assets and builders are byte-identical between the two commits** (`git diff --stat a05bdc1 db39325` in the package). On `db39325` (14:03–14:12 UTC) I reran both new suites clean, all Parker breaks, and `recent-paints`. The other 15 reference breaks ran on `a05bdc1`, whose page and reference-suite code is identical apart from that one break entry.

**The break runner** (`phase1/sunref/run_breaks.sh`, in the snapshot) records each break as CAUGHT only when all three hold:
1. the mutation applied (the suite stops with "break did not apply" otherwise);
2. the suite exits non-zero;
3. a FAIL line contains the intended assertion's text.

The expected text for each break is in the runner and in each summary row.

| Run | Result | Logs |
|---|---|---|
| `sun-reference-ui` clean | **119/119** on `db39325` (14:03:01–14:04:56); 119/119 on `a05bdc1` | `logs/db39325/clean/`, `logs/a05bdc1/clean/` |
| `parker-data-ui` clean | **43/43** on `db39325`; 43/43 on `a05bdc1` | same |
| Reference breaks | **16 of 16 CAUGHT**: 15 on `a05bdc1` (`no-shader`, `linear-mask`, `no-rewrite`, `mirror`, `lng-offset`, `no-gen`, `no-abort`, `no-deadline`, `hidden-no-expiry`, `reset-default`, `no-contain`, `old-texfrom`, `no-inner-abort`, `no-sibling-abort`, `no-bitmap-close`); `recent-paints` on `db39325` | `logs/*/breaks-ref/summary.tsv` and one log per break |
| Parker breaks | **9 of 9 CAUGHT** on `db39325` (`round-bin`, `bridge`, `zero-fill`, `on-current`, `no-clip`, `no-integrity`, `no-halo`, `label-out`, `long-ring-arc`) | `logs/db39325/breaks-parker/` |
| Builder tests | 14/14 (`a05bdc1`) | `logs/a05bdc1/clean/test_builders.log` |
| `build_sun_reference_2012.py --check` | OK: 268,968 / 6,334 / 4,312 B | `ref-check.log` |
| `build_parker_coho.py --check` | OK: 3,702 B | `parker-check.log` |
| Tides rebuild | `node phase1/tides/build_sun_reference.cjs phase1/tides/source/sdo-hmiic-20261125T140006Z.jpg 2026-11-25T14:00:06Z <out>`: **byte-identical** to `assets/tides/sun-2026-11-25.jpg` (`62857fae…d5bc`) | `tides-rebuild.json`, `summary.txt` |
| Suites touching the changed files | sun-globe 103/0, skycraft-ui 77/0, moon-minirf-ui 118/0, moon-lamp-ui 108/0, moon-diviner-ui 178/0, moon-lolapts-ui 125/0 (retained 12b input staged) | `logs/a05bdc1/clean/` |

**History, kept:**
- The rev 1 first-pass break log (`ref-breaks-first-pass.log`), in which `no-gen` and `recent-paints` passed.
- The `a05bdc1` NOT-CAUGHT rows above.

**Not rerun for rev 2:** the broad sweep from rev 1 (Moon globe and path, Sky, Tides UI and nav). Rev 2 changed `sunglobe.js`, `sunref.js`, `parkerdata.js` and `sunref.css` (all exercised above), plus wording inside the Sun sections of `sun.html` and `sources.html` (checked by the suites above that read `sources.html`). Animals stays pending for RC, as before (not counted as passing).

**Source snapshot.** `sun-ref-ui-db39325-src.tgz` is `git archive db39325` of the following, with `ARCHIVE-SHA256SUMS` inside it per file:
- the page: `sun.html`, `sunref.js`, `sunglobe.js`, `parkerdata.js`, `sunref.css`, `craft.js`, `sources.html`;
- `assets/sun/`;
- the builders, tests and runner: `phase1/sunref/`;
- the suites: `phase1/sun-reference-ui.test.cjs`, `phase1/parker-data-ui.test.cjs`, `phase1/sun-globe.test.cjs`;
- the Tides builder and its source: `phase1/tides/build_sun_reference.cjs`, `phase1/tides/source/`;
- the hub fixture the Parker suite runs: `phase1/skycraft-fixture.mjs`, `phase1/worker.js`, `phase1/skycraft/catalogue/craft-sun-2024-12-R1.json`.

The retained scientific inputs are not duplicated: they stay pinned by hash and on Chad's Mac.

## 6. Other points from your review, carried

- `_probe` stays a narrow test aid, documented in the code. The tests restore every texture, uniform and output setting they change, and dispose their probe textures.
- A cached reference stays live after choosing Recent (2 textures). That is deliberate: it is a cache for switching back. Repeated switching keeps the count at 2 (E2).
- The Animals byte pins remain pending for RC. They are not counted as passes; the main baseline is to be re-established at RC.
- Loading starts when globe.gl is ready, with the startup library timeout (12 s) kept separate, as you accepted.

## 7. Next

Your recheck. Then RC only on Chad's word.
