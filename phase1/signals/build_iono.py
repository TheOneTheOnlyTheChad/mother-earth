#!/usr/bin/env python3
"""SIGNALS section 9 ionosphere: build tooling for one ionogram with separately drawn labels (assessment rev 2.1, D1-D11).

Since 8 Dec 2026 one image is permitted (SANSA Space Science, 8 Dec; GIRO/LGDC, 7 Dec): GR13L, 2 May 2024 10:25 UT, published
only as the pixel-identical lossless WebP at assets/signals/ionosphere/, with the exact acknowledgement, a link to the original
LGDC source page, labels kept as a separate layer and every quoted autoscaled value labelled. Its payload content is committed at
phase1/signals/iono/gr13l/content.json (schema 2). Everything else retained stays private on the Mac and never enters the
repository: the correspondence, the retrieved PNG, the other two ionograms, the ionogram lists and the earlier payload
revisions r0 and r1. check-activated proves that boundary; check-disabled remains for trees before the activation.

  make-image   --png A1.png --out DIR            lossless WebP, pixel-identical to the PNG (checked), plus its pins
  enable       --tree EXPORT --payload DIR --out OUT --key KEY
                                                 copy EXPORT to OUT and add the feature (section, loader, catalogue
                                                 state, Sources entry, module with injected data, image asset)
  disable      --tree EXPORT --out OUT          the inverse of enable: copy EXPORT without the feature (used to rebuild and compare)
  check-disabled --tree EXPORT [--forbid-sha HEX ...]
                                                 prove the feature and its payload are absent from EXPORT
  check-activated --tree EXPORT --forbid-sha HEX ... --forbid-pixels PNG ... --permit-pixels PNG
                                                 prove the activated tree publishes only the permitted image, once, at its
                                                 path, with the providers' conditions, and none of the other private material
Exit 0 on success; any failed check exits 1 with the reason.
"""
import argparse, base64, hashlib, html, json, os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
IONO = os.path.join(HERE, 'iono')
SRC_JS = os.path.join(IONO, 'signals-iono.src.js')
ASSET_DIR = 'assets/signals/ionosphere'
MODULE = 'signals-iono.js'
CONTENT_KEYS = ['schema', 'image', 'alt', 'calibration', 'classes', 'marks', 'intro_html', 'describe_html', 'table_caption', 'rows', 'about_items',
                'credit_html', 'sources_html', 'catalogue_state', 'acknowledgement', 'source_url', 'autoscaled_aliases', 'source']
SCHEMA = 'me-signals-iono-2'
AUTO = 'autoscaled — not manually verified'
LABEL_WITHIN = 80   # characters after a quoted autoscaled number within which its label must appear (same sentence)   # the label SANSA's permission requires on every quoted autoscaled value (8 Dec 2026)
# The one image the providers permitted (SANSA 8 Dec 2026; GIRO/LGDC 7 Dec 2026): GR13L, 2 May 2024 10:25 UT, as a pixel-identical
# lossless WebP. check-activated allows these bytes only at this path.
PERMITTED = {'assets/signals/ionosphere/signals-iono-GR13L_20240502_102500.webp': '6f36e687ecd96675cbbd6e558b02e5b3307f0db1752b94c613c087b64af7f4f6'}
# The private correspondence never enters the repository, not even as markers: check-activated takes the private files with
# --forbid-text-from at check time (local runs only) and fails if any of their distinctive lines or addresses occurs in the tree.
KINDS = {'obs', 'der'}
VALUE_KINDS = {'scaled from observed traces', 'read from observed traces', 'predicted', 'derived', 'model', 'confidence code'}


def die(msg):
    print('FAIL: ' + msg); sys.exit(1)


def sha256(b):
    return hashlib.sha256(b).hexdigest()


def once(s, a, b, what):
    n = s.count(a)
    if n != 1: die(f'{what}: anchor found {n} times (need exactly 1): {a[:70]!r}')
    return s.replace(a, b)


def make_image(a):
    from PIL import Image
    import io
    png = open(a.png, 'rb').read()
    im = Image.open(io.BytesIO(png)).convert('RGB')
    w = io.BytesIO(); im.save(w, 'WEBP', lossless=True, method=6); webp = w.getvalue()
    back = Image.open(io.BytesIO(webp)).convert('RGB')
    if back.size != im.size or back.tobytes() != im.tobytes(): die('WebP is not pixel-identical to the PNG')
    os.makedirs(a.out, exist_ok=True)
    name = os.path.splitext(os.path.basename(a.png))[0] + '.webp'
    open(os.path.join(a.out, name), 'wb').write(webp)
    print(json.dumps({'png': [os.path.basename(a.png), len(png), sha256(png)], 'webp': [name, len(webp), sha256(webp)],
                      'size': list(im.size), 'pixel_identical': True}))


