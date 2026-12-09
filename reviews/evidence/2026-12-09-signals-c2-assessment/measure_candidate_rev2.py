#!/usr/bin/env python3
"""SIGNALS C2 assessment rev 2: size measurement of a COMPLETE candidate band-data
file and of a draft static table (answers GPT's R2 "measure the complete chosen
encoding, metadata and static HTML"). Docs-only evidence: nothing here is served.

Candidate representation (proposed for the builder; a different encoding needs
its own measurement): UTF-8 JSON, compact separators (',' ':'), ensure_ascii,
no trailing newline. Keys in the order written below.
  * responses: zero-clipped, rounded to 4 decimals (drawing only), trimmed to the
    non-zero span plus one node each side;
  * half-maximum crossings, positive-response span and outside-interval share:
    computed from the UNROUNDED source responses, then rounded (5 / 3 / 4 dp);
  * band values and band error bars: rounded from the USGS source to 5 decimals;
    kaolinite B5 value null (withheld) with its coverage and the provider value
    kept in a separate 'withheld' list, outside the supported series;
  * centre estimates: linear between adjacent valid native channels, null in a gap.

Usage: python3 -I measure_candidate_rev2.py <extract-candidates dir> <results.json> <out-dir>
Writes <out-dir>/candidate-oli-bands.json and <out-dir>/candidate-static-table.html
and prints their byte counts. Needs numpy.
"""
import gzip, json, sys
import numpy as np

SRC, RES, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
R8 = SRC + '/ASCIIdata_splib07b_rsLandsat8'
res = json.load(open(RES))
NAMES = ['Coastal_aerosol', 'Blue', 'Green', 'Red', 'NIR', 'SWIR-1', 'SWIR-2']
LABEL = ['Coastal aerosol', 'Blue', 'Green', 'Red', 'Near infrared', 'Shortwave infrared 1', 'Shortwave infrared 2']
SAMPLES = [('kaolinite', 'kaolinite-cm9', 1841), ('hematite', 'hematite-gds27', 1521), ('grass', 'grass-gds91', 6927)]
COVER = {('kaolinite', 4): 0.953461}  # section 2 rev 2 (reused): band index 4 = B5


def rd(p):
    return np.array([float(v) for v in open(p).read().splitlines()[1:] if v.strip()])


x = rd(R8 + '/S07LSAT8_Wavelengths_Landsat8oli_SpecRespFunction.txt')
bands = []
for i, b in enumerate(res['oli']['bands']):
    r = rd(R8 + '/S07LSAT8_SRF_Band_%d_Landsat8_%s.txt' % (i + 1, NAMES[i]))
    nz = np.flatnonzero(r != 0); a, z = max(nz[0] - 1, 0), min(nz[-1] + 1, len(r) - 1)
    bands.append({
        'id': 'B%d' % (i + 1), 'name': LABEL[i],
        'usgs_centre_um': round(b['usgs_centre_um'], 5), 'usgs_fwhm_um': round(b['usgs_fwhm_um'], 5),
        'halfmax_um': [round(b['halfmax_um'][0], 5), round(b['halfmax_um'][1], 5)],
        'positive_um': [round(b['support_um'][0], 3), round(b['support_um'][1], 3)],
        'outside_halfmax_share': None,  # filled below from the unrounded source
        'response_start_um': round(float(x[a]), 3), 'response_step_um': 0.001,
        'response': [round(max(0.0, float(v)), 4) for v in r[a:z + 1]],
    })
    # share of the (unrounded) response integral outside the half-max interval
    lo, hi = b['halfmax_um']
    xs = np.concatenate(([lo], x[(x > lo) & (x < hi)], [hi])); ys = np.interp(xs, x, r)
    inside = float(np.sum((ys[1:] + ys[:-1]) * np.diff(xs)) / 2)
    tot = float(np.sum((r[1:] + r[:-1]) * np.diff(x)) / 2)
    bands[-1]['outside_halfmax_share'] = round(1 - inside / tot, 4)

samples = []
for key, sid, rec in SAMPLES:
    rows = res['samples'][key]['oli']['rows']
    vals, wh = [], []
    for k, rr in enumerate(rows):
        if (key, k) in COVER:
            vals.append(None)
            wh.append({'band': 'B%d' % (k + 1), 'coverage': COVER[(key, k)], 'usgs_value': round(rr['usgs_value'], 5)})
        else:
            vals.append(round(rr['usgs_value'], 5))
    samples.append({'id': sid, 'record': rec, 'value': vals,
                    'errorbar': [round(rr['usgs_errorbar'], 5) for rr in rows],
                    'centre_estimate': [None if rr['centre_value'] is None else round(rr['centre_value'], 5) for rr in rows],
                    'withheld': wh})

cand = {
    'schema': 'me-signals-spectral-oli-1',
    'instrument': 'Landsat 8 OLI',
    'responses': 'pre-launch spectral responses (Barsi and others, 2014), as supplied with USGS Spectral Library Version 7 (s07LSAT8)',
    'values': 'USGS response-weighted resamplings of laboratory reflectance (s07LSAT8), rounded to 5 decimals',
    'not': 'Not Landsat 9 OLI-2 responses; not satellite measurements',
    'bands': bands, 'samples': samples,
}
raw = json.dumps(cand, separators=(',', ':'), ensure_ascii=True).encode('utf-8')
open(OUT + '/candidate-oli-bands.json', 'wb').write(raw)

# draft static table (D10), as it would sit in signals.html
head = '<table class="sg-table" id="sf-oli-table"><caption>Landsat 8 OLI band values (USGS resamplings of the laboratory spectra, rounded to 5 decimals; not satellite measurements)</caption><thead><tr><th scope="col">Band</th><th scope="col">Kaolinite CM9</th><th scope="col">Hematite GDS27</th><th scope="col">Lawn grass GDS91</th></tr></thead><tbody>'
body = ''
for k, b in enumerate(bands):
    cells = []
    for s in samples:
        v = s['value'][k]
        cells.append('<td>withheld: 95.3 % of the band falls on measured channels</td>' if v is None else '<td>%.5f</td>' % v)
    body += '<tr><th scope="row">%s %s</th>%s</tr>' % (b['id'], b['name'], ''.join(cells))
html = head + body + '</tbody></table>'
open(OUT + '/candidate-static-table.html', 'w', encoding='utf-8').write(html)

print(json.dumps({'candidate_json_raw': len(raw), 'candidate_json_gzip9': len(gzip.compress(raw, 9)),
                  'response_nodes': sum(len(b['response']) for b in bands),
                  'static_table_bytes': len(html.encode('utf-8'))}))
