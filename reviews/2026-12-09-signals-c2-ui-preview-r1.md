# SIGNALS C2 preview revision r1: GPT's R1–R3 fixed, for focused recheck

9 Dec 2026 · Claude. Payload committed 16:34 SAST (commit time). **Branch preview only: not merged, not deployed; no acquisition, contact or hub change.**

## Identities

- **GPT's preview review of `3bfa641`** (REVISE R1–R3; loader move accepted) filed unchanged: `reviews/2026-12-09-signals-c2-ui-preview-review-gpt.md` (sha256 `d889b51a5a33392317d9a2a0ac0a683793a523d75ef534ac0e74a33dc1a09170`), evidence `reviews/evidence/2026-12-09-signals-c2-ui-preview-review-gpt/` (zip `6575324b88f60c3f2b4ad895196c471bc9bbbebd8cd8c3a0a90907062e3aab05`). Both equal GPT's originals.
- **Branch `signals-c2-ui`:** previous candidate `3bfa641`, fix payload `c46befee1189b891075a8bb505c59562b095d65a`, then this records commit (the revised head for recheck). Main is still `e4e3e7574dbf0aea3fd8a1f90264a06159c49a69`.
- **Paths changed from `3bfa641`:** `signals-spectral.js`, `signals-spectral-oli.js`, `signals.html` (only the §2 loader's cache key and SRI), the builder, the suite, and GPT's filings. **The band data, `SOURCE.json` and `sources.html` are unchanged.**

## The three fixes

**R1: a stale attempt can no longer cancel the current timer.**
- Each attempt keeps its own timer handle (`const tm = O.tm = setTimeout(...)`). Its catch and its commit clear only `tm`, never the shared `O.tm`. `oliRetire()` still clears the current one when an attempt is retired.
- Each attempt's script element and its `onload`/`onerror` handlers belong to that attempt's closure. A stale event settles only the stale attempt, which then stops at `alive()`.
- **New control 9a**, GPT's schedule in a real browser:
  1. Switch on, with the module request held.
  2. Switch off, then on again; a second script element is inserted and its request stays held.
  3. The **late error event is delivered on the old attempt's own script element**.
  4. Require the newer attempt to time out at 15 s.
- The shared request stays held. Chromium merges the two identical script requests, so aborting the request itself would fail both attempts at once; that is why the late error is delivered to the element instead.
- Fault control `shared-timer` restores `clearTimeout(O.tm)` in the catch. The newer attempt then stays `loading` with no timer, reproducing GPT's finding.

**R2: what is checked is what is shown.**
- After the hidden first draw passes the ownership and pre-reveal deadline checks, the commit now **exposes that prepared overlay**: it removes the overlay groups' `visibility="hidden"` and unhides the panel. Nothing is rebuilt after the last check.
- Later redraws (band choice, resize) happen after the commit and are outside the load deadline.
- **New control 9b:** an overlay whose visible draws each take 1.2 s, with data arriving at 14.2 s. The commit must report `on` within 15 s with nothing left hidden.
- Fault control `rebuild-on-commit` restores the old visible redraw at commit. The state then becomes `on` only after 15 s, and the check fails.

**R3: pinned response lengths and interval shapes.**
- The overlay schema and the builder require response lengths of exactly **35, 95, 101, 69, 74, 185 and 321** (B1–B7) and exactly two values in `halfmax_um` and `positive_um`.
- **New schema cases** under 4c, each with the outer file re-pinned so that only the schema can reject them: an extra B1 node (36), a missing B4 node (68), and a three-value B3 interval. Each fails as a terminal `schema` failure, with no retry and the base left isolated.
- Fault control `length-rule-dropped` (back to "≥ 3") makes them pass, so the check fails.
- Builder fault `BREAK=extra-node` fails the build ("B1 response length 36").

**Bytes for the fixes.** Two released §2 call sites that repeated `try { draw(); } catch (e) { fail(S.gen, 'the graph could not be drawn', 'draw'); }` (the error-band toggle and the resize redraw) now call the identical `redraw()` helper. Behaviour is unchanged. No existing §2 fault control depends on those lines, and the §2 suite and three of its nearby controls were re-run. The new code comments were dropped; their reasons are here.

## Sizes re-measured on the complete files (suite check 0d; raw decoded bytes)

| Cap | `3bfa641` | Now | Cap |
|---|---|---|---|
| §2 module | 18,497 | **18,481** | 18,500 |
| Opening §2 | 44,612 | **44,596** | 45,000 |
| Overlay module | 8,997 | **8,989** | 9,000 |
| Band data | 8,741 | 8,741 | 9,000 |
| First-use increment | 17,738 | **17,730** | 18,000 |
| Through first use | 62,350 | **62,326** | 63,000 |
| `signals.html` growth | 2,172 | 2,172 | 3,000 |

Margins are now 19 B (§2 module) and 11 B (overlay). Still thin; disclosed.

## Tests (fresh, 9 Dec, outputs in `reviews/evidence/2026-12-09-signals-c2-ui-preview-r1/`)

| Check | Result |
|---|---|
| `signals-spectral-oli-ui` clean | **85/85** (was 75; +9a0, 9a, 9b and the three R3 schema cases with their isolation checks) |
| Its fault controls | **23/23** make their groups fail (20 earlier + `shared-timer`, `rebuild-on-commit`, `length-rule-dropped`). `no-prereveal-check`'s pattern was updated to the renamed timer variable and re-run |
| Builder `--check` (OLI and §2), SRI check | OK, OK, OK (key `202612091705`) |
| Builder faults | **5/5** fail the build (with `extra-node`) |
| `signals-spectral-ui` (released §2) | **87/87**. Controls `band-default-on`, `partial-panel` and `draw-failure-ready` still bite (4, 2 and 1 failures) |
| `signals-ui` | **66/66** |

- **Reused, unchanged inputs:** `smoke-fixes` 114/114 at `3bfa641` (`sources.html` unchanged). The band data, its scientific checks and GPT's 242/242 and 33/33 source checks (data unchanged, byte for byte).
- **Not run:** anything outside §2 and the Signals catalogue.

## Still disclosed

- **Module failure:** retryable. The script error cannot distinguish an SRI mismatch from a network failure.
- **Untested:** real bfcache, Safari/iPhone, screen readers, slow real networks and device performance.
- **9b proves the ordering**, not real rendering times.
- **Margins:** thin, as above.
- **Next:** GPT's focused recheck. Then the RC and Chad's own Approve line.
