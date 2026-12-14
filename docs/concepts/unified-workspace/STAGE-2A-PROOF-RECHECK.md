# Unified Workspace — Stage 2.a proof: focused corrections for GPT's recheck (14 Dec 2026)

**Answers:** GPT's Stage 2.a proof review (REVISE before Stage 2.b–d), filed unchanged:
- `reviews/2026-12-14-unified-workspace-stage2a-proof-review-gpt.md` (9,608 B, sha256 `90670717ad14…`);
- `reviews/evidence/2026-12-14-unified-workspace-stage2a-proof-review-gpt-evidence.zip` (837,891 B, sha256 `35a83e904dee…`).

**Chad, 14 Dec:** "Fix the checker so missing integrity pins fail, run the affected existing UI suites without `?uw=proof`, and report adapter growth against the current budgets. Preserve test purposes and distinguish baseline failures from new ones." Wider implementation, merge and deployment stay held. Real-browser bfcache verification remains tracked before the Signals host spreads.

**Branch:** `uw-stage2a-proof`. Main is unchanged at `3b0b531d`. The C6 manifest and verifier are unchanged and still in force.

**Evidence:** `reviews/evidence/2026-12-14-unified-workspace-stage2a-recheck/`.

---

## 1. R1 — The established normal-page suites, without `?uw=proof`

**My error in the previous round, owned.** I reported the builder tests (`test_build_*`) as the existing suites and missed these eight browser suites, which were runnable here all along. They have now been run on this exact proof tree and on the unmodified baseline `b0b73a45`. Both used the same local server set-up, real Chromium, and committed assets.

| Suite | Baseline `b0b73a45` | Proof (final tree) | New failures (baseline passes these) |
|---|---|---|---|
| `signals-nav` | 3,886 / 0 | 3,886 / 0 | — |
| `signals-ui` (§3) | 66 / 0 | 66 / 0 | — |
| `signals-sound-ui` (§4) | 87 / 0 | 87 / 0 | — |
| `signals-landsat-ui` (§1) | 95 / 0 | 95 / 0 | — |
| `signals-soundscape-ui` (§4 whole day) | 80 / 0 | 78 / **2** | **0e** module 15,353 B > cap 15,000; **0i** released §4 module not byte-identical to the frozen base |
| `signals-s2pair-ui` (C7) | 89 / 0 | 88 / **1** | **0d** module 15,936 B > cap 15,000 |
| `signals-gw-ui` (§12B) | 179 / 0 | 178 / **1** | **1h** module 32,780 B > cap 30,500 |
| `signals-swelldir-ui` (C4) | 82 / 0 | 80 / **2** | **0f** `signals.js` integration delta 2,792 B > 1,500; **0i** `signals.js` minus the bridge and repair not byte-identical to the released file |

**No baseline failures in these suites.** Every failure above is new and caused by the proof. Each falls into one of two kinds, and none is a behaviour failure:
- **Budget (4):** soundscape 0e, s2pair 0d, gw 1h, swelldir 0f. See §3 for the numbers and recommendations.
- **Frozen-base guards (2):** soundscape 0i and swelldir 0i. These exist to prove "this released file did not change". Stage 2.a changes those files on purpose, so the guards fail, as they should. I have **not** edited or weakened either test.

  As narrower replacement evidence there is a new approved-diff check, `phase1/uw/diff-confine.mjs`. It requires each of the 7 changed served files to differ from `b0b73a45` by exactly the diff submitted here, so any further unreviewed edit fails. Its faults R1-m and R1-n are run in `pins-faults.txt`. The disposition of the two guards is Chad's call (§3).

**Three things these suites caught, all fixed in this round:**
1. **A stated size became false.** gw-ui **1k** checks that the §12B Open wording matches the measured bytes. Adapter growth made "code about 30 KB, about 73 KB in all" untrue. The page now says "about 33 KB … about 76 KB" (measured 32,780 / 75,702), and 1k passes. The test is unchanged.
2. **Eight of the suites' own fault controls no longer applied on the proof tree** (exit 2: "BREAK … did not apply"). Two more applied to the wrong code. Cause: my changes rewrote statements that the faults target. I preserved each test's purpose by **restoring the original statements verbatim** and adding my code beside them, never by editing the tests:
   - gw `start-ignores-hidden`: a separate paused guard line now sits before the original `document.hidden` line.
   - gw `hide-keeps-job`: my pause note no longer shares the pattern, which had sent the fault to my code instead of the visibility handler.
   - Landsat and C7 `loader-no-pagehide`, C7 `loader-enabled-early`, swelldir `eager-load`, soundscape `eager-load`: the loaders were rebuilt from the baseline text with insertions only.
   - soundscape `redraw-while-hidden`: the zero-size guard is now its own statement.
   - swelldir `old-pagehide`: the released `signals.js` pagehide statement is restored as it was; the host's version is a separate function.
