# Mother Earth: project index (brief, architecture, features, roadmap, archive)

Rev 1, 10 Dec 2026 · Claude. One map of the project: what it is, how it is built, every feature with its governing spec and latest handover or close-out, the roadmap inputs, and how to reach archived material. Paths are repository paths unless marked "Mac".

## 1. Brief
Mother Earth is Chad's personal control centre: one browser globe showing the latest observations of the planet from open feeds, plus dedicated pages, built so that every later page follows the same rules. Promise: **"See what was observed, what differs from its own comparison period, and what remains unknown — including unknown coverage."** Non-commercial, no advertising, no charge; reachable during development, with access to be restricted later. Chad expects at least 20 more major specs before branching into other things. Original brief (30 Oct 2026): `docs/PROJECT-BRIEF.md`; GPT's copy `docs/GPT-PROJECT-BRIEF.md`. Rules: `docs/WORKING-RULES.md`. Process: `docs/workflow/MOTHER-EARTH-WORKFLOW.md`.

## 2. Architecture
- **Pages (GitHub Pages, static):** `index.html` (World View globe, `app.js`, `layers.js`, `style.css`, globe.gl), `sources.html` (Sources and details), `moon.html`, `sun.html`, `timeline.html`, `tides.html`, `animals.html`, `signals.html`. Each feature module is its own file (for example `signals-*.js`, `moon*.js`, `animals-*.js`), loaded lazily with SRI pins where released through a manifest. Served assets under `assets/`.
- **Hub (Cloudflare Worker `phase1/worker.js`, version 0.6.25):** scheduled collectors, D1 (`phase1/schema.sql`), R2 (`latest/`, `ref/`, archives), `/status` and `/health/*` endpoints, catalogue routes (Timeline). The hub is the product; pages are clients. Deploy rule `docs/HUB-DEPLOY-RULE.md`; read-back `phase1/DEPLOYED-HUB.json`.
- **Mac collector (`~/mother-earth`, mac-0.3.5):** ships from aisstream into `/ingest/ships` (launchd `earth.mother.ships`); KEYS.md lives there and in the Mac project folder.
- **Home receiver (Raspberry Pi, ADS-B feeder):** OpenSky receiver; Cape Town station previews (private). Paused while Chad travels.
- **Monitoring:** UptimeRobot (eight monitors on runs, publication, archive, coverage for usgs and firms).
- **Release evidence:** `reviews/` (records), `reviews/evidence/` (manifests, verifiers, logs), `phase1/**` (builders and suites).
- **Records:** `STATUS.md` (dated log), `REGISTER.md` (sources and commercial standing; not served), `START-HERE.md` (current view), `HANDOVER.md` (pointer).

