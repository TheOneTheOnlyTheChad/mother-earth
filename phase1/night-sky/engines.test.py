"""Night sky in two other browser engines: Firefox and WebKitGTK. WebKitGTK shares Safari's engine family; it is not Safari, and neither is a phone.
A local HTTP site serves this checkout. All notes are made up. Firefox also runs at its own real page zoom of 200% and 400%.
  xvfb-run -a python3 phase1/night-sky/engines.test.py firefox <firefox binary> <geckodriver>
  xvfb-run -a python3 phase1/night-sky/engines.test.py webkit <MiniBrowser> <WebKitWebDriver>          BREAK=wide must FAIL (Firefox)"""
import sys, os, json, time, hashlib, tempfile, threading, http.server, functools, glob
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import Select
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); kind, binary, driver = sys.argv[1:4]; BRK = os.environ.get('BREAK', ''); res = [0, 0]
def ok(n, c, d=''):
    res[0 if c else 1] += 1
    if not c: print('FAIL', n, str(d)[:260])
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        if BRK == 'wide' and self.path.startswith('/night-sky.css'):
            b = open(os.path.join(ROOT, 'night-sky.css'), 'rb').read().replace(b'.tbl{overflow-x:auto;', b'.tbl{min-width:900px;'); self.send_response(200); self.send_header('content-type', 'text/css'); self.end_headers(); self.wfile.write(b); return
        super().do_GET()
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{srv.server_port}/night-sky.html'; dl = tempfile.mkdtemp()
if kind == 'firefox':
    o = webdriver.FirefoxOptions(); o.binary_location = binary; o.add_argument('-headless')
    for k, v in {'browser.download.folderList': 2, 'browser.download.dir': dl, 'browser.helperApps.neverAsk.saveToDisk': 'application/json', 'network.proxy.type': 0, 'browser.download.always_ask_before_handling_new_types': False}.items(): o.set_preference(k, v)
    d = webdriver.Firefox(options=o, service=webdriver.FirefoxService(driver, service_args=['--allow-system-access']))
else:
    o = webdriver.WebKitGTKOptions(); o.binary_location = binary; o.add_argument('--automation'); d = webdriver.WebKitGTK(options=o, service=webdriver.WebKitGTKService(driver))
print(d.capabilities.get('browserName'), d.capabilities.get('browserVersion'))
q = lambda s: d.find_element(By.CSS_SELECTOR, s); T = lambda s='#view': q(s).text
def wait(f, t=8):
    e = time.time() + t
    while time.time() < e:
        try:
            r = f()
            if r: return r
        except Exception: pass
        time.sleep(.05)
    return None
