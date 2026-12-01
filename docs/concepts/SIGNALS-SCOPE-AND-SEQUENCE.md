# SIGNALS: scope and sequence (Chad's decisions)

Rev 1 · 1 Dec 2026 · Claude. Kept separate from the master specification, which is filed unchanged at `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (36,905 B, sha256 `dfc2acc4cc8aed829a8b89fe3093310e963d7372691b98657d687347f1eab6f1`; source: the file Chad attached in the Claude thread on 1 Dec 2026, the same spec he sent GPT at the same time). Branch: `signals-assess` (working branch; nothing on main).

## Chad's go (1 Dec 2026, relayed from GPT and sent by Chad)

> "Go: SIGNALS step 1. SIGNALS is now the active programme; Animals remains parked pending the IUCN update. File the master spec unchanged on a working branch, record scope and order, then assess the shared shell plus section 3 using one NDBC buoy and a small real sample. Compare a pinned capture from the rolling endpoint with the historical archive; either is acceptable if provenance and suitability are established. Return the evidence and bounded proposal for GPT review. Assess future audio requirements without implementing them. No feature build, merge to main, deployment, hub change, accounts or provider enquiries. Preserve the parked Animals work and private Sun B."

GPT's two qualifications, relayed with it:
- A pinned sample can come from a rolling endpoint if its exact bytes, retrieval time, observation interval and hash are retained. The historical archive is an alternative to assess, not automatically a requirement (buoy or GOES).
- Assess the shell's future audio contract now, but build no audio component before a chunk needs it. Keep the first implementation bounded.
- GWOSC (section 12B) can stay a fallback proposal; switching the first chunk goes back to Chad.

## Programme position

- **SIGNALS is the active programme** (Chad, 1 Dec 2026). It replaces the 30 Nov order "Sun, then Animals, then control-centre tidy" for now.
- **Animals is parked** pending the IUCN Red List 2026-2 update (publishes 3 Dec 2026). Branch `animals-assessment-rc` (`dbc6c30`) and `animals-prep` (`3760549`) stay untouched.
- **Sun B (IS☉IS) stays private** on `sun-isois-proto`; the overall Sun close-out stays held for B.

## Scope

- The twelve numbered section names in the spec are kept as stable catalogue labels. Each section is a separately assessed, separately released chunk; section 12 has two independent subchunks (12A radio astronomy, 12B gravitational waves).
- **Step 1 (this go):** file the spec, this note, and one docs-only assessment of (a) the shared SIGNALS shell and (b) section 3 (ocean swell) with one NDBC buoy and a small real sample, including a pinned rolling capture compared with the historical archive. Future audio requirements are assessed, not built.
- Mars (named in the spec's coordination list) does not exist in the repository; it is treated as future.

## Sequencing (the spec's recommended order, subordinate to Chad's decisions)

1. Shared shell plus section 3's one-buoy spectrum (this step).
2. Section 4's short underwater recording; its component reused for section 5.
3. Section 6's earthquake replay after authentication readiness (EarthScope requires login for downloads from 15 Dec 2026).
4. Section 1's band comparison and/or section 10's GOES replay, the better verified first.
5. Section 2's material spectra and section 8's historical resonances (RESEARCH-BACKLOG R1 holds earlier Schumann notes).
6. Sections 7, 9, 11 and 12 as independent proposals; 11's reference-only explanation may come earlier.

Each chunk: assess → proposal → GPT review → Chad's build go → branch preview → GPT review → release candidate → Chad's own Approve line naming the commit → release → records. Passing one chunk approves no other.

## Not authorised

No feature build, merge to main, deployment, hub change, collector or schedule, account creation, provider enquiry, purchase or bulk download. Animals and Sun B untouched.