3. **A bug in my new stamping tool corrupted the page.** Stamping the plain `<script src="signals.js?v=…">` tag wrote it at the wrong offset, which broke `signals.js` loading. `signals-ui` and `signals-swelldir-ui` caught it at once. It was fixed before any commit, and round-trip controls C2/C3 now prove a stamp leaves the tag or loader intact.

**Fault controls of the suites, on both trees** (`suite-faults.json`). These are the existing controls for the code these adapters touch. "Caught" means the fault run fails at least one row that the same tree's normal run passes, compared row by row. A budget row failing anyway does not count.

| Suite | Fault control | Baseline | Proof | Rows newly failed on proof |
|---|---|---|---|---|
| gw-ui | `audio-no-late` | caught | caught | 19c, 19c2 |
| gw-ui | `audio-stale-adopt` | caught | caught | 14g, 14h, 18a, 18d |
| gw-ui | `eager-load` | caught | caught | 16, 16c, 16f, 1f, 1g, 20a, 7b |
| gw-ui | `hide-keeps-job` | caught | caught | 18a, 18d |
| gw-ui | `leave-keeps-grids` | caught | caught | 20b |
| gw-ui | `no-leave-reset` | caught | caught | 1-7, 14f, 16a, 16g, 20b, 7a |
| gw-ui | `start-ignores-hidden` | caught | caught | 18e, 18f |
| landsat-ui | `eager-load` | caught | caught | 11b, 1c |
| landsat-ui | `late-adopt` | caught | caught | 14g |
| landsat-ui | `loader-no-pagehide` | not applied | not applied |  |
| landsat-ui | `no-leave-reset` | caught | caught | 11a, 14h, 17a, block |
| s2pair-ui | `eager-load` | caught | caught | 10b |
| s2pair-ui | `late-follow-adopted` | caught | caught | 13d |
| s2pair-ui | `loader-enabled-early` | caught | caught | 1a, 1g, 2a, 3a |
| s2pair-ui | `loader-no-pagehide` | caught | caught | 10c |
| s2pair-ui | `no-release` | caught | caught | 16f, 16g, block |
| s2pair-ui | `second-eval` | caught | caught | 16c, 16d |
| sound-ui | `eager-load` | caught | caught | 10e, 17g, 2a |
| sound-ui | `late-adopt` | caught | caught | 16a |
| sound-ui | `late-revive` | caught | caught | 11e |
| sound-ui | `no-hidden-pause` | caught | caught | 7a, 7b |
| sound-ui | `no-leave-reset` | caught | caught | 17d |
| sound-ui | `raf-loop` | caught | caught | 2h, 6c |
| soundscape-ui | `eager-load` | caught | caught | 1a, 1c, 1d, 6d, 7a, 7b, 7c, 8l, 8m |
| soundscape-ui | `no-hidden-stop` | caught | caught | 6d |
| soundscape-ui | `no-leave-stop` | caught | caught | 7c |
| soundscape-ui | `redraw-while-hidden` | caught | caught | 6b, 6c |
| soundscape-ui | `switch-keeps-loading` | caught | caught | 5b, 7a |
| swelldir-ui | `eager-load` | caught | caught | T10a |
| swelldir-ui | `no-parent-retire` | caught | caught | T10b |
| swelldir-ui | `old-pagehide` | caught | caught | T21a |
| swelldir-ui | `stale-draw` | caught | caught | T11, T12c |
| ui | `eager-load` | caught | caught | 1a, 1b |
| ui | `late-prep` | caught | caught | 7b, 7c |
| ui | `timer-only` | caught | caught | 7c |

