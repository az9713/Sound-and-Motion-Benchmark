"""Smoke-test the local site or a deployed project URL without making model calls."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import threading,sys,json
def check(base):
    with sync_playwright() as p:
        browser=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
        tab=browser.new_page(viewport={'width':1360,'height':900})
        tab.set_default_timeout(16000)
        errors=[]
        tab.on('pageerror',lambda e:errors.append(str(e)))
        tab.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
        tab.goto(base+'index.html#film-2',wait_until='domcontentloaded')
        tab.wait_for_selector('#sample')
        assert tab.locator('#title').inner_text()=='Virtual Shell Game'
        for j in range(8):
            tab.locator('.track').nth(j).click()
            tab.wait_for_function("document.querySelector('video').readyState>0")
            tab.locator('#preview').evaluate('d=>d.open=true')
            q=tab.locator('#prompt').input_value()
            assert 'Allowed answers' in q and 'sha256' not in q and 'key.json' not in q
            n=tab.locator('.item').count()
            tab.locator('#replyBox').evaluate('d=>d.open=true')
            tab.locator('#reply').fill('bad input')
            tab.locator('#import').click()
            assert 'Check' in tab.locator('#modelStatus').inner_text()
            tab.locator('#reply').fill(json.dumps({'answers':['unknown']*n,'evidence':['fixture']*n}))
            tab.locator('#import').click()
            tab.locator('#grade').click()
            assert tab.locator('#comparison tr').count()==n+1
            tab.locator('#clear').click()
            assert not tab.locator('#reply').input_value()
            print('Player',j+1,'OK',flush=True)
        for path in ['method.html','silent-cinema.html','studio/render.html']:
            tab.goto(base+path,wait_until='domcontentloaded')
            if path.startswith('studio'):
                tab.wait_for_selector('#stage canvas')
                tab.locator('#scene').select_option('3')
                tab.locator('#play').click()
                tab.wait_for_function('document.querySelector("video").currentTime>.1')
                tab.locator('#play').click()
            if path.startswith('silent'):
                for video in tab.locator('video').all():
                    video.evaluate('async v=>{v.muted=true;await v.play();v.pause()}')
            for w in (1360,390):
                tab.set_viewport_size(dict(width=w,height=850))
                assert tab.evaluate('document.documentElement.scrollWidth<=innerWidth'),(path,w)
            print(path,'OK',flush=True)
        assert not errors,errors
        browser.close()
if __name__=='__main__':
    if len(sys.argv)==2:check(sys.argv[1])
    else:
        class Quiet(SimpleHTTPRequestHandler):
            def log_message(self,*args):pass
            def copyfile(self,source,outputfile):
                # Video elements cancel a download when switching clips.
                try:super().copyfile(source,outputfile)
                except (BrokenPipeError,ConnectionResetError):pass
        with ThreadingHTTPServer(('127.0.0.1',0),Quiet) as s:
            threading.Thread(target=s.serve_forever,daemon=True).start()
            try:check(f'http://127.0.0.1:{s.server_port}/')
            finally:s.shutdown()
