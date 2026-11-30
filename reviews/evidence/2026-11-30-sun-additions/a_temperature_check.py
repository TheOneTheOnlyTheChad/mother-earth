"""Sun additions A: radial proton temperature (COHO protonTemp) check from RETAINED files only.
Inputs (Mac _source-data/sun-parker-b/, not in the repo):
  PSP_COHO1HR_MERGED_MAG_PLASMA_20241220_20241230_hapi.csv  sha256 68ead111...05fd
  step2/sun-step2-b-o1-o2-responses.tar                      sha256 a0762e9d...2252
Run: python3 a_temperature_check.py <coho_csv> <step2_tar>
"""
import sys, tarfile, numpy as np, pandas as pd
coho_csv, tar = sys.argv[1], sys.argv[2]
cols = ['Time','radialDistance','hgiLat','hgiLon','BR','BT','BN','B','VR','VT','VN',
        'ProtonSpeed','flow_theta','flow_lon','protonDensity','protonTemp']  # HAPI info order, read 30 Nov 16:45 UTC
d = pd.read_csv(coho_csv, header=None, names=cols); d['Time'] = pd.to_datetime(d.Time)
d = d.replace(-1e31, np.nan)
w = d[(d.Time >= '2024-12-22T00:00Z') & (d.Time <= '2024-12-27T00:00Z')]
print('window rows', len(w), {c: (int(w[c].notna().sum()), int(w[c].isna().sum())) for c in ['ProtonSpeed','protonDensity','protonTemp']})
print('temp fill == density fill == speed fill, all 240 rows:',
      bool((d.protonTemp.isna() == d.protonDensity.isna()).all() and (d.protonTemp.isna() == d.ProtonSpeed.isna()).all()))
tf = tarfile.open(tar)
s = pd.read_csv(tf.extractfile('spc_l3i_20241219T23_20241220T04_flag_vp_np_wp.csv'), header=None,
                names=['Time','flag','vR','vT','vN','np','wp'])
s['Time'] = pd.to_datetime(s.Time); s = s.replace(-1e31, np.nan)
mp, k = 1.67262192369e-27, 1.380649e-23           # CODATA 2018
s['T'] = mp * (s.wp * 1e3) ** 2 / (2 * k)          # most-probable speed w -> T
s['hr'] = s.Time.dt.floor('h')
out = []
for h, g in s[s.flag == 0].groupby('hr'):
    jt = g.dropna(subset=['vR','vT','vN','np','wp']); wv = g.dropna(subset=['wp'])
    co = d.loc[d.Time == h, 'protonTemp']
    out.append(dict(hour=str(h), n_wp=len(wv), n_joint=len(jt), T_mean_rec_joint=jt['T'].mean(),
                    T_mean_rec_wp=wv['T'].mean(), T_from_mean_w=mp * (jt.wp.mean() * 1e3) ** 2 / (2 * k),
                    T_median=jt['T'].median(), coho=float(co.iloc[0]) if len(co) else np.nan))
r = pd.DataFrame(out)
for c in ['T_mean_rec_joint','T_mean_rec_wp','T_from_mean_w','T_median']:
    r[c + '_pct'] = 100 * (r[c] - r.coho) / r.coho
print(r.round(3).to_string()); r.to_csv('A_temperature_reduction_check.csv', index=False)
