#!/usr/bin/env python3
"""SIGNALS section 2 addendum (rev 2.1): measure the complete proposed data file.

Builds, in memory only, the exact §8.4 representation (not a site asset) and
reports its raw byte size with and without the error arrays.

Representation (fixed for the later builder):
  * UTF-8 JSON, compact separators (',', ':'), ensure_ascii, key order as below,
    no trailing newline; numbers are Python's shortest repr of the rounded floats.
  * Top level, in order: "schema", "wavelength_um", "kaolinite", "hematite", "grass".
  * "schema": "me-signals-spectral-1".
  * "wavelength_um": 480 Beckman wavelengths rounded to 4 dp.
  * Each sample block, in order: "id", "record", "instrument", "quantity",
    "purity", "reflectance", "stdmean":
      id: "kaolinite-cm9" / "hematite-gds27" / "grass-gds91"
      record: integer splib07a record number (5976 / 4865 / 21373)
      instrument: "BECK"; quantity: "AREF"; purity: "b" / "a" / "a"
      reflectance: 480 values rounded to 5 dp, null where deleted (-1.23e34)
      stdmean: 480 values rounded to 5 dp, null exactly where reflectance is null
  * Without error bars (D4 "omitted"): the "stdmean" key is left out.

Usage: python3 measure_schema.py <extract-candidates dir> <out.json>
"""
import json, sys

SRC, OUT = sys.argv[1], sys.argv[2]
A = SRC + '/ASCIIdata_splib07a'


def vals(p):
    return [float(x) for x in open(p).read().splitlines()[1:] if x.strip()]


def deleted(x):
    return -1.23001e34 <= x <= -1.22999e34


SAMPLES = [
    ('kaolinite', 'ChapterM_Minerals', 'Kaolinite_CM9_BECKb_AREF', 'kaolinite-cm9', 5976, 'b'),
    ('hematite', 'ChapterM_Minerals', 'Hematite_GDS27_BECKa_AREF', 'hematite-gds27', 4865, 'a'),
    ('grass', 'ChapterV_Vegetation', 'Lawn_Grass_GDS91_green_BECKa_AREF', 'grass-gds91', 21373, 'a'),
]
w = vals(A + '/splib07a_Wavelengths_BECK_Beckman_0.2-3.0_microns.txt')
full = {'schema': 'me-signals-spectral-1', 'wavelength_um': [round(x, 4) for x in w]}
arrays_only = {'wavelength_um': full['wavelength_um']}
for key, chap, stem, ident, rec, pur in SAMPLES:
    v = vals(f'{A}/{chap}/splib07a_{stem}.txt')
    e = vals(f'{A}/errorbars/errorbars_for_splib07a_{stem}.txt')
    refl = [None if deleted(x) else round(x, 5) for x in v]
    sd = [None if deleted(x) else round(y, 5) for x, y in zip(v, e)]
    assert len(refl) == len(sd) == 480
    full[key] = {'id': ident, 'record': rec, 'instrument': 'BECK', 'quantity': 'AREF',
                 'purity': pur, 'reflectance': refl, 'stdmean': sd}
    arrays_only[key], arrays_only[key + '_err'] = refl, sd
no_err = {k: ({kk: vv for kk, vv in b.items() if kk != 'stdmean'} if isinstance(b, dict) else b)
          for k, b in full.items()}


def enc(d):
    return json.dumps(d, separators=(',', ':'), ensure_ascii=True).encode('utf-8')


out = {
    'complete_schema_with_stdmean_bytes': len(enc(full)),
    'complete_schema_without_stdmean_bytes': len(enc(no_err)),
    'arrays_only_bytes_rev1_rev2': len(enc(arrays_only)),
    'metadata_overhead_with_stdmean_bytes': len(enc(full)) - len(enc(arrays_only)),
    'representation': 'compact JSON, ensure_ascii, fixed key order, schema "me-signals-spectral-1", '
                      'ids kaolinite-cm9 / hematite-gds27 / grass-gds91, integer records',
    'scope': 'assessment measurement in memory; no site asset written',
}
json.dump(out, open(OUT, 'w'), indent=1)
print(json.dumps(out, indent=1))
