import threading,time,http.server,functools
from selenium import webdriver
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.common.action_chains import ActionChains
from selenium.webdriver.firefox.service import Service
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
JS="""const a=document.activeElement,s=document.querySelector('#sheet-scroll');if(!s.contains(a))return null;const r=a.getBoundingClientRect(),q=s.getBoundingClientRect();return [a.id||a.textContent.trim().slice(0,24),Math.max(0,Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top)),r.height,s.clientHeight]"""
for n,root,h in (('main','/home/claude/base-main',1000),('revision 2','/home/claude/rc2',1000),('main','/home/claude/base-main',1280),('revision 2','/home/claude/rc2',1280),('remedy trial','/tmp/remedy',1000),('remedy trial','/tmp/remedy',1280)):
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=root)); threading.Thread(target=srv.serve_forever,daemon=True).start()
    o=webdriver.FirefoxOptions(); o.binary_location='/home/claude/ff/firefox/firefox'; o.set_preference('ui.prefersReducedMotion',1)
    d=webdriver.Firefox(options=o,service=Service('/home/claude/ff/geckodriver')); d.set_window_size(800,1000); d.get(f'http://127.0.0.1:{srv.server_port}/index.html'); time.sleep(4)
    for _ in range(3): w=d.execute_script('return [outerWidth-innerWidth,outerHeight-innerHeight]'); d.set_window_size(720+w[0],h+w[1]); time.sleep(.6)
    size=d.execute_script("return innerWidth+'x'+innerHeight"); d.execute_script("document.querySelector('#sheet-btn').focus()"); m=[]; k=0
    for key in ('f','b'):
        for i in range(95):
            c=ActionChains(d); (c.send_keys(Keys.TAB) if key=='f' else c.key_down(Keys.SHIFT).send_keys(Keys.TAB).key_up(Keys.SHIFT)).perform(); time.sleep(.09); x=d.execute_script(JS)
            if not x: break
            k+=1
            if x[1]<min(x[2],40)*.5: m.append((key,x[0],round(x[1],2),round(x[2],1)))
        if key=='f': ActionChains(d).key_down(Keys.SHIFT).send_keys(Keys.TAB).key_up(Keys.SHIFT).perform()
    print('ESR',n,size,'stops',k,'misses',m,flush=True); d.quit(); srv.shutdown()
