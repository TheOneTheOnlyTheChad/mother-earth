"""Rev 2 check figure: drawn only from the rev 2 package arrays (package-arrays-rev2.npz) and the grid PNGs,
with the package's own bounds as axis limits. Usage: python3 check_figure_rev2.py OUT_DIR"""
import sys, json, numpy as np
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from PIL import Image
O = sys.argv[1]
z = np.load(f'{O}/package-arrays-rev2.npz'); R = json.load(open(f'{O}/gw-assessment-results-rev2.json'))
P = R['package_candidates']['result']; TE = R['package_candidates']['settings']['reference']['gps']
lo, hi = P['series_window_gps']
def ser(k):
    v = z[k + '_v']; return z[k + '_t0'] + np.arange(v.size) * z[k + '_dt'], v
fig, ax = plt.subplots(5, 1, figsize=(9, 15))
for i, d in enumerate('HL'):
    t, v = ser(f'{d}1_sbp'); ax[i].plot(t - TE, v * 1e21, 'k', lw=.7, label=f'{d}1 measured strain, filtered (package array)')
    tm, m = ser(f'{d}1_model'); ax[i].plot(tm - TE, m, 'C2--', lw=1, label='Model: LIGO Fig. 1 NR waveform (package array)')
    for x in ('H1', 'L1'): ax[i].axvline(R['envelope_peak'][x]['gps'] - TE, color='C3', lw=.5, ls=':')
    ax[i].set_xlim(lo - TE, hi - TE); ax[i].legend(fontsize=7, loc='upper left'); ax[i].set_ylabel('strain x1e21')
for d, c in zip('HL', ['C3', 'C0']):
    t, v = ser(f'{d}1_wbp'); ax[2].plot(t - TE, v, c, lw=.7, label=f'{d}1 whitened + band-passed (off-source sigma)')
ax[2].set_xlim(lo - TE, hi - TE); ax[2].legend(fontsize=7, loc='upper left')
for i, d in enumerate('HL'):
    g = np.array(Image.open(f'{O}/grid-{d}1.png')); G = P[f'{d}1_grid']
    ax[3 + i].imshow(g, aspect='auto', cmap='viridis', extent=[G['first_col_centre_gps'] - TE, G['last_col_centre_gps'] - TE, G['f_first_centre_hz'], G['f_last_centre_hz']])
    ax[3 + i].set_title(f'{d}1 grid PNG (codes 0-255; 0-25 x average noise power)', fontsize=8); ax[3 + i].set_ylabel('Hz')
ax[4].set_xlabel(f'seconds after T_EVENT = GPS {TE} (09:50:45.4 UTC); series axis = package bounds [{lo:.4f}, {hi:.4f})')
plt.tight_layout(); plt.savefig(f'{O}/gw150914-check-figure-rev2.png', dpi=80)