def load_content(payload, image_dir=None):
    c = json.load(open(os.path.join(payload, 'content.json'), encoding='utf-8'))
    if list(c.keys()) != CONTENT_KEYS: die('content.json keys ' + str(list(c.keys())))
    if c['schema'] != SCHEMA: die('content.json schema')
    f, n, h, mime, w, hh = c['image']
    ip = os.path.join(payload, f)
    if not os.path.exists(ip) and image_dir: ip = os.path.join(image_dir, f)
    raw = open(ip, 'rb').read()
    if len(raw) != n or sha256(raw) != h: die('payload image does not match content.json pins')
    if mime not in ('image/webp', 'image/png'): die('image mime')
    for m in c['marks']:
        if len(m) != 8 or m[3] not in KINDS or not (0 <= m[1] <= w and 0 <= m[2] <= hh) or not m[4] or not (0 <= m[5] < w and 0 <= m[6] < hh) or not isinstance(m[7], dict): die('mark ' + str(m))
    if [m[0] for m in c['marks']] != list(range(1, len(c['marks']) + 1)): die('marks must be numbered 1..n')
    for r in c['rows']:
        if len(r) != 3 or r[2] not in VALUE_KINDS: die('row ' + str(r))
    check_conditions(c)
    return c, raw


def text_of(h):
    return html.unescape(re.sub(r'<[^>]+>', '', h))


def check_conditions(c):
    """The providers' conditions (SANSA 8 Dec 2026), checked on the payload before anything is built:
    the acknowledgement verbatim in the credit and the Sources entry; the original source page linked from both;
    every quoted autoscaled number labelled AUTO in the same sentence (table values are labelled by the builder)."""
    ack, url = c['acknowledgement'], c['source_url']
    if not ack or not url.startswith('https://'): die('acknowledgement and source_url are required')
    href = 'href="' + html.escape(url, quote=True) + '"'
    for k in ('credit_html', 'sources_html'):
        if ack not in text_of(c[k]): die(f'{k} does not carry the acknowledgement verbatim')
        if href not in c[k]: die(f'{k} does not link the original source page')
    src = c['source']
    if not isinstance(src, dict) or src.get('acknowledgement') != ack or src.get('source_url') != url or src.get('image') != c['image'][:3]:
        die('source (SOURCE.json) must repeat the acknowledgement, the source URL and the image pins')
    toks = set(c['autoscaled_aliases'])
    for r in c['rows']: toks |= set(re.findall(r'\d+(?:\.\d+)?', r[1]))
    texts = [('intro', c['intro_html']), ('describe', c['describe_html']), ('sources', c['sources_html']), ('table caption', c['table_caption'])]
    texts += [(f'mark {m[0]}', m[4]) for m in c['marks']] + [(f'about {i + 1}', x) for i, x in enumerate(c['about_items'])]
    bad = []
    for name, h in texts:
        for sent in re.split(r'(?<=[.;!?])\s+|\n', text_of(h)):
            for t in toks:
                for mt in re.finditer(r'(?<![\d.])' + re.escape(t) + r'(?![\d])(?!\.\d)', sent):   # the label must follow the number closely
                    if AUTO not in sent[mt.start():mt.end() + LABEL_WITHIN]: bad.append(f'{name}: {t} in "{sent[:90]}"')
    if bad: die('quoted autoscaled values without the label "' + AUTO + '": ' + '; '.join(sorted(set(bad))[:8]))


