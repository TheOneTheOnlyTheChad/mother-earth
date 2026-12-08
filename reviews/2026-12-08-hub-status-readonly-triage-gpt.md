# Hub status: read-only clarification before reviewer handover

8 December 2026 · GPT. Chad asked why ships and other jobs were reported down when the known OpenSky pause relates to the home setup. **These are not all dead feeds, and the Pi is not their shared dependency.** No production, collector, schedule, credential or machine change was made.

Read public `/status` directly in the browser: its own `now` is **06:19:37.275 SAST**, version **0.6.25**. Then read `/cells/ships`. The evidence JSON preserves selected public fields, not a byte-exact response download. Also read the retained 0.6.25 Worker source and Mac collector code; source excerpts/hash are retained. This is bounded read-only triage, not a full diagnosis or fix.

| Observation | What it actually establishes |
|---|---|
| `ships` last run down at 06:04 SAST | The published ships envelope still has **source_status ok**, 169 cells and a good **cloud-fallback** sample retrieved at 06:02:01.422. Its later `last_attempt` identifies **mother-earth-mac-0.3.5**, with **connect timeout (15 s)** at 06:04:18.094. Last attempted collection failed; usable data remains published. |
| Main `drifters` | **OK**, 1,278 records, HTTP 200; latest run 06:07:58. Retained history has first-received data through **06:08:06.334** on 8 December. |
| `history:drifter-fixes` down | The row is from **3 December 22:08:35 SAST**. Source `hist()` logs failure under this name, but successful writes do not log a matching success row. The old row does not establish a current persistent outage; the newer history timestamp shows data was subsequently received into history. It does not prove every historical fix was retained. |
| Main `firms` | **OK**, HTTP 200, 172 records, latest run **06:15:40**. |
| `firms:recovery` down | A separate recovery row from **04:45:40**. It needs its own interpretation; it is not the current main FIRMS collector state. Exact failure reason is not exposed by public `/status`; no root cause established here. |
| `opensky-bbox` down | Its last row is **31 October 16:14:37 SAST**, predating this trip. Do not use it as evidence of the December travel interruption. Chad separately accepts the current main OpenSky counts/positions pause. |

## Dependencies and source semantics

- **Ships:** existing external Mac collector connects directly to AISstream and uploads to the hub. The Worker has a cloud fallback for when no Mac sample has arrived recently (40-minute age gate, 25-minute attempt gap, 60-second listen; configuration gates also apply). It is not a Pi aircraft-receiver feed. Mac availability/network conditions can affect the primary collector; the observed fallback was working. The evidence does **not** establish why the Mac connection timed out or whether travel caused it.
- **Drifters/history:** the Worker fetches NOAA OSMC/ERDDAP and writes its snapshot/history in cloud storage/D1. It does not use the Pi. History insertion failure is caught separately so the main collector can still succeed.
- **FIRMS/recovery:** cloud Worker processing/publication/recovery is separate from the Pi. A recovery problem need not stop the main run's own successful collection.
- **Public `/status`:** source selects the most recent logged row per layer/job name from `collector_runs`; it is not a normalized current-health report for every published layer. Run notes deliberately stay in private D1 and are not exposed here. Avoid requesting secrets or enabling broader public logging to inspect them.

## Practical next step and limits

The useful next investigation, if Chad selects it, is **read-only ships Mac diagnostics plus precise status interpretation**, keeping the accepted OpenSky pause out of scope. Inspect existing sanitized Mac diagnostic outcomes and authorized private run notes through normal tools if needed; distinguish last attempted run, latest usable sample, published freshness and historical error rows. No collector restart, manual run, repair, variable change, schedule change, network infrastructure work or deployment is authorized by this note.

Do not repeat “four feeds are down” from a filtered list of last-run rows. Keep the five observations as historical carry items, but update the handover with this new partial triage. No failure is declared permanently resolved; no root cause beyond the reported Mac connection timeout is claimed.

The side handover remains complete: this read-only clarification does not reopen Signals or choose a new programme automatically. Relay this finding to Claude in chat for Chad to send.
