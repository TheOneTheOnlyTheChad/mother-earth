// Static, annotated layout mockups for TIMELINE-LAYOUT-ASSESSMENT (docs only). Not the page: schematic HTML with the
// released wording and dates, system fonts, no script, no network. Each frame = a device column at its true CSS width
// (cut at a stated height, with the first-screen line drawn) and a legend column. Usage: node mock.cjs <outdir>
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs = require('fs');
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });

const CSS = `
*{box-sizing:border-box}body{margin:0;background:#1b1f27;font:13px/1.45 "DejaVu Sans Mono",monospace;color:#d6dbe4}
.frame{display:flex;gap:18px;padding:18px;align-items:flex-start}
.dev{position:relative;background:#0b0e14;border:1px solid #39404d;overflow:hidden;flex:none}
.legend{width:380px;flex:none;font:13px/1.45 "DejaVu Sans",sans-serif;color:#cfd5df}
.legend h1{font:700 17px/1.2 "DejaVu Sans",sans-serif;margin:0 0 4px;color:#fff}.legend .sub{color:#8b93a1;margin:0 0 10px}
.legend ol{margin:0;padding-left:0;list-style:none}.legend li{margin:0 0 8px;display:flex;gap:8px}
.legend li b.n{flex:none}
.n{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:#ff8a00;color:#000;font:700 11px/1 "DejaVu Sans",sans-serif}
.pin{position:absolute;z-index:50;box-shadow:0 0 0 2px #0b0e14}
.fold{position:absolute;left:0;right:0;border-top:2px dashed #ff5a5a;z-index:40}
.fold span{position:absolute;right:4px;top:-17px;background:#ff5a5a;color:#000;font:700 10px/1 "DejaVu Sans",sans-serif;padding:2px 4px}
.cut{position:absolute;left:0;right:0;bottom:0;height:22px;background:repeating-linear-gradient(135deg,#0b0e14 0 6px,#2a2f39 6px 12px);color:#aaa;font:10px/22px sans-serif;text-align:center;z-index:45}
.hdr{height:56px;border-bottom:1px solid #2c3340;display:flex;align-items:center;gap:10px;padding:0 14px;background:#0d1118}
.hdr .brand{font:700 20px/1 "DejaVu Sans Condensed",sans-serif;letter-spacing:.04em;color:#fff}
.hdr .tabs{display:flex;margin-left:auto;border:1px solid #2c3340}.hdr .tabs i{font:600 11px/1 sans-serif;padding:9px 8px;border-left:1px solid #2c3340;font-style:normal}
.hdr .tabs i.on{background:#3a2a10;color:#ffb347}.hdr .menu{border:1px solid #39404d;padding:8px 10px;font:600 12px sans-serif}
.pg{padding:12px 16px}
.bar{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline;margin:0 0 8px}
.bar b{font:700 22px/1 "DejaVu Sans Condensed",sans-serif;letter-spacing:.05em;color:#fff}
.bar a,.lk{color:#ffb347;text-decoration:underline}
.dim{color:#8b93a1}.small{font-size:12px}
.viewer{border:1px solid #4a5160;background:#10141c;padding:10px 12px}
.st{font:600 10px/1 "DejaVu Sans",sans-serif;color:#8b93a1;letter-spacing:.08em;text-transform:uppercase;margin:0 0 4px}
.tbar{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 4px;align-items:center}.tbar i{font:600 13px/1 "DejaVu Sans Condensed",sans-serif;letter-spacing:.06em;text-transform:uppercase;font-style:normal;border:1px solid #39404d;padding:6px 12px;min-height:44px;min-width:44px;display:inline-flex;align-items:center;white-space:nowrap}.ph .tbar i{font-size:12px;padding:6px 9px}.ph .tbar.cmp{gap:4px}.tbar .plans{font:12px/1.4 "DejaVu Sans Mono",monospace;color:#8b93a1;flex-basis:100%}
.tbar i.on{border-color:#ffb347;box-shadow:inset 0 -2px #ffb347}.tbar i.off{color:#5c6370}
.ov{height:8px;background:#232936;position:relative;margin:6px 0 2px}.ov:after{content:"";position:absolute;right:0;top:0;bottom:0;width:12%;background:#8a6a2a}
.win{margin:6px 0}
.xpl{border:1px solid #2c3340;position:relative;background:#0b0e14}
.bands{display:flex;height:22px}.bands i{flex:1;font:10px/22px sans-serif;font-style:normal;text-align:center;color:#ddd;border-top:4px solid var(--c);overflow:hidden;white-space:nowrap}
.lane{border-top:1px solid #2c3340;position:relative;padding:6px 8px}
.lane .ln{font:600 10px/1 sans-serif;letter-spacing:.08em;color:#8b93a1;text-transform:uppercase}
.track{position:relative;height:74px}.track:before{content:"";position:absolute;left:0;right:0;top:30px;border-top:1px solid #39404d}
.mk{position:absolute;top:24px;width:12px;height:12px;border-radius:50%;border:2px solid #cfd5df;margin-left:-6px;background:#0b0e14}
.mk.f{background:#ffb347;border-color:#ffb347}.mk.sel{box-shadow:0 0 0 3px #ffb347}
.ml{position:absolute;font-size:11px;white-space:nowrap;transform:translateX(-50%)}
.scale{display:flex;justify-content:space-between;font-size:10px;color:#8b93a1;padding:3px 6px;border-top:1px solid #2c3340}
.after p{margin:6px 0}
.tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:12px 0 0}
.tile{border:1px solid #2c3340;background:#131924;padding:7px 10px 18px;position:relative;min-height:62px}
.tile .tn{font:700 13px/1.15 "DejaVu Sans Condensed",sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#fff}
.tile .tr{font-size:11px;color:#8b93a1;margin-top:3px}
.tile[aria-current]{border-color:#ffb347;box-shadow:inset 3px 0 0 #ffb347;background:rgba(255,179,71,.07)}
.tile .g{position:absolute;right:8px;bottom:4px;font:600 9px/1 sans-serif;color:#ffd27a;text-transform:uppercase}
.insp{border-top:1px solid #2c3340;margin-top:12px;padding-top:8px}
.insp h3{font:700 17px/1.15 "DejaVu Sans Condensed",sans-serif;letter-spacing:.04em;text-transform:uppercase;margin:0 0 4px;color:#fff}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:6px;margin-top:8px}
.card{border:1px solid #2c3340;padding:8px 10px}.card .ct{color:#fff;text-decoration:underline;font:600 13px/1.3 "DejaVu Sans",sans-serif}
.card p{margin:4px 0 0;font-size:12px}
.below{margin-top:14px;border-top:1px solid #2c3340;padding-top:8px}
.panel{position:absolute;top:56px;right:0;bottom:0;background:#0f131b;border-left:1px solid #4a5160;padding:0 16px;overflow:hidden;z-index:30}
.dbar{display:flex;justify-content:flex-end;gap:6px;padding:8px 0;border-bottom:1px solid #2c3340}
.dbar i,.dnav i{font:600 11px/1 sans-serif;font-style:normal;border:1px solid #39404d;padding:10px 10px}
.dnav{display:flex;gap:6px;padding:8px 0;border-bottom:1px solid #2c3340;flex-wrap:wrap}
.eh{font:600 20px/1.2 "DejaVu Sans",sans-serif;color:#fff;margin:12px 0 8px}
.img{background:linear-gradient(135deg,#2e7d32,#9ccc65 60%,#cfe8ff);border:1px solid #39404d;display:flex;align-items:center;justify-content:center;color:#082;font:600 12px sans-serif}
.cap{font-size:11px;color:#9aa3b1;margin:4px 0}
.prose{font:14px/1.6 "DejaVu Sans Mono",monospace;color:#e6e9ef}
.grp{border-top:1px solid #2c3340;margin-top:10px;padding-top:6px}.grp h4{font:600 11px/1 sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#8b93a1;margin:4px 0}
.claim{border-left:3px solid #4a5160;padding:4px 8px;margin:6px 0}.claim .cl{font:600 12px sans-serif;color:#fff}
.src{border:1px solid #2c3340;padding:6px 8px;margin-top:8px}.src summary{font:600 12px sans-serif}
.hl{outline:2px solid #ff8a00;outline-offset:2px}
.sheet{position:absolute;left:0;right:0;bottom:0;top:8px;background:#0f131b;border-top:1px solid #4a5160;box-shadow:0 -8px 24px rgba(0,0,0,.6);padding:0 14px;z-index:30;overflow:hidden}
.handle{flex:1;border:1px solid #39404d;height:36px;position:relative}.handle:before{content:"";position:absolute;left:50%;top:6px;width:40px;height:4px;margin-left:-20px;background:#4a5160}
.scrim{position:absolute;inset:0;background:rgba(0,0,0,.45);z-index:29}
.reading{border:1px solid #4a5160;background:#0f131b;padding:0 14px 10px;margin-top:12px}
.jump{display:inline-block;border:1px solid #39404d;padding:6px 8px;font:600 11px sans-serif}
.rails{display:grid;grid-template-columns:200px minmax(0,1fr) 200px;gap:10px}
.rail .tile{margin-bottom:6px}
`;
const BANDS = [['Ep', '#7fa056', 1], ['Ordovician', '#009270', 1], ['S', '#b3e1b6', .5], ['Devonian', '#cb8c37', 1.2], ['Carboniferous', '#67a599', 1.3], ['Permian', '#f04028', .9], ['Triassic', '#812b92', 1], ['Jurassic', '#34b2c9', 1.1], ['Cretaceous', '#7fc64e', 1.6], ['Paleogene', '#fd9a52', .9], ['N', '#ffe619', .4]];
const MARKS = [['End-Ordovician', 82.4], ['Frasnian–Famennian', 69.1], ['End-Permian', 46.7], ['End-Triassic', 37.4], ['End-Cretaceous', 12.3, 1]];
const header = (w) => `<div class="hdr"><span class="brand">${w < 600 ? 'MOTHER EARTH' : '◐ MOTHER EARTH'}</span>${w >= 900 ? `<span class="tabs"><i>EARTH NOW</i><i class="on">TIMELINE</i><i>MOON</i><i>SUN</i><i>TIDES</i><i>ANIMALS</i><i>SIGNALS</i></span>` : '<span style="margin-left:auto" class="dim">08:35:22 UTC</span>'}<span class="menu">MENU</span></div>`;
const toolbar = (compact) => `<div class="tbar${compact ? ' cmp' : ''}"><i>◀ Older</i><i class="off">Newer ▶</i><i>＋ Zoom in</i><i>− Zoom out</i><i>Whole Earth</i><i class="on">Complex life</i><i>Last 400,000 years</i><i>Reset view</i><i>List</i><span class="plans">Not on the timeline yet: Human history (no dated entries on the axis yet)</span></div>`;
function axis(w, o = {}) {
  const narrow = w < 700;
  const bands = BANDS.map(([n, c, f]) => `<i style="--c:${c};flex:${f}">${narrow && n.length > 3 ? n[0] : n}</i>`).join('');
  const marks = MARKS.map(([n, x, sel], i) => `<span class="mk${i === 4 ? ' f' : ''}${o.sel && sel ? ' sel' : ''}" style="left:${100 - x}%"></span><span class="ml" style="left:${100 - x}%;top:${i % 2 ? 58 : 42}px">${narrow ? n.split(/[ –]/)[0].replace('End-', 'E-') : n}</span>`).join('');
  return `<p class="small"><span class="dim">Revision tl-2026-11-R4, released 25 Nov 2026 ·</span> <span class="lk">What changed</span></p>
<p class="small dim" style="margin:2px 0">This release shows the conventional Big Five mass extinctions, placed on the ICS chart, and 4 dated finds of humans and human relatives reviewed for this page. Other finds are not yet reviewed, or their full text is not yet verified. Empty stretches are not periods where nothing happened.</p>
${toolbar(o.compact)}
<div class="ov"></div><div class="small dim" style="display:flex;justify-content:space-between"><span>Overview 4567 Ma</span><span>today</span></div>
<p class="win">Showing 538.8 to 0 Ma (million years ago). Span 538.8 million years. Older on the left.</p>
<div class="xpl"><div class="bands">${bands}</div>
<div class="lane"><span class="ln">Mass extinctions</span><div class="track">${marks}</div></div>
<div class="lane"><span class="ln">Humans and human relatives</span><p class="small dim" style="margin:4px 0">Marks and ranges show dates or age limits assigned to particular finds or deposits. They do not show how long a group lived. Overlap in date does not establish shared place or contact.</p>
<p class="small" style="margin:4px 0">Not resolved at this scale. These finds are drawn, one row each, in a window of 2 million years or less.</p><span class="tbar" style="margin:2px 0"><i>Show the last 400,000 years</i></span></div>
<div class="scale"><span>500</span><span>400</span><span>300</span><span>200</span><span>100</span><span>0 Ma</span></div></div>
<div class="after small dim"><p>Drag to move. Click the timeline, or press Enter on it, to zoom with the mouse wheel; arrow keys move and + or − zoom while it has focus.</p>
<p><span class="tbar" style="display:inline-flex;margin:0"><i>Periods on the chart (12) ▸</i></span></p>
<p>Earth systems and life · No entries yet</p>
<p>Key: ● dated, uncertainty stated · ○ dated, uncertainty not stated · ◇ placed at a dated event · ~ approximate · ⟷ approximate interval · ▭ modelled range. A bar or whisker drawn to scale shows the stated range; ‹ or › means it continues beyond this view. …</p>
<p>Chart: ICS International Chronostratigraphic Chart v2026-06 (CC BY 4.0). Episode sources as cited in each entry. …</p></div>`;
}
const TILES = [
  ['Mass extinctions', '5 entries · the conventional Big Five on the ICS chart', 'dated', 'Dated'],
  ['Humans and human relatives', '4 dated finds · one row each', 'finds', 'Dated finds'],
  ['Dates without a year', '1 account · year unstated', 'shelf', 'Year unstated'],
  ['What changed', '4 revisions · latest tl-2026-11-R4, released 25 Nov 2026', 'changes', 'Records']];
