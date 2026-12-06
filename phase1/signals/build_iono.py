#!/usr/bin/env python3
"""SIGNALS section 9 ionosphere: build tooling for a feature whose image and image-specific content are pending the
providers' permission (assessment rev 2.1, D1-D11; Chad's bounded preview go, 6 Dec 2026).

The public repository holds only generic code: this script, phase1/signals/iono/ (module source, section and loader
skeletons) and a synthetic test fixture. The real payload (image, alt text, overlay marks, texts, values, credit) is a
private directory (on the Mac: _source-data/signals-ionosphere/pending-payload/) and goes only into ENABLED exports,
which are never committed or deployed until activation is approved.

  make-image   --png A1.png --out DIR            lossless WebP, pixel-identical to the PNG (checked), plus its pins
  enable       --tree EXPORT --payload DIR --out OUT --key KEY
                                                 copy EXPORT to OUT and add the feature (section, loader, catalogue
                                                 state, Sources entry, module with injected data, image asset)
  check-disabled --tree EXPORT [--forbid-sha HEX ...]
                                                 prove the feature and its payload are absent from EXPORT
Exit 0 on success; any failed check exits 1 with the reason.
"""
import argparse, base64, hashlib, html, json, os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
IONO = os.path.join(HERE, 'iono')
SRC_JS = os.path.join(IONO, 'signals-iono.src.js')
ASSET_DIR = 'assets/signals/ionosphere'
MODULE = 'signals-iono.js'
CONTENT_KEYS = ['schema', 'image', 'alt', 'calibration', 'classes', 'marks', 'intro_html', 'describe_html', 'table_caption', 'rows', 'about_items',
                'credit_html', 'sources_html', 'catalogue_state']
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


def load_content(payload):
    c = json.load(open(os.path.join(payload, 'content.json'), encoding='utf-8'))
    if list(c.keys()) != CONTENT_KEYS: die('content.json keys ' + str(list(c.keys())))
    if c['schema'] != 'me-signals-iono-1': die('content.json schema')
    f, n, h, mime, w, hh = c['image']
    raw = open(os.path.join(payload, f), 'rb').read()
    if len(raw) != n or sha256(raw) != h: die('payload image does not match content.json pins')
    if mime not in ('image/webp', 'image/png'): die('image mime')
    for m in c['marks']:
        if len(m) != 8 or m[3] not in KINDS or not (0 <= m[1] <= w and 0 <= m[2] <= hh) or not m[4] or not (0 <= m[5] < w and 0 <= m[6] < hh) or not isinstance(m[7], dict): die('mark ' + str(m))
    if [m[0] for m in c['marks']] != list(range(1, len(c['marks']) + 1)): die('marks must be numbered 1..n')
    for r in c['rows']:
        if len(r) != 3 or r[2] not in VALUE_KINDS: die('row ' + str(r))
    return c, raw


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
    c, raw = load_content(a.payload)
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
    open_kb = round((c['image'][1] + len(jsb)) / 1000)
    # section
    sec = open(os.path.join(IONO, 'section.tpl.html'), encoding='utf-8').read()
    rows = '\n'.join(f'          <tr><th scope="row">{html.escape(p)}</th><td>{html.escape(v)}</td><td>{html.escape(k)}</td></tr>' for p, v, k in c['rows'])
    about = '\n'.join(f'        <li>{x}</li>' for x in c['about_items'])
    KIND = {'obs': 'observed echoes', 'der': 'drawn by ARTIST (derived)'}
    key = '\n'.join(f'      <li value="{m[0]}"><b>{KIND[m[3]]}:</b> {html.escape(m[4])}</li>' for m in c['marks'])
    for k, v in (('{{INTRO}}', c['intro_html']), ('{{DESCRIBE}}', c['describe_html']), ('{{TABLE_CAPTION}}', html.escape(c['table_caption'])),
                 ('{{ROWS}}', rows), ('{{ABOUT}}', about), ('{{CREDIT}}', c['credit_html']),
                 ('{{OPEN_SIZE}}', f'two files, about {open_kb} KB'), ('{{KEY}}', key), ('{{ALT}}', html.escape(c['alt'], quote=True))):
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
    print(json.dumps({'module': [MODULE, len(jsb), sha256(jsb)], 'sri': sri, 'key': a.key, 'image': c['image'][:3],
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
        if b'"me-signals-iono-1"' in b and low.endswith('.json'): hits.append(label + ' (ionosphere payload content)')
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


ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest='cmd', required=True)
x = sp.add_parser('make-image'); x.add_argument('--png', required=True); x.add_argument('--out', required=True)
x = sp.add_parser('enable'); x.add_argument('--tree', required=True); x.add_argument('--payload', required=True)
x.add_argument('--out', required=True); x.add_argument('--key', required=True)
x = sp.add_parser('check-disabled'); x.add_argument('--tree', required=True); x.add_argument('--forbid-sha', nargs='*')
x.add_argument('--forbid-pixels', help='private source image; any same-size image in the tree or its archives with equal pixels fails')
a = ap.parse_args()
{'make-image': make_image, 'enable': enable, 'check-disabled': check_disabled}[a.cmd](a)