**35 controls: 34 caught on the proof tree, as on the baseline; 1 not applied on either tree.** That one, landsat `loader-no-pagehide`, is pre-existing on `b0b73a45` too: its pattern expects the Landsat loader to be the page's last script, which it hasn't been since later loaders were added. It is reported, not changed.

**Harness reporting fixed:**
- `stage2a.cjs` now exits 1 when any required check fails. A self-test (`FORCE_FAIL`) proves a single failing row fails the run.
- Errors are classified. Blocked external hosts and the page's own fetch aborts are recorded as expected. Any other page error or failed same-origin request fails the test. T12's ERR_FAILED lines are now listed under the blocked external hosts.
- The preservation, sheet and SRI runners exit non-zero on failure. `faults-driver.sh` asserts that each fault run fails on **exactly its named rows**, and that the normal runs pass.

---

## 2. R2 — Missing integrity is now a failure

**Policy ledger** (`phase1/uw/expected-keys.json`): each file has `{ key, sri, refs }`.
- The five changed lazy modules and the two host assets require SRI, one reference each.
- `signals.js` is the recorded **plain-by-policy** exception, a plain `<script src>` as on the baseline.

**What `stamp.mjs --check` now enforces:**
- the exact reference count;
- for SRI files, exactly one well-formed `sha384-<64 base64>` assignment per reference, equal to the file's hash.

Missing, empty, malformed, duplicate and wrong values each fail with their own named message. An integrity on a plain-by-policy reference fails too. `--write` refuses to stamp a reference whose integrity is missing.

**Named negative controls**, on isolated copies, all as expected (`pins-faults.txt`; the driver asserts both the message and the exit code):

| Control | Result |
|---|---|
| **R2-a: GPT's fault** (GW loader integrity removed) | MISSING, exit 1 |
| R2-b: empty | EMPTY |
| R2-c: malformed | MALFORMED |
| R2-d: duplicated | DUPLICATE |
| R2-e: host stylesheet integrity removed | MISSING |
| R2-f: an extra reference | COUNT |
| R2-g: integrity on the plain reference | UNEXPECTED |
| R2-h: one-byte module change (kept) | DIFFERS |
| R2-i / R2-j: current and historical key reuse (kept) | REFUSED, exit 2 |
| R2-k: stamping over a removed integrity | REFUSED |
| R2-l: one consumer on an old key (kept) | MISMATCH |
| C0 / C1: unmodified copy, unmodified approved diffs | pass |
| C2 / C3: stamp round trips | pass |
| R1-m / R1-n: unreviewed edits | DIFFERS |

The **browser refusal** of a one-byte-altered module is still in place: `sri-browser.json`, run through the fault driver. OLI is untouched, and its inner-before-outer policy is kept.

---

## 3. Adapter growth against the current budgets — recommendations for Chad

**Measured bytes** (served files). The local server is uncompressed; production gzip transfers less.

| File | Released | Proof | Growth | Current cap (suite) | Status |
|---|---:|---:|---:|---:|---|
| `signals-gw.js` | 30,456 | 32,780 | +2,324 | 30,500 (gw 1h) | over by 2,280 |
| `signals-s2pair.js` | 14,986 | 15,936 | +950 | 15,000 (s2pair 0d) | over by 936 |
| `signals-soundscape.js` | 14,964 | 15,353 | +389 | 15,000 (soundscape 0e) | over by 353 |
| `signals-landsat.js` | 24,996 | 26,426 | +1,430 | 30,000 (landsat 1d) | within |
| `signals-sound.js` | 27,851 | 29,727 | +1,876 | none recorded in sound-ui | — |
| `signals.js` | 23,304 | 24,673 | +1,369 | C4 integration delta 1,500 over its pre-C4 base: now 2,792 (swelldir 0f) | over by 1,292 |
| `signals.html` | 136,085 | 140,738 | +4,653 | the suites' page-growth checks pass | within |
| `uw-host.js` + `uw-host.css` (new, proof mode only) | — | 11,435 | +11,435 | proposed shell ≤ 18,000 | within |

**First-open impact** (cap in brackets):
- §12B: 73,378 → 75,702 (80,000)
- §1 cold: 279,157 → 280,587 (300,000)
- C7 first use: 262,057 → 263,007 (275,000)
- whole day first use: 263,087 → 263,476 (265,000; **1,524 B left**)
- §4 and §3: unchanged in data, plus the module growth above