def check_anchors(c, raw):
    """R1 (GPT preview review): every label's leader line must end on a real pixel of the feature it names. For each mark the
    payload's rule gives the pixel class the anchor must hit (within 2 px), the frequency and height window it must lie in
    (through the payload's grid calibration of the image), and optionally a ratio to another class's median height in the same
    narrow frequency band, or that it lies below that class. The badge itself must not cover any classified pixel."""
    from PIL import Image
    import io, statistics
    im = Image.open(io.BytesIO(raw)).convert('RGB'); px = im.load(); W, H = im.size
    cal = c['calibration']; (x0, f0, x1, f1), (y0, h0, y1, h1) = cal['x'], cal['y']
    F = lambda x: f0 + (x - x0) * (f1 - f0) / (x1 - x0); Hk = lambda y: h0 + (y - y0) * (h1 - h0) / (y1 - y0)
    cls = {k: {tuple(v) for v in vs} for k, vs in c['classes'].items()}
    allc = set().union(*cls.values())
    def band_median(k, x, df, hr=None):   # median height of class k in a narrow frequency band, optionally within a height window
        hs = [Hk(y) for xx in range(W) if abs(F(xx) - F(x)) <= df for y in range(H) if px[xx, y] in cls[k] and (hr is None or hr[0] <= Hk(y) <= hr[1])]
        return statistics.median(hs) if hs else None
    out = []
    for n, bx, by, kind, text, ax, ay, rule in c['marks']:
        k = rule['class']
        if k not in cls: die(f'mark {n}: unknown class {k}')
        near = [(x, y) for x in range(ax - 2, ax + 3) for y in range(ay - 2, ay + 3) if 0 <= x < W and 0 <= y < H and px[x, y] in cls[k]]
        if not near: die(f'mark {n}: anchor ({ax},{ay}) is not on a {k} pixel')
        f, h = F(ax), Hk(ay)
        if not (rule['f'][0] <= f <= rule['f'][1] and rule['h'][0] <= h <= rule['h'][1]): die(f'mark {n}: anchor at {f:.2f} / {h:.0f} is outside its window {rule["f"]} / {rule["h"]}')
        got = {'mark': n, 'anchor': [ax, ay], 'class': k, 'f': round(f, 2), 'h': round(h, 1)}
        if 'ratio_to' in rule:
            m = band_median(rule['ratio_to'], ax, rule.get('df', 0.25), rule.get('ref_h'))
            if not m: die(f'mark {n}: no {rule["ratio_to"]} pixels in the same band')
            r = h / m; got['ratio'] = round(r, 2)
            if not (rule['ratio'][0] <= r <= rule['ratio'][1]): die(f'mark {n}: ratio {r:.2f} to {rule["ratio_to"]} outside {rule["ratio"]}')
        if 'below' in rule:
            m = band_median(rule['below'], ax, rule.get('df', 0.25), rule.get('ref_h'))
            if not m or not h < m: die(f'mark {n}: anchor is not below the {rule["below"]} trace')
            got['below_median'] = round(m, 1)
        covered = [(x, y) for x in range(bx - 12, bx + 13) for y in range(by - 12, by + 13)
                   if 0 <= x < W and 0 <= y < H and (x - bx) ** 2 + (y - by) ** 2 <= 144 and px[x, y] in allc]
        if covered: die(f'mark {n}: badge at ({bx},{by}) would cover {len(covered)} classified pixels')
        out.append(got)
    return out


