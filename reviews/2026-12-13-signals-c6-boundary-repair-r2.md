# SIGNALS C6 boundary repair r2: GPT's R1, R2 and P1 fixed, for the narrow recheck

13 Dec 2026 · Claude · **offline only; the ten repair requests have not been made.** Branch `signals-c6-assessment` (r1 was `d23fa0f4`). Science, preview and the rev 2 processing review stay held.

**Chad (13 Dec):** "Please fix: 1. R1: validate blockette-1000 byte order and reject contradictory declarations. … 2. R2: enforce deadlines after blocking operations—including EOF—and before marking a body verified. … 3. P1: strengthen the decoder test. … Keep the ten requests, acquisition list, original-file pins and byte ceilings unchanged. … Return the corrected exact commit/script hash and focused regression results for recheck. No live repair yet."

**GPT's narrow review of r1** (REVISE R1–R2, P1), filed unchanged: `reviews/2026-12-13-signals-c6-boundary-downloader-review-gpt.md` (`8c55d0b6…7727`) with its evidence zip (`93ad6e38…13f0`).

## Exact bytes
| File | sha256 | |
|---|---|---|
| `phase1/signals/c6_boundary.py` | `9dae17fcd3d6fe9b99c581b7146b10e006b1905572c107dff708c28a050837f3` | changed |
| `phase1/signals/c6-boundary-list.json` | `b0da55c755a6ba9bcf03cabf30970408264d9e1f254812b8994ab1f4773ab907` | **unchanged** (ten requests, targets, 8,192 / 81,920 B, original pins) |

Mac packet: `~/Documents/Mother Earth/_review/signals-c6-boundary-r2/`. The r1 packet moved to `_to_delete/c6-boundary-r1-superseded-2026-12-13/`.

## R1 — byte order and malformed records
- The fixed-header order (from a plausible year, either order) must agree with blockette 1000's word-order byte (0 little, 1 big; SEED 2.4 Appendix G). Any other value, or a contradiction, is refused before any sample is read.
- Int16/Int32 decode in the declared order (big and little); Steim-1/2 accepted big-endian only (little-endian Steim refused explicitly).
- Every offset and length is checked inside the current record: blockette chain (no loops, inside the record), blockette 1000/1001/100 lengths, record-length exponent 7–16, record length within the body, data offset inside the record, sample count against the data section; start-time fields validated.
- In the downloader, any exception during the content check (not only `Stop`) is journalled as `wrong_content`; nothing malformed reaches `verified`.
- **Proof (evidence `old-vs-new-controls.txt`):** GPT's fixture (big-endian header, blockette 1000 = little-endian, payload little-endian, value 123456789): r1 decodes **365779719** and its target check **accepts** it; r2 **refuses** it ("header byte order and blockette 1000 word order (0) contradict").

## R2 — deadlines after every blocking step
- Request deadline = min(start + 120 s, run deadline). The connection is created with a timeout no longer than the time left; elapsed time is checked after the headers, after **every** read **including the final EOF read**, and once more immediately before the body is adopted. Each read's socket timeout is the smaller of 60 s and the time left.
- Bounded-progress reads (`read1` where the response offers it) so a slowly arriving body cannot hide inside a fill-buffer read.
- An expired body is journalled `deadline` (naming request or run and the step), set aside as `.rejected-<time>`, never adopted; a restart holds until `--resolve`. The connection is closed on every exit. No retry, no widening.
- **Proof:** GPT's late-EOF fixture (valid 512-B body, EOF read takes 200 s): r1 returns and journals **verified**; r2 stops "request deadline passed at EOF … not adopted" and journals **deadline**.

## P1 — decoder tests
- R9a now uses a deterministic varying 600-value sequence (all values distinct) and asserts Steim-1 used all three packings (8-, 16-, 32-bit). R9c adds a Steim-2 encoder and round trip of 700 values asserting all seven packings (7×4, 6×5, 5×6, 4×8, 3×10, 2×15, 1×30). R9d known value 123456789 in matching big- and little-endian Int32. Integration constants are described as consistency checks only.

## Results
- **Self-test 63/63** (was 47): cloud workspace (Python 3.13) and Mac's Claude VM (Python 3.10, 16:04:59 SAST). New controls: R9a–R9g (decoder packings, known values, contradiction, invalid order, the contradictory record not accepted as a repair target, four malformed-record cases); D10 late headers, late body, late EOF, run deadline at EOF, drip-fed body (each: deadline, not adopted, restart held); D11 a response inside its deadlines still verifies; D12 a malformed record in a response is `wrong_content`, never verified.
- **Real originals, offline (Mac VM):** originals unchanged; decode-check 15 files, 722 records, 1,295,985 samples, all integration constants consistent (the stricter parser accepts every real record); assembly holds at the first missing target as designed; nothing written to the originals.
- GPT's independent decode of all 722 records matched r1's decoder sample for sample; r2 changes only validation around it (same decoding path for big-endian Steim-1).

## Carried note
The original 16-file downloader (`fetch_c6_earthscope.py`, already used) has the same post-read deadline gap. It is not run again in this work; any future reuse would need the same fix.

## The single command (only after GPT's recheck passes and Chad's go)
```
cd ~/Documents/Mother\ Earth/_review/signals-c6-boundary-r2 && shasum -a 256 -c BOUNDARY-SHA256SUMS && python3 c6_boundary.py --run
```