const tiles = (sel, cols, opened) => `<div class="tiles" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${TILES.map(([n, r, id, g], i) => `<div class="tile"${i === sel ? ' aria-current="true"' : ''}><div class="tn">${n}</div><div class="tr">${r}</div><span class="g">${opened && i === sel ? 'entry open' : g}</span></div>`).join('')}</div>`;
const ECARDS = [['End-Ordovician mass extinction', 'Approximate extinction interval: ~445–443 Ma'], ['Frasnian–Famennian extinction (Late Devonian)', 'Boundary age: no older than 372.4 Ma'], ['End-Permian mass extinction', 'Estimated extinction onset: 251.941 ± 0.037 Ma (uncertainty as stated by the source)'], ['End-Triassic mass extinction', 'Approximate age of the extinction level in the rock record: ~201.5 Ma (approximate, as stated)'], ['End-Cretaceous mass extinction', 'Impact age: 66.02 Ma (uncertainty not stated)']];
const insp = (cols) => `<div class="insp"><p class="st">Selected view · the released “Dated entries” section, moved whole</p><h3>Dated entries <span class="dim">(5)</span></h3><p class="small dim" style="margin:0">Entries are placed at the precision their sources support. Mass extinctions, oldest first.</p>
<div class="cards" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${ECARDS.map(([t, d]) => `<div class="card"><span class="ct">${t}</span><p>${d}</p></div>`).join('')}</div></div>`;
const entry = (o = {}) => `<h2 class="eh">End-Cretaceous mass extinction</h2>
${o.evidence ? '' : `<div class="img" style="height:${o.imgH || 300}px">NASA/JPL PIA03379 relief map (released image, loaded on first open)</div>
<p class="cap">Radar height map of the north-west Yucatán Peninsula, Mexico, with NASA's labels. … This is a rendering of elevation measurements, not a photograph of the crater. Data: Shuttle Radar Topography Mission, February 2000.</p>
<p class="cap"><span class="lk">Image: NASA/JPL (PIA03379) ↗</span> · <span class="lk">used under NASA's Images and Media Usage Guidelines ↗</span></p>
<p class="prose">About 66 million years ago, a mass extinction marked the end of the Cretaceous Period.<sup class="lk">[1] [2]</sup> An estimated three-quarters of species were lost, including every dinosaur that was not a bird.<sup class="lk">[1] [2]</sup> At that time a large asteroid struck what is now Mexico's Yucatán Peninsula …</p>`}
${o.evidence ? `<div class="src hl"><details open><summary>Sources for these sentences ▾</summary><ol class="small"><li>O'Connor LK et al. (2024) Terrestrial evidence for volcanogenic sulfate-driven cooling event ~30 kyr before the Cretaceous-Paleogene mass extinction. Science Advances 10: eado5478 · Introduction · doi ↗ …</li><li>… (the released list, unchanged)</li></ol></details></div>
<div class="grp hl"><h4>How we know</h4>
<div class="claim"><div class="cl">Impact age</div><div>66.02 Ma (uncertainty not stated)</div><div class="small">The Chicxulub impact in Yucatán is dated to 66.02 million years ago (no uncertainty given in the passage). — Wilf et al. 2023 · Introduction · doi ↗ · CC BY 4.0</div></div>
<div class="claim"><div class="cl">Extinction placed at the dated impact (synchrony evidence cited)</div><div>at the impact age, 66.02 Ma</div><div class="small">… high-precision dating has established that the impact and the extinction were synchronous. — O'Connor et al. 2024 · doi ↗</div></div></div>
<div class="grp"><h4>Accounts of the cause, and findings that qualify or differ</h4><div class="claim"><div class="cl">Attributed account of the cause</div><div class="small">… (three attributed accounts of the cause and five findings that qualify or differ, as released)</div></div></div>
<div class="grp"><h4>On the chart</h4><div class="claim"><div class="cl">ICS chart boundary (v2026-06)</div><div class="small">Cretaceous–Paleogene 66.00 Ma · Shown beside the source value, not merged with it. The chart supplies the boundary only, not the event date.</div></div></div>
<div class="grp"><h4>Review and changes</h4><p class="small">Evidence last reviewed: 10 Nov 2026 · <span class="lk">Changed in revision tl-2026-11-R3</span>: account and image added · Account and image reviewed: 23 Nov 2026. …</p></div>` : ''}`;
const detailBar = (sheet) => sheet ? `<div class="dbar"><span class="handle"></span><i>✕</i></div>` : `<div class="dbar"><i>✕</i></div>`;
const dnav = (extra) => `<div class="dnav"><i>◀ Older entry</i><i>Newer entry ▶</i>${extra || ''}</div>`;

function page(w, st) {
  // st: initial | open | evidence ; layout chosen by width (recommended design) unless st.railsA
  const phone = w <= 720, tab = w > 720 && w < 1200;
  const cols = w >= 1200 ? 4 : w > 720 ? 4 : 2;
  const cardCols = w >= 1200 ? 3 : w >= 900 ? 2 : 1;
  let h = header(w) + `<div class="pg${phone ? ' ph' : ''}"${st.panel ? ` style="margin-right:${Math.min(Math.round(w * .4), 600)}px"` : ''}>`;
  h += `<div class="bar"><b>Timeline</b><span class="dim small">Deep time · 4 views</span><span class="lk small">All on one page</span>${phone ? '<span class="jump">Lists ↓</span>' : ''}</div>`;
  h += `<p class="small dim" style="margin:0 0 8px">What written and physical sources state, with their dates as given. Each line says whether it is the source’s statement, our conversion, our model, our present-day reference or a gap. No lines or arrows connect entries.</p>`;
  if (st.railsA) {
    h += `<div class="rails"><div class="rail"><p class="st">On the timeline</p>${TILES.slice(0, 2).map(([n, r], i) => `<div class="tile"${i === 0 ? ' aria-current="true"' : ''}><div class="tn">${n}</div><div class="tr">${r}</div></div>`).join('')}</div><div class="viewer">${axis(560)}${insp(2)}</div><div class="rail"><p class="st">Kept with the dates</p>${TILES.slice(2).map(([n, r]) => `<div class="tile"><div class="tn">${n}</div><div class="tr">${r}</div></div>`).join('')}</div></div>`;
  } else {
    h += `<div class="viewer"><p class="st">Viewer · deep time (the released axis section, moved whole)</p>${axis(st.panel ? w * .6 : w, { compact: phone, sel: st.sel })}`;
    h += `<p class="st" style="margin-top:12px">${phone ? 'Choose a list' : 'Lists and records'}</p>${tiles(0, cols, st.inline)}`;
    if (st.inline) h += `<div class="reading"><div class="dbar" style="justify-content:space-between"><span class="small dim">Open entry · inline reading area above the list (non-modal; the list stays rendered below)</span><span style="display:flex;gap:6px"><i>↑ Back to the timeline</i><i>✕ Close</i></span></div>${dnav()}${entry({ evidence: st.evidence, imgH: Math.round((w - 90) * 581 / 1024 * .62) })}</div>` + insp(cardCols);
    else h += insp(cardCols);
    if (phone) h += `<p style="margin-top:10px"><span class="jump">Back to the timeline ↑</span></p>`;
    h += `</div><div class="below small dim"><p>Released below the viewer, unchanged: none (all Timeline sections are inside the viewer); footer and Sources link as released.</p></div>`;
  }
  h += `</div>`;
  if (st.panel) h += `<div class="panel" style="width:${Math.min(Math.round(w * .4), 600)}px">${detailBar()}${dnav()}${entry({ evidence: st.evidence, imgH: Math.round(Math.min(w * .4, 600) * 581 / 1024 * .9) })}</div>`;
  if (st.sheet) h += `<div class="scrim"></div><div class="sheet">${detailBar(true)}${dnav()}${entry({ evidence: st.evidence, imgH: Math.round((w - 28) * 581 / 1024) })}</div>`;
  return h;
}

const FRAMES = [
  { f: 'D1-1440-initial', w: 1440, h: 1240, fold: 900, st: {}, t: 'Desktop 1440 × 900 · initial view (recommended: B, tile strip)', notes: [
    [2, 92, 'Subject bar: page name, “4 views”, and “All on one page” = a real link to timeline.html?design=full (the released page).'],
    [16, 190, 'The released axis section (#axis-wrap) moved whole into the viewer: revision line, coverage statement, toolbar, overview, window line, explorer, key, credit. Nothing copied.'],
    [1200, 260, 'Toolbar as released: same buttons, labels, order and 44 px targets; the “Not on the timeline yet” note sits inside it, as released.'],
    [16, 520, 'Explorer at full viewer width: lane ≈ 1,340 px (released 1,366 px). Rails beside it (option A) would cut it to ≈ 850 px (estimate).'],
    [16, 960, 'Tile strip: four tiles under the axis select which released list section shows below. Tiles never move the time window and never load. Tile lines: counts and kinds only.'],
    [16, 1070, 'Inspector: the released “Dated entries” section moved whole. Card titles open entries exactly as released.']] },
  { f: 'D1A-1440-rails', w: 1440, h: 1100, fold: 900, st: { railsA: true }, t: 'Desktop 1440 · option A for comparison (family rails)', notes: [
    [20, 150, 'Option A: SIGNALS/Moon/Sun rails, two tiles each side (only four tiles: rails are sparse).'],
    [700, 520, 'The axis is squeezed to ≈ 850 px (estimate): dense labels and clusters arrive sooner.'],
    [20, 330, 'Not recommended for Timeline; recorded so the trade-off is visible (D1).']] },
  { f: 'D2-1440-entry-open', w: 1440, h: 1100, fold: 900, st: { panel: true, sel: true }, t: 'Desktop 1440 · an entry opened from its mark (≥ 1200 px: released side panel)', notes: [
    [1000, 75, 'Released detail panel at ≥ 1200 px (non-modal region, 40 vw ≤ 600 px, own scroll; ✕, Esc and Back close it).'],
    [380, 600, 'The axis stays visible beside the entry with the selected mark ringed.'],
    [880, 128, 'Older / Newer entry and “Look in the whole timeline” unchanged.'],
    [20, 960, 'Tiles and the inspector reflow into the narrower main column (the panel’s released margin); nothing hidden.']] },
  { f: 'D3-1440-evidence', w: 1440, h: 1100, fold: 900, st: { panel: true, sel: true, evidence: true }, t: 'Desktop 1440 · the same entry, evidence and details', notes: [
    [880, 76, 'Evidence stays inside the entry in released order: sources (citation buttons open the list), “How we know” claims with each source’s own wording, attributed accounts, chart boundary, review and changes.'],
    [880, 330, 'Every claim keeps label, value, stated uncertainty (or “not stated”), source, section, DOI and licence.'],
    [880, 760, '“Changed in revision tl-2026-11-R3”: the module asks the host to expose the What changed list (hook), then pushes the jump and reveals the record; the panel stays open, as released.']] },
  { f: 'T1-1024-initial', w: 1024, h: 1540, fold: 768, st: {}, t: 'Tablet landscape 1024 × 768 · initial view', notes: [
    [2, 220, 'Same order as desktop. Axis full width (lane ≈ 960 px; released 990).'],
    [16, 1000, 'Four tiles in one row; two-column cards.'],
    [900, 30, 'Header tabs as released.']] },
  { f: 'T2-1024-entry-open', w: 1024, h: 2300, fold: 768, st: { inline: true }, t: 'Tablet 1024 · entry open inline (D3(d), GPT’s and Claude’s rev 2 recommendation)', notes: [
    [2, 220, 'Axis keeps its full width above. Released panel here: 420 px, axis lane 570 px.'],
    [16, 1000, 'Inline reading area placed ABOVE the selected list; the list stays rendered below it (never hidden), so openers and records are always visible to the module’s checks.'],
    [560, 1090, 'Opening focuses the entry heading (scrolls to it). “↑ Back to the timeline” only scrolls; ✕ and Back close as released.']] },
  { f: 'T2c-1024-panel', w: 1024, h: 1300, fold: 768, st: { panel: true, sel: true }, t: 'Tablet 1024 · alternative D3(c): released panel from 900 px', notes: [
    [600, 75, 'Released 420 px panel: the axis stays visible beside the entry, but its lane drops to ≈ 570 px (measured) and the tile strip narrows.'],
    [20, 960, 'Tiles wrap into the narrower column. Owner choice between this and inline (T2).']] },
  { f: 'T3-768-initial', w: 768, h: 1700, fold: 1024, st: {}, t: 'Tablet portrait 768 × 1024 · initial view', notes: [
    [2, 220, 'Axis full width (lane ≈ 700 px). Toolbar wraps by the real labels (two rows here).'],
    [16, 1050, 'Four tiles in one row (names wrap); one-column cards.']] },
  { f: 'T4-768-entry-open', w: 768, h: 2700, fold: 1024, st: { inline: true }, t: 'Tablet 768 · entry open inline (D3(c) and D3(d))', notes: [
    [16, 1030, 'Inline at full width, above the list. Released today: a 384 px panel halves the page, the axis lane drops to 350 px and the axis sits below the first screen.'],
    [2, 220, 'Axis above, unchanged by opening an entry.'],
    [16, 2050, 'The selected list stays below the entry. Choosing another tile changes this list and moves focus to its heading; the entry stays open above.']] },
  { f: 'P0-600-initial', w: 600, h: 2000, fold: 960, st: {}, t: 'Large phone 600 (≤ 720) · initial view', notes: [
    [2, 64, '“Lists ↓” jump link in the subject bar.'],
    [2, 380, 'Toolbar: released labels, order and 44 px targets; it wraps into as many rows as the labels need. Compaction (D9) only tightens gaps; any gain is measured at preview.'],
    [2, 1150, 'Tiles 2 × 2 directly above the list they choose (D4).']] },
  { f: 'P1-390-initial', w: 390, h: 2400, fold: 844, st: {}, t: 'Phone 390 × 844 · initial view (stacked)', notes: [
    [2, 64, 'Subject bar with “Lists ↓”.'],
    [2, 300, 'Coverage statement and revision stay first, beside the axis they qualify.'],
    [2, 470, 'Toolbar with the real labels and 44 px targets wraps to the rows it needs (here four plus the note). Released: 281 px tall. No row count or gain is promised; both are measured at preview at 360, 390 and 600 px with the intended and the fallback fonts.'],
    [2, 1560, 'Tiles 2 × 2, then the selected list, then “Back to the timeline ↑”.']] },
  { f: 'P2-390-entry-open', w: 390, h: 844, fold: 844, st: { sheet: true }, t: 'Phone 390 · entry open: released bottom sheet (modal)', notes: [
    [20, 20, 'Released sheet (≤ 720 px): modal dialog, focus kept inside, page behind inert and scroll-locked; handle, ✕, Esc and Back close it; focus returns to the opener.'],
    [20, 120, 'Older / Newer entry as released. The released story text, including its reviewed sentences, is unchanged.']] },
  { f: 'P3-390-evidence', w: 390, h: 844, fold: 844, st: { sheet: true, evidence: true }, t: 'Phone 390 · entry evidence in the sheet', notes: [
    [20, 140, 'Sources and claims scroll inside the sheet in released order; nothing moves to a tile.'],
    [20, 700, '“Changed in …”: the released visual close of the sheet, then the jump; the host exposes What changed before the record is revealed (hook).']] },
  { f: 'P4-360-initial', w: 360, h: 2500, fold: 640, st: {}, t: 'Small phone 360 × 640 · initial view', notes: [
    [2, 470, 'Same order; the toolbar wraps by its real labels (rows not fixed; measured at preview).'],
    [2, 1650, 'Tiles stay 2 × 2; long tile lines wrap and the tile grows, no truncation.']] }];


(async () => {
  const b = await chromium.launch();
  for (const F of FRAMES) {
    const legend = `<div class="legend"><h1>${F.t}</h1><p class="sub">Static annotated mockup · not the page · schematic proportions, system fonts, released wording and dates. Dashed red line: first screen (${F.fold} px).</p><ol>${F.notes.map((n, i) => `<li><b class="n">${i + 1}</b><span>${n[2]}</span></li>`).join('')}</ol></div>`;
    const pins = F.notes.map((n, i) => `<span class="n pin" style="left:${n[0]}px;top:${n[1]}px">${i + 1}</span>`).join('');
    const html = `<!doctype html><meta charset="utf-8"><style>${CSS}</style><div class="frame"><div class="dev" style="width:${F.w}px;height:${F.h}px">${page(F.w, F.st)}${pins}${F.fold < F.h ? `<div class="fold" style="top:${F.fold}px"><span>first screen ${F.fold}px</span></div>` : ''}<div class="cut">frame cut at ${F.h}px</div></div>${legend}</div>`;
    fs.writeFileSync(`${OUT}/${F.f}.html`, html);
    const ctx = await b.newContext({ viewport: { width: F.w + 36 + 18 + 380, height: F.h + 36 } });
    const pg = await ctx.newPage(); await pg.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await pg.goto('file://' + OUT + '/' + F.f + '.html'); await pg.screenshot({ path: `${OUT}/${F.f}.png`, fullPage: true }); await ctx.close();
    console.log(F.f);
  }
  await b.close();
})();
