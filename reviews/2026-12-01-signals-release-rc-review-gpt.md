# SIGNALS section 3 release candidate — independent review
1 December 2026 · GPT

**REVISE / release evidence hold on R1 only.** No new application defect found. The exact candidate's content, Sources/REGISTER text, Animals maintenance and served manifest pass the checks below. Final release clearance waits for independent comparison with the frozen tree named for the broad validation run. **Do not request or act on a production Approve line yet.**

Candidate: `c7a40168cdafd2a3ee74601ab77b4d00827c90e9`, branch `signals-ui`.
Packet/records head: `99a07178425e8f7307a78495174cf91a98d32108`.
Integrated/base main and current fetched main: `c05744cdac7b9abb2f9595491a33dc7f44aea196`.

## Verification actually completed

- All **12 packet checksum entries** pass.
- All **76 manifest entries** independently match the exact candidate's Git blobs in size and SHA256.
- Supplied REGISTER, Animals suite, manifest tool, manifest and live verifier match their actual candidate Git files.
- The reviewed Signals JS, CSS, assets, builder and UI tests have not changed since the R1/R2 preview recheck; the Signals HTML adds the declared Sources link.
- Independent restoration of each of the seven existing HTML files and style.css, removing only the exact Signals navigation/key/style additions and the new Sources section/shortcut, gives **byte-identical base main** in all eight cases.
- The manifest tool's `--check` passes against an isolated export: 76 files, 47 root page files plus 29 assets.
- The verifier's literal expected tuples exactly equal the reviewed manifest. Local mocked-fetch execution of the **unchanged verifier** gives: intact export 76/76; wrong manifest stops after one request with no page-file checks; wrong signals.js gives 75/76 with that path named. These are local verifier tests, not a live deployment check.
- Read detailed candidate/main failure logs, Signals/Animals results and new mutation summaries. The six claimed baseline lanes have the same named failures as main. The staged Moon laser-return log ends 125/125.
- No scientific download, new broad browser sweep, repository mutation, hub action or production action performed. Previous independent normal-flow Chrome and builder checks remain relevant; this review does not claim they were rerun across the whole site.

## R1 — Required: make the broad-run freeze independently retrievable

Packet §6 attributes the 08:06:40–08:52:30 UTC validation run to **300efc0**, stating that the candidate differs only by one Animals-suite mutation-anchor line and that Animals was rerun on c7a4016.

After fetching signals-ui and main:
- 300efc0 is not available in the fetched branch history/object set;
- `git diff 300efc0 c7a4016` cannot resolve that revision;
- its GitHub commit page also returns “Page not found” in the signed-in Chrome session;
- the supplied evidence contains the suite logs and summary, but not the frozen commit/tree needed to verify that claimed equivalence.

This is **not a finding that the runs are wrong**. It is a gap in the independently reviewable link between the run and the release candidate. The project's frozen-tree rule requires reviewing actual files/evidence rather than accepting the comparison from a summary alone.

**Bounded remedy:** supply the full 40-character hash and make that original frozen commit/tree retrievable, through a review ref or a Git bundle in the Mac review packet. Preserve the original logs. I can then compare it directly with c7a4016 and verify the stated one-line change and the rerun scope.

If the comparison confirms exactly that test-only line and the final Animals evidence, **no repeat of the 46-minute sweep is requested**. If the original tree cannot be recovered, validation on a retrievable frozen candidate is the alternative; agree the necessary scope from what evidence remains rather than automatically repeating unrelated work.

Return this provenance evidence for a bounded recheck. No page-code change or new scientific acquisition is requested.

## Content and maintenance findings — PASS

### Sources / REGISTER

The new Sources section accurately identifies the full non-directional historical spectrum, NOAA station-reference position, pinned monthly file, printed-zero and missing states, UTC stamp uncertainty, fixed scale, period-axis units, computed quantities and known archive/realtime limits. The REGISTER entry records the chosen source, source/output hashes, public-domain conditions, access, preservation and annual version review, with CDIP unused.

I read the NOAA terms directly during the step-1 review. This RC does not broaden the assessed source or use. No further provider enquiry/account is needed for this 41025 sample.

### Animals protection

The set-aside is balanced by exact new-content pins and comparisons against main. My independent restoration check confirms that it does not conceal another production edit in the seven existing pages or stylesheet.

The seven new mutations are reported caught at their named 13aw assertions. The full supplied Animals result is 355/0. The two unapplied older mutations remain debt, not caught tests. The re-anchored Animals shortcut mutation is justified by the new neighbouring link.

The payload's scope check and the maintenance-only commit are appropriate. Closed Moon/Sun/Tides scientific content and app/craft/collector scripts are unchanged. Parked Animals feature branches and private Sun B are outside the release.

### Exceptions and corrected record wording

- The six baseline lanes' named failures match main. This supports carrying them; it does not establish a cause involving live fires.
- **smoke-fixes has explicit failing assertions before its final harness timeout**, not only a harness wait. They also match main. Carry both the assertions and the incomplete ending accurately.
- Moon height's missing LOLA_SRC is an **incomplete source-input check**, even though it also fails on main; not a pass.
- Moon laser returns passes only in the staged-input rerun.
- Tides T1a is a historical branch-scope mismatch; the new forced old-CSS Timeline case is the already disclosed compatibility limitation. Neither should be described as a clean passing lane.
- The old six-tab navigation suite remains a superseded record, with new seven-tab navigation coverage supplied.

## Manifest and verifier — reviewed and pinned

Manifest:
`reviews/evidence/2026-12-01-signals-manifest.json`
SHA256 **26265457cdea957f681a7fa7318111c61385fe3ca2493f906aff708b105aeb27**
Size **11,477 B**.

Verifier:
`reviews/2026-12-01-signals-live-verify.js`
SHA256 **409f24fea7d8ffb60c676b44e90109b69e932983803a83f2d66e6bea4de90ac1**.

Coverage carries forward all 71 in-force Sun additions paths; adds exactly the Signals HTML/JS/CSS and two swell assets; changes exactly the seven existing HTML pages plus style.css; removes nothing. The older manifests stay unchanged as records.

Once release is cleared and approved, use this reviewed verifier **unchanged**, after confirming its own bytes/hash. A live pass requires the manifest gate true, checked=76, ok=76 and no bad entries. Never regenerate expected hashes from a newly observed live tree. I do not require a separate GPT-authored verifier: this exact script has been reviewed and tested.

## Limits and eventual release steps

Own-page files: 39,632 B; initial uncompressed own files plus shared stylesheet: 130,949 B before fonts. Data remains a separate on-demand 79,960 B. No live transfer/compression or phone performance claim.

Carry the 10 px tabs at 320–340 px, unverified real phones/Safari/screen readers, forced mixed-stylesheet case, unexplained earlier parallel-run failure and scientific limits. Chad's acceptance remains his decision; GPT cannot accept them on his behalf.

After R1 closes: recheck main, obtain Chad's own exact candidate/action approval and any required limits acceptance, merge the exact reviewed candidate without unreviewed production changes, verify merge-tree identity, and perform manifest-first 76-file verification plus live functional checks: default readouts, missing half-hour, period units, new Sources link and navigation across the pages. Hub remains untouched. Later records commits must not change served content.

The later Animals assessment refresh must integrate the then-current main, including Signals navigation and Sources, rather than release its parked older snapshot unchanged.

**Next: return the retrievable 300efc0 freeze and full hash for R1. Everything else reviewed here can carry forward if the candidate remains unchanged.**