def enable(a):
    c, raw = load_content(a.payload, getattr(a, 'image_dir', None))
    anchors = check_anchors(c, raw)
    if os.path.exists(a.out): die('--out exists: ' + a.out)
    shutil.copytree(a.tree, a.out, ignore=shutil.ignore_patterns('.git'))
    # module with injected data; SRI pinned in the loader
    src = open(SRC_JS, encoding='utf-8').read()
    data = {'img': c['image'], 'marks': [m[:4] + m[5:7] for m in c['marks']]}   # badge, kind, anchor; label texts and alt text are static in the page
    js = once(src, '/* BEGIN BUILDER DATA */\nconst P = null;\n/* END BUILDER DATA */',
              '/* BEGIN BUILDER DATA */\nconst P = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n/* END BUILDER DATA */', 'module data')
    head = js.index('(() => {')   # ship a one-line header; the full notes stay in the source
    js = '/* Mother Earth · Signals §9 ionosphere: one ionogram with separate labels (built by phase1/signals/build_iono.py). */\n' + js[head:]
    jsb = js.encode('utf-8')
    open(os.path.join(a.out, MODULE), 'wb').write(jsb)
    sri = 'sha384-' + base64.b64encode(hashlib.sha384(jsb).digest()).decode()
    os.makedirs(os.path.join(a.out, ASSET_DIR))
    open(os.path.join(a.out, ASSET_DIR, c['image'][0]), 'wb').write(raw)
    open(os.path.join(a.out, ASSET_DIR, 'SOURCE.json'), 'w', encoding='utf-8').write(json.dumps(c['source'], ensure_ascii=False, indent=1) + '\n')
    open_kb = round((c['image'][1] + len(jsb)) / 1000)
    # section
    sec = open(os.path.join(IONO, 'section.tpl.html'), encoding='utf-8').read()
    rows = '\n'.join(f'          <tr><th scope="row">{html.escape(p)}</th><td>{html.escape(v)} <span class="io-auto">({AUTO})</span></td><td>{html.escape(k)}</td></tr>' for p, v, k in c['rows'])
    about = '\n'.join(f'        <li>{x}</li>' for x in c['about_items'])
    KIND = {'obs': 'observed echoes', 'der': 'drawn by ARTIST (derived)'}
    key = '\n'.join(f'      <li value="{m[0]}"><b>{KIND[m[3]]}:</b> {html.escape(m[4])}</li>' for m in c['marks'])
    for k, v in (('{{INTRO}}', c['intro_html']), ('{{DESCRIBE}}', c['describe_html']), ('{{TABLE_CAPTION}}', html.escape(c['table_caption'])),
                 ('{{ROWS}}', rows), ('{{ABOUT}}', about), ('{{CREDIT}}', c['credit_html']),
                 ('{{OPEN_SIZE}}', f'two files, about {open_kb} KB'), ('{{KEY}}', key), ('{{ALT}}', html.escape(c['alt'], quote=True)),
):
        sec = once(sec, k, v, 'section ' + k)
    loader = open(os.path.join(IONO, 'loader.tpl.html'), encoding='utf-8').read()
    loader = once(once(loader, '{{KEY}}', a.key, 'loader key'), '{{SRI}}', sri, 'loader sri')
    p = os.path.join(a.out, 'signals.html'); s = open(p, encoding='utf-8').read()
    s = once(s, '  <section id="solar" class="sg-obs"', sec + '  <section id="solar" class="sg-obs"', 'signals.html section')
    i = s.index("<script>(()=>{const b=document.getElementById('sm-open')"); j = s.index('</script>', i) + len('</script>\n')
    s = s[:j] + loader + s[j:]
    s = once(s, 'available: magnetic field, historical record (one station); ionosphere not yet assessed',
             'available: magnetic field, historical record (one station); ' + c['catalogue_state'], 'catalogue state')
    s = once(s, '<li><b>The ionosphere</b> is a separate part of this section, not yet assessed.</li>',
             '<li><b>The ionosphere</b> is a separate part of this section: <a href="#ionosphere">one ionogram, below</a>.</li>', 'magnetic about item')
    open(p, 'w', encoding='utf-8').write(s)
    p = os.path.join(a.out, 'sources.html'); s = open(p, encoding='utf-8').read()
    s = once(s, '  <h2 id="signals-gw">', c['sources_html'].rstrip('\n') + '\n\n  <h2 id="signals-gw">', 'sources entry')
    s = once(s, '(the ionosphere part is not yet assessed)', '(the ionosphere part is described in its own entry below)', 'sources magnetic note')
    open(p, 'w', encoding='utf-8').write(s)
    ov = rebuild_overview(a.out, a.key)
    print(json.dumps({'module': [MODULE, len(jsb), sha256(jsb)], 'sri': sri, 'key': a.key, 'image': c['image'][:3], 'overview': ov,
                      'first_open_bytes': c['image'][1] + len(jsb), 'anchors': anchors, 'out': a.out}))


SERVED_UI = ('signals.html', 'index.html', 'sources.html')


IMG_EXT = ('.png', '.webp', '.jpg', '.jpeg', '.gif')


def blobs(t):
    """Every file under t (not .git) and every member of zip/tar archives, nested archives included: (label, bytes)."""
    import io, tarfile, zipfile
    def expand(label, b, depth):
        yield label, b
        if depth > 3: return
        low = label.lower()
        try:
            if low.endswith('.zip'):
                with zipfile.ZipFile(io.BytesIO(b)) as z:
                    for n in z.namelist():
                        if not n.endswith('/'): yield from expand(label + '!' + n, z.read(n), depth + 1)
            elif low.endswith(('.tar', '.tgz', '.tar.gz')):
                with tarfile.open(fileobj=io.BytesIO(b)) as z:
                    for m in z.getmembers():
                        if m.isfile(): yield from expand(label + '!' + m.name, z.extractfile(m).read(), depth + 1)
        except Exception as e:
            yield label + '!<unreadable archive: ' + type(e).__name__ + '>', b''
    for dp, dns, fns in os.walk(t):
        dns[:] = [d for d in dns if d != '.git']
        for fn in fns:
            fp = os.path.join(dp, fn)
            yield from expand(os.path.relpath(fp, t), open(fp, 'rb').read(), 0)


