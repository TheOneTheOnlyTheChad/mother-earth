# Moon tiles preview rev 2 — focused GPT recheck

18 December 2026 · GPT independent reviewer

**R1 and R2: PASS, closed. Overall preview: REVISE for R3 only, a small full-page-link routing correction.** The proposed **18,000 B host-script cap is appropriate** under Chad's latest instruction that he is happy to increase the limit. Record that figure explicitly; do not cut necessary state, focus or explanatory code merely to retain 16,000 B.

## Identity and measured scope

- Candidate: `5878ee5c4c22f417bdac595a3f1e9d45a82959ab`, `moon-tiles-preview`.
- Previous reviewed preview: `eac1aea19c39ac17840d7cb7572ec4cfa91e9a7f`.
- Base/main remains `44a5f9ea05a123a4577ea877dbab51cd00ca2085`; fresh remote checks agree.
- The served patch since the previous preview changes **only `moon-tiles.js` and its SRI in `moon.html`**. The stylesheet and four supporting modules are unchanged. New records, checks and evidence are separate from that served patch.
- The supplied rev 2 record equals its committed file; all **15** evidence ZIP members equal their committed counterparts. The filed GPT preview review and ZIP equal my originals.
- Independently measured host: **17,603 B**, leaving **397 B** under 18,000 B. CSS remains 4,138 B; HTML growth remains 1,304 B; supporting modules remain +723 B. Both bootstrap SHA384 declarations match their files. Compression figures are estimates of encoded bytes, not measured Pages delivery.

Fresh work: committed-source/packet identity, focused diff reading and real connected-Mac-Chrome clicks/keyboard observations against the exact local source. Claude's 192/0, old-host run, BREAK results, injected-failure checks and memory comparison are reviewed supplied evidence, not GPT reruns. The temporary browser tab was closed and local server stopped.

## R1 — CLOSED

The host now distinguishes requested/enabled, loading, unavailable/failed and drawn/applied state using module state getters. Tile badges and inspector claims are conditional on drawn/applied state, while undrawn requests retain Off and their original explanations. Late changes are observed beyond the original narrow attribute set.

**Fresh Chrome reproduction now passes:** at `?t=2026-07-01T00:00:00Z`, enabling LRO gives “Requested · on, but no dated position at this time: nothing drawn.” The badge is hidden; Off and the original no-position message/link remain. Using the drawing link and activating the dated example updates the scene to the drawn June path, without another tile click.

Claude's added cases cover delayed/failed LRO and laser data, unavailable lighting and the appropriate retained controls/messages. The old-host log fails eight R1 assertions, and `BREAK=enabled` fails five R1 assertions. These controls substantiate the new checks.

## R2 — CLOSED

Scene items are keyed and updated in place. Surviving controls keep their DOM identity; removal of a focused control has a visible fallback at `mt-sk-h`. The immediate and deferred checks also handle a released action attempting to focus its hidden inspector control.

**Fresh Chrome keyboard checks pass:**

| Action | Selected inspector stays | Focus afterwards |
| --- | --- | --- |
| Scene LRO Off | Height | visible `mt-sk-h` |
| Scene height Off | Temperature | visible `mt-sk-h`; map off |
| Scene Apollo 11 Off | Picture | visible `mt-sk-h`; locator item removed |

Claude's supplied checks additionally cover Cancel and a background laser completion while an LRO control retains focus. The previous host fails all four Off/Cancel checks, and `BREAK=rebuild` fails the surviving-control asynchronous check. No new map, science or lifecycle behaviour is introduced by this patch.

## R3 — full-page link retains the opening time after the selected time changes

**Freshly reproduced during the round trip:**

1. Open the viewer at the unsupported July time above.
2. Use the released **View a dated example** action. The current URL becomes `?t=2026-06-10T12%3A00%3A00Z`; the drawing and path correctly show June.
3. Click the subject bar's **All on one page** link.
4. The full page opens with **the original July `?t=`**, rather than the currently selected June time.

Immediately before navigation, the current URL was:

`moon.html?t=2026-06-10T12%3A00%3A00Z#picture`

but the actual link target was:

`moon.html?t=2026-07-01T00%3A00%3A00Z&design=full`

Clicking it confirmed that stale target. The full page itself loaded correctly with no host; the fault is time preservation.

**Cause:** the subject-bar link's absolute URL is assigned once during `build()` using `full()`. The released craft code subsequently changes `?t=` with `replaceState`, but that anchor is not refreshed. The separate `#all` route derives its URL dynamically and does not have the same fixed-target cause. This is a remaining preview issue, not a regression attributed to the R1/R2 patch.

**Required fix:** make the full-page link reflect the current selected time and current query parameters. Preserve `design=full` and the specified fragment handling. Keep the real anchor target current so normal link use, copying and modified-click opening are consistent; an ordinary-click-only interception that leaves a stale href is insufficient.

Add one focused round-trip check that starts with one `?t=`, changes it through the actual released example/slider UI, then verifies the anchor target and resulting full-page URL. Include a further slider change and preservation of an unrelated query parameter. Show this check fails on `5878ee5c` and passes on the patch.

No redesign or broad test sweep is requested. Keep R1/R2 closed, reuse unchanged evidence, and return the exact corrected preview with this focused result for recheck before the RC.

## Additional evidence — accepted with recorded limits

- **A5 coverage:** the revised host suite now injects failures for all five maps, CRaTER and LROC, checking the moved messages/Retry visibility and host state. It correctly distinguishes those checks from the released modules' own failure/retry/late-result coverage.
- **BREAK results:** ten fault controls fail. `stale` is a passing observer-scope ablation, not a demonstrated missed fault: tested module updates also touch observed attributes. Its explanation is sound; retain the disclosure and do not count it as a successful negative control. No need to invent an unrelated failure just to make that ablation fail.
- **Memory attribution:** the supplied runner now has separate main, preview-full-page and viewer modes; raw output includes exact-main results as described in the record. All three show approximately 56.5 MB backing storage after each cycle and texture counts **1 → 9 → 17**. The raw numbers and revised qualifications are consistent. I did not independently repeat this measurement or verify Claude's temporary main-export server.
- **Memory disposition:** the bounded comparison supports keeping map caching unchanged for this layout. The rising texture count remains an untriaged module/library finding, now also observed by Claude against the exact-main export. It is not proven as a production real-device GPU leak, and no eviction/disposal repair is requested here.
- **Reuse:** original released-suite comparisons, layout observations and carried failures remain valid for the unchanged modules and stylesheet, with their existing limits. R3 needs its own routing check; do not rerun the 25-minute BREAK set merely to repeat unchanged evidence unless the chosen fix touches those behaviours.

There was no merge, deployment, new provider-data acquisition or external contact in this review. Physical phone, Safari, screen reader, bfcache, slow-network and performance limits remain carried. SIGNALS is closed, C1 public blocked/protected and Unified Workspace paused. The later RC and production approval gates remain in force.
