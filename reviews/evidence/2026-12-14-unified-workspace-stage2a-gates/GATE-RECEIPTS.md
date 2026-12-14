# Unified Workspace Stage 2.a — gate receipts after Chad's disposition (14 Dec 2026)

**Tree:** `uw-stage2a-proof` at `f99814e5`. Main is unchanged at `3b0b531d`. Nothing is merged or deployed.

## Chad's decision, 14 Dec 2026

Chad accepted GPT's scoped Option B as the new current limits:

| Limit | New current value |
|---|---|
| GW module | 33,000 B |
| S2 pair | 16,500 B |
| Soundscape | 16,000 B |
| `signals.js` integration delta | 3,000 B |

The soundscape first-use limit stays at 265,000 B, and every other limit is unchanged. He also asked for GPT's narrow guard replacement, keeping byte-identity for the sound assets, and for diff confinement to be made deterministic.

**What changed in the tests.** Each suite's current limit changed, and its row label names the released limit beside the new one. The release receipts are untouched.

**soundscape 0i** was one compound row. It is now three:

| Row | What it checks |
|---|---|
| **0i-a** | The sound assets (FLAC, PNG, SOURCE) are still byte-identical to the frozen base `be06388`, unchanged from the original guard. |
| **0i-b** | The §4 module is the reviewed bytes, and the reviewed diff starts from the frozen base. |
| **0i-h** | The original compound premise, unchanged, measured from Git objects on its reviewed C8 pair `bba73d2` / `be06388`. |

**swelldir 0i** now does the following:
- Takes out exactly the four reviewed Unified Workspace fragments, each of which must occur exactly once.
- Then takes out the C4 bridge and repair. Everything that remains must be byte-identical to the released file.
- **0i-h** keeps the original premise on its C4 pair `ec8c2f8` / `74c07b5`.

**Confinement v2.** `phase1/uw/diff-confine.mjs` and `phase1/uw/approved-files.json`:
- The checked basis is now the full sha256 and size of the base bytes and of the reviewed candidate bytes, read with `git cat-file` from Git objects. The text of a diff is no longer used.
- The ledger is anchored to the reviewed head `85d2631f`. `--record` refuses to run without a candidate id.
- The v1 ledger is kept, and `--legacy` reproduces it: 7 of 7 hashes with an explicit `--abbrev=8`, and 0 of 7 with 7. This is the portability defect GPT found.

## Receipts

**Affected suites, normal page:**

| Suite | Result |
|---|---|
| gw | 179 / 0 |
| S2 pair | 89 / 0 |
| soundscape | 82 / 0 |
| swelldir | 83 / 0 |

These are in `suites/`. On the previous round's tree the same suites stood at 178 / 1, 88 / 1, 78 / 2 and 80 / 2.

**The suites' own fault controls for these four suites:** all 22 are caught on this tree, each failing rows its normal run passes. They are in `suite-faults/`.

**Gate faults:** all 8 caught by their named row (`gate-faults.txt`, logs in `gate-faults/`). Each fault was applied to a full copy of the tree and the suite was run against it.

| Fault | Row that caught it |
|---|---|
| An unreviewed §4 module edit, properly restamped | 0i-b |
| A protected sound asset edited | 0i-a |
| An unreviewed `signals.js` edit outside the reviewed patch | 0i |
| A reviewed Unified Workspace fragment altered | 0i |
| GW 33,000 B exceeded | 1h |
| S2 pair 16,500 B exceeded | 0d |
| Soundscape 16,000 B exceeded | 0e |
| `signals.js` delta 3,000 B exceeded | 0f |

**Pin, key and confinement controls:** all 22 behave as expected (`pins-faults.txt`):
- the 18 from the last round;
- D1: v1 is reproduced only with an explicit abbreviation length;
- D2: v2 accepts the reviewed bytes under hostile local Git settings (abbrev 12, histogram, rename detection);
- D3: one changed byte fails v2;
- D4: `--record` refuses without the reviewed candidate.

**Checks on this tree:**
- `stamp --check`: exit 0.
- `keys-check`: exit 0.
- Confinement v2: OK for all 7 files.

**One side effect, restored after each run.** The `signals-swelldir-ui` suite rewrites a committed screenshot each time it runs (`reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`). This happens on the baseline too; it is not caused by this work. I restored the file after every run and never committed it.