def check_disabled(a):
    """The disabled-export proof (GPT preview review, 6 Dec): the complete inventory, archive members included, holds no
    pending payload; the served UI has no feature; optional pixel comparison against the private source image catches
    re-encodings of it. The committed synthetic fixture is the only image allowed to carry ionosphere names."""
    t = a.tree; problems = []
    if os.path.exists(os.path.join(t, MODULE)): problems.append('root module present: ' + MODULE)
    if os.path.exists(os.path.join(t, ASSET_DIR)): problems.append('asset directory present: ' + ASSET_DIR)
    fx = os.path.join(t, 'phase1/fixtures/signals-iono-synthetic')
    allowed = set()
    if os.path.isdir(fx):
        allowed = {sha256(open(os.path.join(fx, f), 'rb').read()) for f in os.listdir(fx) if f != 'PREVIOUS-VERSIONS-SHA256.txt'}
        pv = os.path.join(fx, 'PREVIOUS-VERSIONS-SHA256.txt')
        if os.path.exists(pv): allowed |= {l.split()[0] for l in open(pv, encoding='utf-8') if l.strip() and not l.startswith('#')}
    forbid = set(a.forbid_sha or []); hits = []; n = 0; members = 0; compared = 0
    if allowed & forbid: die('a forbidden hash is listed as an allowed synthetic fixture: ' + ', '.join(sorted(allowed & forbid)))
    ref = None
    if a.forbid_pixels:
        from PIL import Image
        import io
        ref = Image.open(a.forbid_pixels).convert('RGB'); ref_bytes = ref.tobytes()
    for label, b in blobs(t):
        n += 1; members += '!' in label
        if label.endswith('>'): hits.append(label); continue
        h = sha256(b)
        if h in forbid: hits.append(label + ' (forbidden sha256)'); continue
        if h in allowed: continue
        low = label.lower()
        if (b'"me-signals-iono-1"' in b or b'"me-signals-iono-2"' in b) and low.endswith('.json'): hits.append(label + ' (ionosphere payload content)')
        if low.endswith(IMG_EXT) and 'iono' in low: hits.append(label + ' (image with an ionosphere name)')
        if ref is not None and low.endswith(IMG_EXT):
            try:
                im = Image.open(io.BytesIO(b))
                if im.size == ref.size:
                    compared += 1
                    if im.convert('RGB').tobytes() == ref_bytes: hits.append(label + ' (pixel-identical to the private source image)')
            except Exception:
                pass
    if hits: problems.append('pending payload found: ' + ', '.join(hits))
    for f in SERVED_UI:
        p = os.path.join(t, f)
        if not os.path.exists(p): continue
        s = open(p, encoding='utf-8').read()
        for pat in ('id="ionosphere"', 'io-open', 'signals-iono', 'assets/signals/ionosphere', '#ionosphere', 'signals-ionosphere',
                    'lgdc.uml.edu', 'giro.uml.edu', 'ionogram', 'GR13L'):
            if pat.lower() in s.lower(): problems.append(f'{f} contains {pat!r}')
    for fn in os.listdir(t):
        if fn.endswith(('.html', '.js', '.css')):
            s = open(os.path.join(t, fn), encoding='utf-8', errors='replace').read().lower()
            for pat in ('lgdc.uml.edu', 'giro.uml.edu', 'ionoimage', 'signals-iono'):
                if pat in s: problems.append(f'served root file {fn} contains {pat!r}')
    if 'ionosphere not yet assessed' not in open(os.path.join(t, 'signals.html'), encoding='utf-8').read():
        problems.append('catalogue entry 9 no longer says the ionosphere is not yet assessed')
    if problems: die('; '.join(problems))
    print(json.dumps({'disabled': True, 'blobs_scanned': n, 'archive_members': members, 'forbidden_sha256': len(forbid),
                      'images_pixel_compared': compared if ref is not None else None, 'allowed_synthetic': len(allowed)}))



GR13L = os.path.join(IONO, 'gr13l')   # committed payload content for the permitted image (the image itself is the served asset)
SECTION_START, SECTION_END = '  <section id="ionosphere" class="sg-obs"', '  </section>\n'
LOADER_START = "<script>(()=>{const b=document.getElementById('io-open')"


