import sys; s=open('/tmp/esrfocus.py').read(); exec(s[:s.index("for n,root,h in")])
for a in sys.argv[1:]:
    n,root=a.split('='); srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=root)); threading.Thread(target=srv.serve_forever,daemon=True).start()
    o=webdriver.FirefoxOptions(); o.binary_location='/home/claude/ff/firefox/firefox'; o.set_preference('ui.prefersReducedMotion',1); d=webdriver.Firefox(options=o,service=Service('/home/claude/ff/geckodriver')); tot=[0,0,0,0]; hid=[]
    for h in range(700,1301,40):
        for _ in range(2): w=d.execute_script('return [outerWidth-innerWidth,outerHeight-innerHeight]'); d.set_window_size(720+w[0],h+w[1]); time.sleep(.3)
        d.get(f'http://127.0.0.1:{srv.server_port}/index.html'); time.sleep(3); d.execute_script("document.querySelector('#sheet-btn').focus()"); size=d.execute_script("return innerWidth+'x'+innerHeight")
        for i in range(95):
            ActionChains(d).send_keys(Keys.TAB).perform(); time.sleep(.08); x=d.execute_script(JS)
            if not x: break
            tot[0]+=1; tot[3]+=not d.execute_script('return document.hasFocus()&&document.activeElement.matches(":focus-visible")')
            if x[1]<min(x[2],40)*.5:
                time.sleep(.4); x=d.execute_script(JS); tot[1]+=x[1]<min(x[2],40)*.5
                if x[1]<=.5: tot[2]+=1; hid.append((size,x[0]))
    print(f'Firefox ESR 153.9, fresh page per size, 720 wide, 16 heights 700 to 1300, forward | {n} | stops {tot[0]} | less than half in sight {tot[1]} | hidden {tot[2]} {hid} | stops without real page focus {tot[3]}',flush=True); d.quit(); srv.shutdown()