def click(e): d.execute_script('arguments[0].scrollIntoView({block:"center"})', e); time.sleep(.05); e.click(); time.sleep(.2)
step = lambda n: click(d.find_elements(By.CSS_SELECTOR, '#steps a')[n]); at = lambda h='': (d.get('about:blank'), d.get(U + h), wait(lambda: q('#h')))
note = lambda t, v=None: (q('#n-text').send_keys(t), v and Select(q('#n-vis')).select_by_value(v), click(q('#b-add')))
over = lambda: d.execute_script('return document.documentElement.scrollWidth - document.documentElement.clientWidth')
try:
    d.set_window_size(1240, 900); at(); t = T(); ok('opens', '100 drops' in t and 'not a picture of your sky' in t, t[:200]); ok('secure checks available', 'cannot check fingerprints' not in T('#msg'), T('#msg'))
    click(d.find_elements(By.CSS_SELECTOR, '.depth a')[2]); ok('Check', 'Not resolved' in T()); step(0); ok('Find', 'What is missing' in T()); d.back(); ok('Back', wait(lambda: 'Not resolved' in T())); d.forward(); ok('Forward', wait(lambda: 'What is missing' in T()))
    at('#step=closer&evidence=E1'); ok('charts and table', len(d.find_elements(By.CSS_SELECTOR, 'figure svg')) == 2 and len(d.find_elements(By.CSS_SELECTOR, 'details tbody tr')) == 50); at('#step=closer&evidence=E9'); ok('the challenge has a card', 'overturn' in T()); at('#step=closer&evidence=E10'); ok('the company’s request has a card', 'only a supplement' in T() and 'reissued with changes on all three points' in T())
    step(3); note('MADE-UP PRIVATE'); note('MADE-UP SHAREABLE', 'shareable'); ok('two notes', len(d.find_elements(By.CSS_SELECTOR, '#view .note')) == 2)
    d.refresh(); wait(lambda: q('#h')); ok('the draft survives a reload', wait(lambda: len(d.find_elements(By.CSS_SELECTOR, '#view .note')) == 2)); step(4); click(q('#b-save')); wait(lambda: 'fingerprint is' in T('#msg')); m = T('#msg'); click(q('#copy summary')); priv = q('#out').get_property('value'); h = hashlib.sha256(priv.encode()).hexdigest(); ok('save can be copied, fingerprint right', 'MADE-UP PRIVATE' in priv and h in m, m)
    if kind == 'firefox': f = wait(lambda: glob.glob(dl + '/night-sky-PRIVATE*.json') and not glob.glob(dl + '/*.part') and glob.glob(dl + '/night-sky-PRIVATE*.json')); ok('the file arrives, same bytes', f and hashlib.sha256(open(f[0], 'rb').read()).hexdigest() == h, f)
    click(q('#b-share')); s = T('#shared'); ok('shared copy listed first', 'MADE-UP SHAREABLE' in s and 'MADE-UP PRIVATE' not in s); click(q('#b-shared')); time.sleep(.4); ok('shared copy holds nothing private', 'MADE-UP PRIVATE' not in q('#out').get_property('value'))
    p = os.path.join(dl, 'kept.json'); open(p, 'w', encoding='utf-8', newline='').write(priv); at('#step=keep')
    try: q('#f').send_keys(p); ok('the file reopens', wait(lambda: 'Opened copy: version 1' in T() and h in T()), T('#msg'))
    except Exception as e:
        print('  file picker not drivable here, paste used instead:', type(e).__name__); click(d.find_elements(By.CSS_SELECTOR, '#keep details summary')[-1]); d.execute_script('document.getElementById("in").value = arguments[0]', priv); click(q('#b-in')); ok('the pasted copy reopens', wait(lambda: 'Opened copy: version 1' in T() and h in T()), T('#msg'))
    step(3); ok('both notes back, frozen', len(d.find_elements(By.CSS_SELECTOR, '#view .note')) == 2 and not q('#form').is_displayed())
    at('#step=keep'); click(d.find_elements(By.CSS_SELECTOR, '#keep details summary')[-1]); d.execute_script('document.getElementById("in").value = arguments[0]', priv.replace('MADE-UP PRIVATE', 'MADE-UP CHANGED')); click(q('#b-in')); ok('a changed file is stopped, by name', wait(lambda: 'Changed since it was saved' in T('#msg')), T('#msg'))
    old = open(os.path.join(ROOT, 'phase1/night-sky/legacy/preview-rev2-private.json'), encoding='utf-8').read(); at('#step=keep'); click(d.find_elements(By.CSS_SELECTOR, '#keep details summary')[-1]); d.execute_script('document.getElementById("in").value = arguments[0]', old); click(q('#b-in')); ok('a file saved by the preview reopens, and says so', wait(lambda: 'Saved by the earlier preview' in T() and hashlib.sha256(old.encode()).hexdigest() in T()), T('#msg')); step(3); ok('with its four notes, frozen', len(d.find_elements(By.CSS_SELECTOR, '#view .note')) == 4 and not q('#form').is_displayed())
    at(); b = q('body'); hit = None
    for _ in range(40):
        webdriver.ActionChains(d).send_keys(Keys.TAB).perform(); a = d.switch_to.active_element
        if a.text == 'Check': hit = d.execute_script('return getComputedStyle(arguments[0]).outlineStyle', a); break
    if hit is None and kind == 'webkit': print('  Tab does not stop on links by default in this engine; keyboard path through links not shown here')
    else: ok('Tab reaches Check, with a visible ring', hit and hit != 'none', hit); webdriver.ActionChains(d).send_keys(Keys.ENTER).perform(); ok('Enter opens it', wait(lambda: 'Not resolved' in T()))
    for w in (390, 768, 1240):
        d.set_window_size(w, 850)
        for s in ('explore&depth=check', 'closer&evidence=E5', 'closer&evidence=E1', 'keep'): at('#step=' + s); ok(f'{d.execute_script("return innerWidth")} px, {s}: nothing off the side', over() <= 0, over())
    if kind == 'firefox':
        d.set_window_size(1280, 900)
        for z in (2, 4):
            for s in ('explore', 'explore&depth=check', 'closer&evidence=E5', 'questions', 'keep'):
                at('#step=' + s); d.set_context('chrome'); d.execute_script('ZoomManager.setZoomForBrowser(gBrowser.selectedBrowser, arguments[0])', z); d.set_context('content'); time.sleep(.3); ok(f'real zoom {z*100}%, {s}: nothing off the side ({d.execute_script("return innerWidth")} px)', over() <= 1 and d.execute_script('return devicePixelRatio') >= z, over())
        d.set_context('chrome'); d.execute_script('ZoomManager.setZoomForBrowser(gBrowser.selectedBrowser, 1)'); d.set_context('content')
finally: d.quit(); srv.shutdown()
print(f'{res[0]} passed, {res[1]} failed'); sys.exit(1 if res[1] else 0)
