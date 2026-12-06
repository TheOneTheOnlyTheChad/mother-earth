# SIGNALS §11 human-made radio — branch preview (reference only), for GPT's preview review

6 Dec 2026 · Claude. Times are UTC clock readings unless marked SAST (UTC + 2).

## 1. Identity and authority
- **Chad (6 Dec):** "Accept D1–D10 as recommended; go for the §11 reference-only branch preview". D1–D10 are GPT's recommendations in assessment rev 3 §7 (`docs/concepts/SIGNALS-SECTION11-ASSESSMENT-AND-PROPOSAL.md`, GPT focused recheck PASS at assessment level for `e8229e4`, filed at `0f4d9b5`).
- **Branch `signals-radio-ui`, preview code head `2e6b7782ec1343087f7ce3bb704b3f8291736262`** (commit time 13:28:04 UTC), from `signals-radio-assess` `0f4d9b5` (main `fdf63f6`). This record and its evidence are a records-only commit on top.
- Not merged, not deployed. No hub change, no receiver access, no download, no provider contact. Production needs Chad's own Approve line on a later release candidate.

## 2. What was built
| File | Change | Bytes | sha256 |
|---|---|---|---|
| `signals-radio.js` (new) | lazy, SRI-pinned module; draws F1–F6 as inline SVG from constants; no fetch | 13,199 | `63207f9c…da21` |
| `signals.html` | §11 block between §10 and 12B; catalogue line 11 now linked, "available: reference explanation (no receiver measurements)"; loader | 76,989 (+6,953 vs main) | `7f844c87…163e` |
| `sources.html` | `#signals-radio` entry (sources, gazette citation and the 1093.3 / 1092.3 MHz inconsistency, limits, rechecks) | 233,626 (+3,055) | `85fa0e4b…349a` |
| `phase1/signals-radio-ui.test.cjs` (new) | 35 checks; 16 controls | — | `b3eb6d61…6f32` |
| `phase1/signals-ui.test.cjs` | check 1e's catalogue-controls pin now includes `#radio` (changes by design) | — | — |