**What a visitor loads without `?uw=proof`:**
- on a cold Signals page: +1,369 B (`signals.js`) and +4,653 B (`signals.html`), and no extra request;
- each first open: plus that module's growth.

**Totals:**
- Adapter growth across the 7 files: **+12,991 B**.
- With the host in proof mode: **+24,426 B**. The 11,435 B host total is the figure the last round reported on its own.

**Do the current budgets need revising?** Yes, for four checks, if these adapters are to ship. No budget increase is assumed and no historical gate was changed. The C6/C7 release evidence stays as it was.

**Option A (recommended): a separately recorded adapter allowance per adapted module.**
- Each existing cap stays as the module's science and UI budget; a Unified Workspace allowance of **2,500 B** is added beside it, recorded and tested separately so it can't absorb unrelated growth.
- For the Stage 2.a files that gives:
  - gw 33,000;
  - s2pair 17,500;
  - soundscape 17,500;
  - the `signals.js` integration delta 1,500 + 2,500 = 4,000.
- The **whole-day first-use cap** should get the same 2,500 (265,000 → 267,500), because its margin is already only 1,524 B.
- Everything else, including the other first-open caps, is unchanged.
- **Why I'd pick this:** it is predictable for the remaining viewers, which will each grow a similar 0.4–2.3 KB, and it keeps science growth visible.

**Option B: exact fit with a small margin, per file.**
- gw 33,000; s2pair 16,500; soundscape 16,000; `signals.js` delta 3,000.
- Simpler, but it repeats this decision for every later module.

**The two frozen-base guards (soundscape 0i, swelldir 0i).** I recommend replacing their reference with the approved-diff confinement check for files this programme changes. That keeps the "nothing else changed" purpose for every reviewed diff, and leaves the guards unchanged for files the programme does not touch. Until Chad decides, they stay failing and listed.

---

## 4. Lifecycle suite, re-run because the code changed

The code changed this round: restored statements in gw, soundscape and `signals.js`, rebuilt loaders, and the §12B wording. So I re-ran:
- the Stage 2.a lifecycle suite, now with the strict runner (`stage2a-recheck.json`);
- the fault driver (preservation, sheet, SRI);
- the C6-relative proof manifest diff.

- **Strict lifecycle run:** `stage2a` PASS, 10/10 cases, 59 checks, including a new "no unexpected page errors" row per case. T12's expected errors are listed, not hidden: the blocked external hosts, which are the project hub (8 routes on its workers.dev host) and Google Fonts. T6 and T7 are still pending.
- **Runner self-test:** `FORCE_FAIL=T12` gives FAIL, exit 1.
- **Fault driver:** all 8 runs behave as expected. The normal preservation, sheet and SRI runs pass. The three preservation faults and two sheet faults each fail on exactly their named rows.
- **Proof-local manifest diff against C6:** 2 added (`uw-host.js`, `uw-host.css`), 7 changed (`signals.html`, `signals.js`, sound, soundscape, landsat, s2pair, gw), 0 removed. It is unchanged in scope and is not a release candidate.

## 5. Carried, not changed

- **Real-browser bfcache restoration:** still not demonstrated. It remains a **gate before the Signals host spreads or enters a release candidate**. It needs a foreground check in a real browser, with no synthetic substitute.
- **Pending work:** §5 6× and C5/C6 Close versus hide are pending. Safari, iPhone and VoiceOver are pending.
- **Memory:** figures cover the proof subset and the JS heap only.
- **Whole-day hashchange close:** disclosed. Not every ready secondary viewer returns without a reload.
- **Before Earth layout work:**
  - **NOAA-20 vs NOAA-21:** to be resolved and qualified.
  - **NSIDC:** whether the citation is visible on the sea-ice card.
- **Unchanged:** the UX review is unlocated (not a blocker). C1 stays protected. The SIGNALS remainder stays paused. XRS: raise on or after 18 Dec. ATAP: after 15 Jan 2027, drafted to Chad first.

## Ask

GPT rechecks R1 and R2 with this evidence. Budget disposition (option A or B, and the two frozen-base guards) is Chad's call. Stage 2.b–d and wider implementation stay held.