## 3. Features (live unless marked)
| Feature | Governing spec or proposal | Latest handover, close-out or release record |
|---|---|---|
| World View layers (quakes, fires, Kp, CO₂, sea ice, ships, buoys, microplastic, orbital, ocean heat, dust RGB, night lights, wind, aircraft counts, Bare Earth, nature context) | `docs/SPEC-v0.3.md`; `docs/SPEC-orbital-layers.md`; per-layer proposals in `docs/concepts/` (`OCEAN-HEAT-*`, `DUST-RGB-LAYER-PROPOSAL.md`, `NIGHT-LIGHTS-*`, `GLOBAL-WIND-*`, `BARE-EARTH-LAYERS-PROPOSAL.md`, `BUOY-TEMPERATURE-PROPOSAL.md`, `GLOBE-PERFORMANCE-*`) | full START-HERE §1 live lines and §4 thread facts (`docs/archive/boot/START-HERE-FULL-2026-12-10.md`); `reviews/2026-11-11-ocean-heat-release.md` |
| **Unified Workspace & Usability (selected programme 14 Dec; proposal stage)** | `docs/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md` (rev 2 `…-REV2-DRAFT-2026-12-11.md` and rev 1 `…-REV1-ORIGINAL-2026-12-09.txt` preserved as historical input); proposal on branch `unified-workspace-proposal`, `docs/concepts/unified-workspace/` | `reviews/2026-12-14-unified-workspace-programme-selection.md` |
| Control Centre usability | `docs/concepts/CONTROL-CENTRE-USABILITY-BRIEF.md` and its proposals (fire status, legend, withheld lines, freshness wording, widths) | full START-HERE §4ab |
| Nature context (forest alerts, organic-soil emissions) | `docs/concepts/NATURE-CONTEXT-SPEC-GPT-rev1.md`; `NATURE-CONTEXT-PROPOSAL.md`; `NATURE-CONTEXT-SOIL-PROPOSAL.md` | `reviews/2026-11-25-nature-context-handover.md` |
| Sky (two clocks, zoom-out Earth → Moon → Sun) | `docs/concepts/SKY-TWO-CLOCKS-PROPOSAL.md`; `SKY-ZOOM-OUT-*`; `SKY-DISTANCE-ZOOM-FIX-PROPOSAL.md` | full START-HERE §4l, §4m, §4y |
| Moon (globe, LRO path, LRO science programme) | `docs/concepts/MOON-LRO-SCIENCE-BRIEF-GPT-2026-11-25.md`; `MOON-LRO-SCIENCE-PROPOSAL.md`; `MOON-LRO-SCIENCE-CHECKLIST.md` | `docs/concepts/MOON-LRO-SCIENCE-CLOSEOUT.md`; `reviews/2026-11-30-moon-handover-after-closeout.md` |
| Sun (spacecraft, globe, reference globe, Parker data, additions A and C) | `docs/concepts/SUN-REFERENCE-GLOBE-AND-PARKER-DATA-SPEC-REV1-2026-11-25.md`; `SUN-SCOPE-AND-SEQUENCE.md`; `SUN-CHECKLIST.md` | `reviews/2026-12-01-sun-handover-after-additions.md` (overall close-out held for B) |
| Timeline (deep time, What changed, explorer, story, human relatives R4) | `docs/concepts/TIMELINE-CONCEPT.md`; `TIMELINE-TRAVEL-PROPOSAL.md`; GPT spec `docs/archive/project-2026-12-10/concepts/TIMELINE-TRAVEL-SPEC-GPT-rev1.md`; `TIMELINE-STORY-PROPOSAL.md`; `TIMELINE-HUMAN-RELATIVES-*` | `reviews/2026-11-25-timeline-r4-close-out.md`; `reviews/2026-11-24-timeline-closeout-index.md` |
| Tides explorer | `docs/concepts/TIDES-EXPLORER-SPEC-GPT-rev1.md`; `TIDES-EXPLORER-PROPOSAL.md` | `docs/archive/project-2026-12-10/reviews/2026-11-25-tides-close-out.md` |
| Animals (journeys, corridor, satellite picture, penguin census, assessment card, journey context) | `docs/concepts/ANIMALS-CONCEPT-REV1.md`; `ANIMALS-PROPOSAL.md` and the `ANIMALS-*` proposals and briefs | `reviews/2026-12-03-animals-handover-after-assessment-card.md` (standby); queued brief on branch `animals-prep` |
| SIGNALS (twelve sections, overview, completion programme) | `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`; `SIGNALS-SCOPE-AND-SEQUENCE.md`; **plan `SIGNALS-COMPLETION-PLAN.md` rev 2.05 (paused 14 Dec, remainder tracked)**; `SIGNALS-CHECKLIST.md` (compact) | current handover `reviews/2026-12-14-signals-handover-c6-to-next.md` (START-HERE §0); latest close-out and last release close-out `reviews/2026-12-14-signals-closeout-c6.md` (C6 §6 Earth's normal modes, release record `reviews/2026-12-13-signals-c6-release-record.md`, assessment `docs/concepts/SIGNALS-C6-NORMAL-MODES-ASSESSMENT.md` rev 2.1); C7 close-out `reviews/2026-12-13-signals-closeout-c7.md` (Sentinel-2C comparison, assessment `docs/concepts/SIGNALS-C7-SENTINEL2-PAIRING-ASSESSMENT.md` rev 2.5); C5 close-out `reviews/2026-12-12-signals-closeout-c5.md`; C1 close-out `reviews/2026-12-12-signals-closeout-c1.md` (C1 records on the C1 branches); C4 close-out `reviews/2026-12-12-signals-closeout-c4.md`; overview 0d repair `reviews/2026-12-12-signals-overview-histgate-preview.md`; section and completion records in the checklist §2 |
| Branding (Day and night mark) | — | `reviews/2026-12-03-brand-ui-release-record.md` |
| Earth from Space (**unreleased**, branch `earth-from-space-rc`) | `docs/concepts/EARTH-FROM-SPACE-BRIEF.md`; `EARTH-FROM-SPACE-PROPOSAL.md` and its stage proposals | `reviews/2026-11-23-earth-from-space-handover-2.md` |
| Cape Town station (**private previews**, branches `cape-town-*`) | `docs/concepts/CAPE-TOWN-STATION-SPEC.md` (on the branch); `CAPE-TOWN-PUBLIC-AIRCRAFT-PROPOSAL.md` (on `cape-town-public-proposal`) | full HANDOVER §1 "OTHER PARKED WORK" (`docs/archive/boot/HANDOVER-FULL-2026-12-10.md`) |
| Restricting access (**parked**) | private assessment, Mac `research/lockdown/2026-11-23-claude/PRIVATE-ACCESS-ASSESSMENT-2026-11-23.md` | memory `areas/private-access.md`; not in Git by design |

## 4. Roadmap inputs (nothing here is selected)
- **Selected 14 Dec (not a roadmap input):** Unified Workspace & Usability, proposal stage (§3). SIGNALS additions paused, remainder tracked.
- Open items across every feature: `START-HERE.md` §6.
- SIGNALS remaining items C1, C7 radar, C9–C12, C14–C16 (C3b optional; D6 deferred; C5 released 12 Dec; C7 Sentinel-2 released 13 Dec; C6 released 13 Dec, closed out 14 Dec): plan §2 and §9; START-HERE §6.2. **C1 is accepted as a protected private preview** (12 Dec; `504a4ded` on `signals-c1-build`, Cloudflare Access, private R2; its assessment, results, preview build doc and GPT reviews live on the two C1 branches, not on main); public activation is gated. The C7 radar (Sentinel-1) docs-only assessment, prepared next on 14 Dec, is **paused** (Unified Workspace selected the same day); all SIGNALS items above are paused and tracked.
- Research backlog R1–R10: `docs/RESEARCH-BACKLOG.md`; backlog view `docs/BACKLOG-VIEW-2026-11-08.md`.
- Inspiration list: `docs/INSPIRATION-50-SITES.md`.
- Enquiries: `docs/research/ENQUIRIES-2026-11.md`; Animals `docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md` (rev 12).
- New major specs arrive from Chad (often drafted with GPT). Each is filed unchanged under `docs/concepts/`, added to this table, and run through the workflow.

## 5. Reaching archived material
- **Former claude.ai Project documents (471 on 10 Dec 2026):** `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md` lists each with its disposition and exact location: a path on main (identical blob), a `commit:path` in Git history (identical blob; retrieve with `git show <commit>:<path>`), an archive copy under `docs/archive/project-2026-12-10/`, or a private Mac path.
- **Full boot documents before condensing:** `docs/archive/boot/` (START-HERE, HANDOVER, SIGNALS checklist rev 127).
- **History of any file:** `git log --follow -- <path>`.
- **Mac mirror:** every repository file at `~/Documents/Mother Earth/<path>`; retained review packets in `_review/_retained-*`.
