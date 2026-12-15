"""Unified Workspace — serve the tree with the proof layout FORCED ON, so the existing page suites (which open the page without
?uw=proof) run against the regrouped layout unchanged. Only the page's proof-gate condition is rewritten in the response; every
other byte is served as committed. Pages: moon.html (Stage 2.b), animals.html (Stage 2.c), the Earth page on both routes / and
/index.html (Stage 2.d), when they carry the gate.
Usage: python3 forced-proof-server.py PORT   (from the repo root)
Fault for the harness check: UW_SERVER_FAULT=hostless answers 404 for /uw-*.js, so the proof host cannot load; a forced-proof
run (UW_EXPECT=proof) must then FAIL, never pass as a released-layout run."""
import http.server, sys, functools, os, io
GATE = "if(!/(^|&)uw=proof(&|$)/.test(location.search.slice(1)))return;"
PAGES = ('/moon.html', '/animals.html', '/index.html')
FAULT = os.environ.get('UW_SERVER_FAULT', '')
class H(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.path.split('?')[0]
        if path == '/': path = '/index.html'   # the Earth page's root route (Stage 2.d)
        if FAULT == 'hostless' and path.startswith('/uw-') and path.endswith('.js'):
            self.send_error(404); return None
        if path in PAGES:
            b = open(self.translate_path(path), 'rb').read().decode('utf-8')
            if b.count(GATE) == 1:
                b = b.replace(GATE, 'if(false)return;').encode('utf-8')
                self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers()
                return io.BytesIO(b)
            assert b.count(GATE) == 0, 'proof gate found more than once in ' + path
        return super().send_head()
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1])), functools.partial(H, directory=os.getcwd())).serve_forever()
