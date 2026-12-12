from pathlib import Path
import urllib.request, urllib.parse,hashlib,shutil
files=['Bell Ringing in Tower of Přibyslav (video).webm','Cockerel crowing.webm','Steam train at station.webm','Electrical typewriter by IBM from 1988.webm']
if __name__=='__main__':
 Path('source').mkdir(exist_ok=True)
 for i,n in enumerate(files):
    p=Path('source',f'{i}.webm')
    if p.exists():continue
    n=n.replace(' ','_')
    h=hashlib.md5(n.encode()).hexdigest()
    url='https://upload.wikimedia.org/wikipedia/commons/'+h[0]+'/'+h[:2]+'/'+urllib.parse.quote(n,safe='()')
    print(url,flush=True)
    try:
        with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'MotionSoundLab/1.0 (local audiovisual study)'}),timeout=45) as f, p.with_suffix('.part').open('wb') as o:
            shutil.copyfileobj(f,o)
        p.with_suffix('.part').replace(p)
    except Exception as e: print(e,flush=True)