def rebuild_overview(out, new_key=None):
    """The shared overview carries a §9 row exactly when the page has the ionosphere section (Chad's go, 8 Dec 2026); rebuild it with the
    tree's own cache key so enable and disable keep both features consistent and enable(disable(T)) == T."""
    b = os.path.join(out, 'phase1/signals/build_overview.mjs')
    if not (os.path.exists(b) and os.path.exists(os.path.join(out, 'signals-overview.js'))): return None
    import subprocess
    key = re.search(r"s\.src='signals-overview\.js\?v=(\d{12})'", open(os.path.join(out, 'signals.html'), encoding='utf-8').read())
    if not key: die('overview loader key not found')
    mp = os.path.join(out, 'signals-overview.js'); before = open(mp, 'rb').read()
    r = subprocess.run(['node', b, '--write', key.group(1)], capture_output=True, text=True)
    if r.returncode: die('overview rebuild failed: ' + (r.stderr or r.stdout)[-300:])
    if new_key and open(mp, 'rb').read() != before:   # new module bytes need a new cache key (a cached old module would fail its SRI)
        r = subprocess.run(['node', b, '--write', new_key], capture_output=True, text=True)
        if r.returncode: die('overview rebuild failed: ' + (r.stderr or r.stdout)[-300:])
    return r.stdout.strip()


def disable(a):
    """Inverse of enable: copy EXPORT to OUT without the feature, using the payload's exact strings. enable(disable(T)) must equal T."""
    c = json.load(open(os.path.join(a.payload, 'content.json'), encoding='utf-8'))
    if os.path.exists(a.out): die('--out exists: ' + a.out)
    shutil.copytree(a.tree, a.out, ignore=shutil.ignore_patterns('.git'))
    for p in (os.path.join(a.out, MODULE),): os.path.exists(p) or die('not an activated tree: no ' + MODULE); os.remove(p)
    shutil.rmtree(os.path.join(a.out, ASSET_DIR))
    if os.path.isdir(os.path.join(a.out, 'phase1/signals/iono/gr13l')): shutil.rmtree(os.path.join(a.out, 'phase1/signals/iono/gr13l'))   # its committed payload too
    p = os.path.join(a.out, 'signals.html'); s = open(p, encoding='utf-8').read()
    if s.count(SECTION_START) != 1 or s.count(LOADER_START) != 1: die('signals.html: expected one ionosphere section and one loader')
    i = s.index(SECTION_START); j = s.index(SECTION_END, i) + len(SECTION_END); s = s[:i] + s[j:]
    i = s.index(LOADER_START); j = s.index('</script>\n', i) + len('</script>\n'); s = s[:i] + s[j:]
    s = once(s, 'available: magnetic field, historical record (one station); ' + c['catalogue_state'],
             'available: magnetic field, historical record (one station); ionosphere not yet assessed', 'catalogue state')
    s = once(s, '<li><b>The ionosphere</b> is a separate part of this section: <a href="#ionosphere">one ionogram, below</a>.</li>',
             '<li><b>The ionosphere</b> is a separate part of this section, not yet assessed.</li>', 'magnetic about item')
    open(p, 'w', encoding='utf-8').write(s)
    p = os.path.join(a.out, 'sources.html'); s = open(p, encoding='utf-8').read()
    s = once(s, c['sources_html'].rstrip('\n') + '\n\n  <h2 id="signals-gw">', '  <h2 id="signals-gw">', 'sources entry')
    s = once(s, '(the ionosphere part is described in its own entry below)', '(the ionosphere part is not yet assessed)', 'sources magnetic note')
    open(p, 'w', encoding='utf-8').write(s)
    print(json.dumps({'disabled_copy': a.out, 'overview': None if a.keep_overview else rebuild_overview(a.out)}))


def private_markers(files):
    """Distinctive strings of the private correspondence: e-mail addresses, long digit or hex runs, and lines of 40+ characters,
    except bare URLs and the provider's acknowledgement (which is meant to be public). Never printed."""
    out = set()
    for f in files:
        t = open(f, encoding='utf-8', errors='replace').read()
        out |= set(re.findall(r'[\w.+-]+@[\w-]+\.[\w.-]+', t)) | set(re.findall(r'\b[0-9a-f]{16}\b', t)) | set(re.findall(r'\+\d[\d ]{9,}\d', t))
        for line in t.splitlines():
            l = line.strip().strip('"“”').strip()
            if len(l) >= 40 and not re.fullmatch(r'https?://\S+', l): out.add(l)
    return out


