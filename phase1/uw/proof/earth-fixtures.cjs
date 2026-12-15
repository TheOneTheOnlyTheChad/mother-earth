// Unified Workspace Stage 2.d — Earth hub fixtures for the census and the proof tools (not production data).
// Shapes copied from phase1/freshness-wording-ui.test.cjs (the live hub's shapes as that suite records them); dates are built from
// the clock when called, so ages read the same however long a run takes. Six layers answer (earthquakes, fires, ships, Kp, CO₂,
// sea ice); every other hub path answers an empty envelope (forest) or 404, so those layers show their own unavailable states.
// fail: { <layer>: 500 } answers that layer's snapshot and cells with an HTTP error (the card's failure state).
'use strict';
const cellOf = (lat, lng) => `${Math.floor((lat + 90) / 4)}_${Math.floor((lng + 180) / 4)}`;
function build() {
  const iso = ms => new Date(Date.now() - ms).toISOString(), GOOD = iso(3 * 3600e3), NOW = iso(60e3), RET = iso(52 * 60e3);
  const day = n => new Date(Date.now() - n * 86400e3).toISOString().slice(0, 10);
  const cov = { grade: 'partial', evidence: 'e', observed_fraction: 1 };
  const env0 = (layer, extra) => ({ schema_version: 1, collector_version: '0.6.14', layer, window_start: GOOD, window_end: NOW, retrieved_at: NOW, scheduled_for: NOW, source_status: 'ok', interruptions: [], stale_after_s: 10800, cells: {}, quantity: 'q', record_format: 'rows', ...extra });
  const mk = (layer, fields, recs, extra, at) => { const cells = {}; const a = fields.indexOf('lat'), b = fields.indexOf('lng'); for (const r of recs) { const k = cellOf(r[a], r[b]); (cells[k] = cells[k] || { count: 0, coverage: cov }).count++; }
    return { snap: env0(layer, { record_fields: fields, records: recs, cells, ...extra, retrieved_at: at }), cells: env0(layer, { cells, ...extra, retrieved_at: at }) }; };
  const hemi = (value, date, avg) => ({ value, unit: '10^6 km^2', date, missing_area: 0, day_of_year: 317, climatology_1981_2010: { average: avg, std: .5, p10: avg - .8, p25: avg - .4, p50: avg, p75: avg + .4, p90: avg + .8 }, difference_from_average: +(value - avg).toFixed(3) });
  const kpTag = new Date(Math.floor((Date.now() - 3 * 3600e3) / 10800e3) * 10800e3).toISOString().replace('.000', '');
  return { env0, NOW, L: {
    usgs: mk('usgs', ['id', 'lat', 'lng', 'depth_km', 'mag', 'mag_type', 'observed_at', 'title', 'src'], [['q1', -33.9, 18.4, 10, 3.1, 'ml', GOOD, 'M 3.1 - off Cape Town', ''], ['q2', 35.6, 139.7, 40, 5.4, 'mb', GOOD, 'M 5.4 - near Tokyo', '']], { source_generated_at: NOW, source_age_s: 40, stale_after_s: 900 }, NOW),
    firms: mk('firms', ['lat', 'lng', 'observed_at', 'confidence', 'frp_mw', 'satellite', 'daynight'], [[-33.5, 18.9, GOOD, 'n', 5.8, 'N20', 'D'], [-12.1, 25.2, GOOD, 'n', 9.1, 'N20', 'D']], { scope: 'world', raw_bytes: 5000, stale_after_s: 2400 }, NOW),
    ships: mk('ships', ['mmsi', 'name', 'lat', 'lng', 'sog_kn', 'class', 'observed_at', 'received_at'], [['601000001', 'TEST VESSEL', -33.8, 18.5, 9.1, 'A', GOOD, NOW]], { window_s: 60, class_a: 1, class_b: 0, socket_connected_s: 59, collected_by: 'mac', stale_after_s: 10800, window_end: NOW }, NOW),
    swpc: { cells: env0('swpc', { retrieved_at: RET, stale_after_s: 7200, index: { name: 'planetary K-index', value: 2, time_tag: kpTag, interval_start: kpTag, age_reference: 'interval start (time_tag)' }, map_layer: false, status_reason: null, quantity: 'NOAA planetary Kp, 3-hourly index (not a map layer)' }) },
    co2: { cells: env0('co2', { retrieved_at: RET, stale_after_s: 7200, index: { name: 'CO2, Mauna Loa Observatory', value: 428.88, unit: 'ppm', date: day(2), preliminary: true }, status_reason: null, comparison: { basis: 'source-provided: NOAA GML weekly file, same week 1 year ago (365 days) and 10 years ago (3,653 days)', week_average: 428.64, days_in_week: 6, one_year_ago: 426.3, ten_years_ago: 402.95, increase_since_1800: 150.83 }, map_layer: false }) },
    seaice: { cells: env0('seaice', { retrieved_at: iso(1.9 * 3600e3), stale_after_s: 28800, index: { name: 'sea-ice extent, NSIDC Sea Ice Index v4', north: hemi(8.951, day(2), 10.53), south: hemi(15.024, day(2), 16.378) }, status_reason: null, comparison: { basis: 'source-provided baseline' }, map_layer: false }) },
  } };
}
// route handler for ctx.route(HUB + '/**', …)
// One fixture set per route handler (per page context): snapshot and cells must come from the same build, or the page's own pairing
// check (usable()) withholds the records as "from a different collector run".
// opt.edit(F): change the fixture set before serving (a case); opt.split: layers whose cells come from a SECOND build (a different
// collector run), so the page withholds their records; opt.delay: { layer: ms } holds that layer's answers (still loading).
function hubRoute(opt = {}) { const F = build(); if (opt.split) { const G = build(); for (const k of opt.split) { F.L[k] = { ...F.L[k], cells: G.L[k].cells }; F.L[k].cells.retrieved_at = new Date(Date.now() - 7 * 60e3).toISOString(); } }
  if (opt.edit) opt.edit(F);
  return async route => { const p = new URL(route.request().url()).pathname, H = { 'access-control-allow-origin': '*' };
  { const m0 = /^\/(cells|snapshot)\/(\w+)$/.exec(p); if (m0 && opt.delay && opt.delay[m0[2]]) await new Promise(r => setTimeout(r, opt.delay[m0[2]])); }
  const j = b => route.fulfill({ status: 200, contentType: 'application/json', headers: H, body: JSON.stringify(b) });
  const m = /^\/(cells|snapshot)\/(\w+)$/.exec(p);
  if (m && opt.fail && opt.fail[m[2]]) return route.fulfill({ status: opt.fail[m[2]], headers: H, body: '{}' });
  if (m && F.L[m[2]]) return j(m[1] === 'cells' ? F.L[m[2]].cells : (F.L[m[2]].snap || F.L[m[2]].cells));
  if (m && m[2] === 'forest') return j(F.env0('forest', { index: null, record_fields: [], records: [], sweep: { answered: 0, cells_total: 559, oldest_queried_at: F.NOW } }));
  if (p === '/') return j({ name: 'x', history: { collecting: false, retained: { exists: false } } });
  return route.fulfill({ status: 404, headers: H, body: '{}' }); }; }
module.exports = { build, hubRoute, HUB: 'https://mother-earth.chadoberholzer.workers.dev' };