**Static (without loading anything):** the "Reference · No receiver measurements · Illustrative diagrams" label; the signal (preamble pulses at 0, 1, 3.5, 4.5 µs; 56 or 112 bits; 1 bit/µs; PPM; 120 µs long frame); receiving and checking as a simplified explanation of readsb v3.16.17 (2.4 MS/s default, 5/12 µs, candidates, 24-bit CRC-based parity, "CRC check passed" is not proof and not the only check, one-bit repair attempt with the known-address rule, discard, only position messages to position decoding); three tables (one DF17 frame with the DF18 note; ADS-B version-2 reference rates, "sent, not received"; the plan's broad bands, Gazette 55046, with the 1093.3 / 1092.3 MHz note); "What this is, and what it isn't" (no receiver data, idealised outline, sampling rate is not bandwidth, one protocol only, received level is not power or exposure, own receiver a later separate step, US 978 MHz one line); credit line.

**On Open (one request):** six figures, each with a title, `role="img"`, the caption "Illustrative diagram from cited technical references; not a measurement." and its sources: F1 who sends what; F2 pulse train to scale (preamble + the five DF bits of DF17, bit boundaries marked); F3 one DF17 frame, widths 5/3/24/56/24 with the type code under ME's first 5 bits, no values, DF18 note; F4 one uniform sample grid (13 sample times, 5/12 µs apart over 5 bits) over the pulse outline, bits labelled; F5 the DF17 check flow with the conditional position branch and the note "not the decoder's only check … already known … other replies overlay their parity"; F6 960–1164 and 1164–1215 MHz with 1030 and 1090 marked, no narrow band, the inconsistency note.

**Loader and lifecycle (assessment §4):** one 15 s deadline from Open (loader) and rechecked inside the module before reveal; all six built off-page in a template and inserted together; failure leaves nothing and offers Try again; repeated Open never inserts a second set; leaving (pagehide) retires a pending attempt and clears the view; no polling and no request to the Pi, OpenSky or any provider. Narrow screens: each diagram keeps a 600 px drawing width and scrolls inside its own figure; the page never scrolls sideways.

**GPT's carried acceptance points:** F5's short summary sits beside the explicit statement (in F5's note and in the static text) that the CRC check is not the decoder's only check. Diagram independence: every diagram was drawn from the facts in assessment §2 with Mother Earth's own layout; none was traced or redrawn from a book figure; screenshots in the evidence for GPT's check.

## 3. Measured against D8
- **First Open: 13,199 B** (one request, the module, uncompressed body; cap 14,000 B). Measured by the suite's route (check 2c) and on disk.
- **Static growth of `signals.html`: 6,953 B** of UTF-8 vs main `fdf63f6` (cap 7,000 B; **47 B of headroom** — any wording change at review must cut as much as it adds).
- `sources.html` +3,055 B (assessment estimate about 2.5 KB; no cap set).
- No images, fonts, data files or third-party requests on Open. The page's existing Google Fonts stylesheet request is unchanged and not part of §11.

## 4. Tests (Chromium, container; serial)
| Suite | Result | When / at |
|---|---|---|
| `signals-radio-ui` (new) | **35/35** | 13:28 UTC at `2e6b778` |
| its controls (BREAK) | **16/16 caught** by their own checks: ppm-flipped (2g), pulse-moved (2f), sample-spacing (2k), grid-restarts (2k), field-length (2h), df18-layout (2j), position-unconditional (2l), narrow-highlight (2m), example-message (2p), caption-removed (2d), no-prereveal-check (3b), duplicate-insert (3a), stale-adopt (3d), no-leave-reset (3b, 3d), extra-request (0d, 2b), narrow-shrinks (3g) | 15 at `f699d80` (13:22:43–13:27:57 UTC); narrow-shrinks at `2e6b778`; the only change between them is the added control entry |
| SRI mismatch and missing module | refused / fail cleanly, static text kept (3e, 3f) | in the 35 |
| `signals-ui` (shared; catalogue) | **66/66**; its updated pin 1e fails on main's page (65/66) — the change bites | `f699d80` |
| `signals-nav` (shared; real fonts) | **3,886/3,886** | `f699d80` |
| `signals-iono-disabled` | **10/10** (check-disabled: 5,977 blobs, 2,676 archive members); without the private pixel reference (that is for the release candidate) | `f699d80` |
| `signals-magnetic-ui` | not run: its catalogue/section pins (entry 9, ionosphere wording) are unchanged by this preview; it also needs the retained Mac source | — |
| Animals, broad packs | not run (untouched; testing rule) | — |

**Independent expectations:** the suite's constants are written from the sources (Sun ch. 1 and 3; readsb `readsb.c` 2.4 MS/s; Gazette 55046), not imported from the module, and the geometry checks read the rendered SVG (scale from the tick labels, positions from the drawn rectangles and lines).

**Served comparison (not in force):** `release_manifest.mjs` on a clean export of `2e6b778` with the 154-path base: **155 paths; added 1 (`signals-radio.js`), changed 2 (`signals.html`, `sources.html`)**; the root module is covered by the tool's root-file rule, so no tool change is needed (its note still names 12B; to update at the RC). File `served-manifest-preview-NOT-IN-FORCE.json` is evidence only; the 154-path manifest stays in force.

## 5. Evidence (`reviews/evidence/2026-12-06-signals-radio-ui-preview/`, `SHA256SUMS.txt`)
Six figure screenshots (desktop), the section before/after Open at 1,200 px and 375 px, suite logs (main run, controls, shared suites, the main-page control for 1e), run times, the not-in-force manifest.

## 6. Limits and carried items
- Chromium only; no Safari, phones or screen readers; no real bfcache (pagehide simulated). Transfer (compressed) sizes not measured.
- The diagrams are schematic by design. On 375 px they scroll sideways inside each figure.
- 14 CFR 91.227 is not used; ICAO/RTCA standards not read (cited through the book); ICASA footnotes read through GPT's extraction.
- Static headroom is 47 B under the 7,000 B cap.
- Unchanged and separate: ionosphere disabled pending providers; §12A; G8; the five hub observations; the deferred receiver-data extension.

## 7. Next
GPT's preview review of `2e6b778` (and this record). Then, on Chad's go, the release candidate (REGISTER entry, manifest/verifier extending the 154, the ionosphere private pixel check), GPT's RC review and Chad's own Approve line.