def check_activated(a):
    """The activation-export proof (Chad's go, 8 Dec 2026): the tree publishes exactly the permitted image, at its path, with the
    acknowledgement verbatim and the original source page linked, and none of the other retained private material: the other
    ionograms (by sha256 and by pixels), the ionogram lists, the earlier payload revisions, re-encoded copies of the permitted
    image elsewhere, or the private correspondence (--forbid-text-from, local runs only)."""
    t = a.tree; problems = []
    c = json.load(open(os.path.join(t, 'phase1/signals/iono/gr13l/content.json'), encoding='utf-8'))
    ack, url = c['acknowledgement'], c['source_url']
    [(ppath, psha)] = PERMITTED.items()
    if not os.path.exists(os.path.join(t, MODULE)): problems.append('module missing: ' + MODULE)
    have = sorted(os.listdir(os.path.join(t, ASSET_DIR))) if os.path.isdir(os.path.join(t, ASSET_DIR)) else []
    if have != sorted([os.path.basename(ppath), 'SOURCE.json']): problems.append('asset folder holds ' + str(have))
    if c['image'][2] != psha or c['image'][0] != os.path.basename(ppath): problems.append('committed content does not pin the permitted image')
    fx = os.path.join(t, 'phase1/fixtures/signals-iono-synthetic')
    allowed = {sha256(open(os.path.join(fx, f), 'rb').read()) for f in os.listdir(fx) if f != 'PREVIOUS-VERSIONS-SHA256.txt'}
    pv = os.path.join(fx, 'PREVIOUS-VERSIONS-SHA256.txt')
    if os.path.exists(pv): allowed |= {l.split()[0] for l in open(pv, encoding='utf-8') if l.strip() and not l.startswith('#')}
    forbid = set(a.forbid_sha or [])
    if psha in forbid or allowed & forbid: die('a permitted or synthetic hash is also forbidden')
    from PIL import Image
    import io
    refs = [(f, Image.open(f).convert('RGB')) for f in (a.forbid_pixels or [])]
    permit = Image.open(a.permit_pixels).convert('RGB') if a.permit_pixels else None
    markers = {m for m in private_markers(a.forbid_text_from or []) if m not in ack and m not in url}   # the acknowledgement is meant to be public
    payload_ok = {'phase1/fixtures/signals-iono-synthetic/content.json', 'phase1/signals/iono/gr13l/content.json'}
    hits = []; n = members = compared = 0; permitted_seen = []; pre_existing = {}
    # Markers already present in the candidate's base tree, as the actual set per path or archive member (held in memory only;
    # never printed or written). A marker counts as pre-existing only where that same marker was already at that same label;
    # any other match (a new marker, a replacement with an unchanged count, a new path or archive member) is new exposure.
    base = {}
    if markers and a.baseline_tree:
        for label, b in blobs(a.baseline_tree):
            if not label.lower().endswith(IMG_EXT) and not label.endswith('>'):
                txt = b.decode('utf-8', errors='replace'); got = {m for m in markers if m in txt}
                if got: base[label] = got
    for label, b in blobs(t):
        n += 1; members += '!' in label
        if label.endswith('>'): hits.append(label); continue
        h = sha256(b); low = label.lower()
        if h in forbid: hits.append(label + ' (forbidden sha256)'); continue
        if h == psha:   # exactly one copy, at its path (review evidence must not carry the image bytes either)
            permitted_seen.append(label)
            if label != ppath: hits.append(label + ' (permitted image outside its path)')
            continue
        if h in allowed: continue
        if low.endswith('.json') and (b'"me-signals-iono-1"' in b or b'"me-signals-iono-2"' in b) and label not in payload_ok:
            hits.append(label + ' (ionosphere payload content)')
        if low.endswith(IMG_EXT):
            if 'iono' in low: hits.append(label + ' (image with an ionosphere name)')
            try: im = Image.open(io.BytesIO(b))
            except Exception: im = None
            if im is not None:
                for f, r in refs:
                    if im.size == r.size:
                        compared += 1
                        if im.convert('RGB').tobytes() == r.tobytes(): hits.append(label + ' (pixel-identical to a non-permitted private image)')
                if permit is not None and im.size == permit.size:
                    compared += 1
                    if im.convert('RGB').tobytes() == permit.tobytes(): hits.append(label + ' (a re-encoded copy of the permitted image)')
        if markers and not low.endswith(IMG_EXT):
            txt = b.decode('utf-8', errors='replace')
            got = {m for m in markers if m in txt}
            if got:
                new = got - base.get(label, set())
                if new: hits.append(label + f' (contains {len(new)} private-correspondence marker(s) not at this path in the base; {len(got) - len(new)} pre-existing)')
                else: pre_existing[label] = len(got)
    if ppath not in permitted_seen: problems.append('permitted image missing at ' + ppath)
    if hits: problems.append('not permitted: ' + ', '.join(hits))
    href = 'href="' + html.escape(url, quote=True) + '"'
    sig = open(os.path.join(t, 'signals.html'), encoding='utf-8').read(); src = open(os.path.join(t, 'sources.html'), encoding='utf-8').read()
    if sig.count('id="ionosphere"') != 1: problems.append('signals.html: expected one ionosphere section')
    sec = sig[sig.index(SECTION_START):sig.index(SECTION_END, sig.index(SECTION_START))] if SECTION_START in sig else ''
    for name, h in (('section', sec), ('sources.html', src)):
        if ack not in text_of(h): problems.append(name + ': acknowledgement not verbatim')
        if href not in h: problems.append(name + ': original source page not linked')
    sj = json.load(open(os.path.join(t, ASSET_DIR, 'SOURCE.json'), encoding='utf-8')) if 'SOURCE.json' in have else {}
    if sj.get('acknowledgement') != ack or sj.get('source_url') != url: problems.append('SOURCE.json: acknowledgement or source URL')
    def strings(o): return [o] if isinstance(o, str) else [x for v in (o.values() if isinstance(o, dict) else o if isinstance(o, list) else []) for x in strings(v)]
    urls = {html.unescape(u) for x in strings(c) for u in re.findall(r'https?://[^\s"<>]*(?:lgdc|giro)\.uml\.edu[^\s"<>]*', x)}
    for fn in os.listdir(t):
        if fn.endswith(('.html', '.js', '.css')):
            s = open(os.path.join(t, fn), encoding='utf-8', errors='replace').read()
            for u in re.findall(r'https?://[^\s"<>]*(?:lgdc|giro)\.uml\.edu[^\s"<>]*', s):
                if html.unescape(u) not in urls: problems.append(f'{fn}: provider link not in the reviewed content: {u}')
    if 'available: magnetic field, historical record (one station); ' + c['catalogue_state'] not in sig: problems.append('catalogue entry 9')
    if problems: die('; '.join(problems))
    print(json.dumps({'activated': True, 'blobs_scanned': n, 'archive_members': members, 'forbidden_sha256': len(forbid),
                      'images_pixel_compared': compared, 'forbid_pixel_refs': len(refs), 'permit_pixels': permit is not None,
                      'private_text_files': len(a.forbid_text_from or []), 'private_markers': len(markers),
                      'pre_existing_in_base': pre_existing,
                      'permitted_copies': sorted(permitted_seen), 'allowed_synthetic': len(allowed)}))

ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest='cmd', required=True)
x = sp.add_parser('make-image'); x.add_argument('--png', required=True); x.add_argument('--out', required=True)
x = sp.add_parser('enable'); x.add_argument('--tree', required=True); x.add_argument('--payload', required=True)
x.add_argument('--out', required=True); x.add_argument('--key', required=True)
x.add_argument('--image-dir', help='where to find the payload image if it is not in --payload (e.g. the committed asset folder)')
x = sp.add_parser('disable'); x.add_argument('--tree', required=True); x.add_argument('--payload', default=GR13L); x.add_argument('--out', required=True)
x.add_argument('--keep-overview', action='store_true', help="leave the overview as it is (size accounting: the overview's row counts to the overview, not to this feature)")
x = sp.add_parser('check-disabled'); x.add_argument('--tree', required=True); x.add_argument('--forbid-sha', nargs='*')
x.add_argument('--forbid-pixels', help='private source image; any same-size image in the tree or its archives with equal pixels fails')
x = sp.add_parser('check-activated'); x.add_argument('--tree', required=True); x.add_argument('--forbid-sha', nargs='*')
x.add_argument('--forbid-pixels', nargs='*', help='private images that must not appear, re-encoded or not')
x.add_argument('--permit-pixels', help='the permitted image as retrieved (PNG); a re-encoded copy anywhere else fails')
x.add_argument('--forbid-text-from', nargs='*', help='private correspondence files (local only); their distinctive strings must not appear')
x.add_argument('--baseline-tree', help="the candidate's base export: correspondence markers already there are reported as pre-existing, not new")
a = ap.parse_args()
{'make-image': make_image, 'enable': enable, 'disable': disable, 'check-disabled': check_disabled, 'check-activated': check_activated}[a.cmd](a)
