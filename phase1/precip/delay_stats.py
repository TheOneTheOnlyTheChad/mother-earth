#!/usr/bin/env python3
"""ME-002 unattended assessment: delay statistics from the RETAINED catalogue rows (cmr-v07c-delays.csv). Offline, recalculable.
Columns: half-hour number since 1970 (UTC), then seconds after the slot ENDS: produced (ProductionDateTime), inserted, updated (ProviderDates), catalogue
revision-date; then revision id, size in bytes, file version. Insert is NASA's archive time, not proof that a download would have worked then."""
import csv, datetime as dt, json, statistics, sys
R = [(int(a), int(p), int(i), int(rev), int(n), int(z)) for a, p, i, _, rev, n, z, _ in csv.reader(open(sys.argv[1]))]
t = lambda s: dt.datetime.fromtimestamp(s, dt.timezone.utc).strftime('%Y-%m-%d %H:%M'); H = 3600
def q(v): v = sorted(v); n = len(v); return {k: round((statistics.median(v) if k == 'median' else v[min(n - 1, int(f * n))]) / H, 2) for k, f in (('min', 0), ('median', .5), ('p95', .95), ('p99', .99), ('p99.9', .999), ('max', 1))}   # median: conventional (mean of the middle two); the others: the ordered value at floor(f*n)
out = {'slots': len(R), 'first_slot': t(R[0][0] * 1800), 'last_slot': t(R[-1][0] * 1800), 'missing_slots': R[-1][0] - R[0][0] + 1 - len(R),
       'hours_after_slot_end': {'produced': q([r[1] for r in R]), 'archived': q([r[2] for r in R])}, 'size_mib': {'min': round(min(r[5] for r in R) / 2**20, 2), 'median': round(statistics.median(r[5] for r in R) / 2**20, 2), 'max': round(max(r[5] for r in R) / 2**20, 2)},
       'archived_over_8h': sum(r[2] >= 8 * H for r in R), 'archived_over_18h': sum(r[2] >= 18 * H for r in R), 'archived_before_an_earlier_slot': 0, 'catalogue_revised_later_than_1_day_after_archive': sum(r[3] - r[2] > 86400 for r in R)}
m = 0
for r in R:
    a = (r[0] + 1) * 1800 + r[2]
    if a < m: out['archived_before_an_earlier_slot'] += 1
    m = max(m, a)
mon = {}
for r in R: mon.setdefault(t(r[0] * 1800)[:7], []).append(r[2])
out['archived_by_month'] = {k: {**q(v), 'over_8h': sum(x >= 8 * H for x in v)} for k, v in mon.items()}
# late episodes: runs of slots archived 8 h or more after they ended
ep = []
for r in R:
    if r[2] >= 8 * H:
        if ep and r[0] - ep[-1][1] <= 2: ep[-1][1] = r[0]; ep[-1][2] = max(ep[-1][2], r[2]); ep[-1][3] += 1
        else: ep.append([r[0], r[0], r[2], 1])
out['late_episodes'] = [{'from': t(a * 1800), 'to': t(b * 1800), 'slots': n, 'worst_h': round(w / H, 1)} for a, b, w, n in ep]
# what a viewer would have had: age of the newest archived slot, minute by minute, with an hourly check at :07 and a half-hourly one
def seen(period, offset, end):
    ev = sorted(((r[0] + 1) * 1800 + r[2], (r[0] + 1) * 1800) for r in R); start = (R[0][0] + 1) * 1800 + 86400; best = k = 0; shown = 0; c = [0, 0, 0]; worst = 0; ages = []
    for now in range(start // 60 * 60, end, 60):
        if (now // 60 - offset) % period == 0:
            while k < len(ev) and ev[k][0] <= now: best = max(best, ev[k][1]); k += 1
            shown = best
        if not shown: continue
        g = now - shown; c[0 if g < 8 * H else 1 if g < 18 * H else 2] += 1; worst = max(worst, g); ages.append(g)
    n = sum(c); ages.sort(); return {'under_8h_pct': round(c[0] / n * 100, 3), '8_to_18h_pct': round(c[1] / n * 100, 3), '18h_or_more_pct': round(c[2] / n * 100, 3), 'median_age_h': round(statistics.median(ages) / H, 2), 'p99_age_h': round(ages[int(n * .99)] / H, 2), 'oldest_h': round(worst / H, 1)}
end = (R[-1][0] + 1) * 1800 + R[-1][2]
out['age_of_newest_picture'] = {'hourly_check_at_07': seen(60, 7, end), 'half_hourly_check': seen(30, 7, end), 'note': 'as if every archived file had been fetched successfully at the first check after its archive time; collector failures would add to this'}
print(json.dumps(out, indent=1))
