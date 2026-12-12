from pathlib import Path
from playwright.sync_api import sync_playwright
from cases import make
import base64,sys,subprocess as sp,time
from contextlib import contextmanager
@contextmanager
def browser():
    src=Path('studio')
    (src/'scenes.js').write_text('\n'.join((src/n).read_text(encoding='utf-8-sig') for n in ['base.js','exhibits.js']),encoding='utf-8')
    with sync_playwright() as w:
        b=w.chromium.launch(channel='chrome',headless=True,args=['--allow-file-access-from-files','--enable-gpu','--use-angle=d3d11','--enable-unsafe-swiftshader'])
        page=b.new_page()
        page.on('pageerror',lambda e: print(e,flush=True))
        page.on('console',lambda m:print(m.text[:220],flush=True) if m.type=='error' else None)
        page.goto((src/'render.html').resolve().as_uri()+'?capture=1')
        page.wait_for_function('!!window.frame',timeout=12000)
        yield page
        b.close()
def frame(p,t):return base64.b64decode(p.evaluate('t=>window.frame(t)',t))
def render(p,c,path):
    p.evaluate('data=>window.loadCase(data)',c)
    start=time.time()
    cmd=['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','16','-preset','veryfast',str(path)]
    with sp.Popen(cmd,stdin=sp.PIPE) as proc:
        for j in range(round(30*c['duration'])):
            proc.stdin.write(frame(p,j/30))
        proc.stdin.close()
        if proc.wait():raise RuntimeError(path)
    print(path,round(time.time()-start,1),flush=True)
if __name__=='__main__':
    with browser() as p:
        for i,t in [(1,.78),(2,5.8),(3,2.7),(5,5.8),(7,1.1)]+[(4,j*4+.6) for j in range(10)]:
            p.evaluate('data=>window.loadCase(data)',make(i,635))
            Path('cache',f'test{i}{t}.jpg').write_bytes(frame(p,t))
