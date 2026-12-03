# Animals assessment card: release-candidate identity after the REGISTER filing (checklist step 7)

3 Dec 2026 · Claude (Animals thread). A short identity addendum, as GPT's refreshed-RC review §6 allows when served files are unchanged. Not an approval.

- **REGISTER filed on main** on Chad's Approve line of 3 Dec 2026: commit `9f700b928d8d2deabf025829b3fb503d025ad0b8` (commit time 15:20:56 UTC), REGISTER.md and STATUS.md only. The entry is the draft rev 4.2 text (sha256 `56746f11…98ec1` at `357c6a6`) after its "---" line, unchanged, placed after the Dryad penguin entry. Chad's step-5 decision (devices untested, accepted) is recorded in that STATUS entry.
- **Main into the branch:** merge `49bb211085d1778db0e381bbdf39cdb78baa01ad` (parents `d988f39c`, `9f700b92`). It brings exactly `REGISTER.md` and `STATUS.md`. Main had not moved otherwise since the integrated `dc30bed`.
- **Served-file identity:** against the reviewed snapshot `357c6a6`, the only non-`reviews/` differences are `REGISTER.md` and `STATUS.md`. `phase1/`, `animals-assessment.js`, `animals.html`, `animals.js`, `sources.html`, `style.css` and `assets/` are identical. On a clean `git archive` export of `49bb211`, `release_manifest.mjs --check` against the reviewed manifest gives "equal: 124 paths; added 18, changed 4, removed 0" (manifest `277b086d…2361`, verifier `4dc93520…63c5`, both unchanged).
- **Checks not rerun:** only docs came in (checklist step 7); the reviewed evidence stands.
- **Commit for Chad's merge line:** the commit that adds this file (given to Chad in chat). Its served files are those of the reviewed `357c6a6`.
