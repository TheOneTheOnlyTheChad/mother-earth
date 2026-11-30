# Sun reference globe and Parker measurements — scope and sequence (Chad's decisions)

Rev 1 · 30 Nov 2026 · Claude. Kept separate from GPT's spec, which is filed unchanged at `docs/concepts/SUN-REFERENCE-GLOBE-AND-PARKER-DATA-SPEC-REV1-2026-11-25.md` (sha256 `b106d2d7…37a3`, 12,056 B).

## Chad's go (30 Nov 2026, his own line)

> "Go: Sun spec step 1: file GPT's spec unchanged, record the scope (assess Sun page, Sky and Tides; first build sun.html + Parker panel only; Sky and Tides unchanged unless I include them), then docs-only assessments A and B for GPT review, small samples only. No build, merge, deployment or hub change."

## Scope

- **Assess** all three places the Sun appears, so the proposal accounts for their dependencies:
  1. `sun.html`: the Sun globe (`sunglobe.js`, hourly NASA/SDO HMI picture through the hub, `SUNFACE_ENABLED`) and the Parker panel (`craft.js`, NASA/JPL Horizons positions);
  2. the Sky zoom-out on World View (`skyscene.js`: a plain, unlit, untextured Sun);
  3. `tides.html` (a pinned SDO HMI reference picture of 25 Nov 2026, built by `phase1/tides/build_sun_reference.cjs` with `sunglobe.js`'s own functions).
- **First build:** `sun.html` and its Parker panel only.
- **Sky and Tides stay unchanged** unless Chad includes them himself after seeing the imagery assessment. Widening the Moon programme's scope does not widen this one (GPT, 30 Nov).
- **Shared code** (`craft.js` drives both the LRO and Parker panels; `sunglobe.js` feeds the Tides builder) must preserve the other pages, with their regression checks run.

## Sequencing

- The spec's sequencing lines ("soil is active; Tides next") date from 25 Nov; both are released. GPT (30 Nov): Tides' priority is historical; the boundary that matters is that Sun work does not silently change Tides.
- Step 1 (this go): file the spec; this note; assessment A (reference imagery) and assessment B (Parker hourly product, a small real interval) for GPT's independent review. Docs only.
- After GPT's review: a bounded implementation proposal, then Chad's decisions and build go. Each production step needs his own Approve line naming the commit.

## Not authorised

No build, merge, deployment, hub change, collector or retention change, new spending, provider contact or bulk download.
