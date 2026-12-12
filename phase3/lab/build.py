"""Create a private factorial timing experiment. No API dependencies."""
from pathlib import Path
import hashlib,json,secrets,random,subprocess as sp,wave,zipfile
import numpy as np
from PIL import Image,ImageDraw,ImageFont
import cv2
from collections import Counter

ROOT=Path('batch')
FPS=60
RATE=48000
W,H=768,432
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(path,data):
    with path.open('x',encoding='utf8') as f:json.dump(data,f,indent=2)
def ff(*args):
    sp.run(['ffmpeg','-loglevel','error','-nostdin',*map(str,args)],check=True)
def board(j):
    y,x=np.indices((H,W))
    light=40*np.exp(-((x-395)**2+(y-230)**2)/75000)
    img=Image.fromarray(np.dstack([10+light*.28,22+light*.80,28+light]).astype('uint8'))
    d=ImageDraw.Draw(img)
    def text(x,y,s,size,color='#ecd6a7'):
        d.text((x,y),s,font=ImageFont.truetype('C:/Windows/Fonts/consolab.ttf',size),fill=color)
    def rect(x,y,w,h,r,c):d.rounded_rectangle((x,y,x+w,y+h),radius=r,fill=c)
    d.line((38,88,730,88),'#42636a',2)
    text(38,24,'PAIR  %02d'%(1+j//2),34,'#dce6de')
    text(555,24,'TAKE   '+'AB'[j%2],34)
    for x in range(54,640,37):
        d.line((x,143,x,153 if x%2 else 160),'#64818a',2)
    rect(25,286,718,34,7,'#081319')
    rect(25,286,718,6,2,'#a4bfbb')
    rect(25,294,718,7,1,'#3f5e64')
    rect(645,174,73,111,8,'#1a282c')
    rect(647,174,69,106,7,'#b98144')
    rect(649,176,62,98,6,'#e4b471')
    rect(647,182,7,92,2,'#fff1c3')
    for y in (196,256):
        d.ellipse((676,y-9,694,y+9),fill='#79542d')
        d.ellipse((678,y-7,692,y+7),fill='#2b3e3e')
        d.line((681,y+3,689,y-3),'#bac4b6',2)
    rect(11,165,65,121,7,'#112328')
    rect(27,165,49,121,7,'#39585d')
    for x in [39,51,63]:rect(x,183,4,86,2,'#182f34')
    text(37,361,'IMPACT   /   TIMING',20,'#97b6b6')
    text(533,361,'SOUND & MOTION',20,'#97b6b6')
    return np.asarray(img).copy()

def ball():
    y,x=[(i-44)/44 for i in np.indices((89,89))]
    r=np.sqrt(x*x+y*y)
    z=np.sqrt(np.maximum(0,1-r*r))
    gloss=np.exp(-((x+.34)**2+(y+.49)**2)*48)
    lambert=np.maximum(0,.68*z-.55*y-.38*x)
    rim=np.maximum(0,r-.83)*260
    c=np.dstack([145+109*lambert,35+63*lambert,24+35*lambert])
    c+=gloss[:,:,None]*[85,156,166]+rim[:,:,None]*[.7,.9,1]
    return np.clip(c,0,255).astype('uint8'),r<=1
BALL,MASK=ball()
def frame(base,t):
    im=base.copy()
    x=603-13*abs(t)
    if x+44>76:
        left=max(77,x-44)
        a=left-x+44
        patch=im[198:287,left:x+45]
        patch[MASK[:,a:]]=BALL[:,a:][MASK[:,a:]]
    return im

def render(frames,path):
    cmd=['ffmpeg','-nostdin','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','768x432','-r','60','-i','-','-an','-c:v','libx264','-preset','veryfast','-crf','15','-pix_fmt','yuv420p','-threads','4',str(path)]
    with sp.Popen(cmd,stdin=sp.PIPE) as proc:
        for j,at in enumerate(frames):
            base=board(j)
            for n in range(120):proc.stdin.write(frame(base,n-at).tobytes())
        proc.stdin.close()
        if proc.wait():raise RuntimeError('render')
def synth(frames,path):
    x=np.arange(9600)/RATE
    click=(np.cos(2*np.pi*830*x)+.40*np.cos(2*np.pi*2047*x)+.22*np.cos(2*np.pi*3600*x))*np.exp(-x/.026)
    buf=np.zeros(len(frames)*2*RATE,dtype='<i2')
    for i,at in enumerate(frames):
        where=(i*120+at)*800
        buf[where:where+len(x)]=click*14700
    wav=path.with_suffix('.wav')
    with wave.open(str(wav),'wb') as f:
        f.setparams((1,2,RATE,0,'NONE',''));f.writeframes(buf.tobytes())
    ff('-i',wav,'-c:a','aac','-b:a','160k',path)
def mux(v,a,path):
    ff('-i',v,'-i',a,'-map','0:v','-map','1:a','-map_metadata','-1','-c','copy','-movflags','+faststart',path)

def plan():
    rng=random.SystemRandom()
    offsets=list(range(50,501,50))
    groups=[]
    for _ in range(3):
        rng.shuffle(offsets)
        groups.extend((offsets[:5],offsets[5:]))
    rng.shuffle(groups)
    out=[]
    for group in groups:
        v=[[],[]];a=[[],[]]
        for ms in group:
            d=ms*60//1000
            first=rng.randrange(2)
            for j in range(2):
                lo=rng.randint(33,87-d)
                slots=[lo,lo+d]
                rng.shuffle(slots)
                for arm in (0,1):
                    a[arm].append(slots[arm])
                    v[arm].append(slots[arm^first^j])
        out.append(dict(offsets=group,video=v,audio=a))
    return out
def trials(v,a):
    rows=[]
    for i in range(0,len(v),2):
        delta=[a[m]-v[m] for m in (i,i+1)]
        assert delta.count(0)==1
        sync=delta.index(0)
        rows.append(dict(answer='AB'[sync],offset=round(delta[1-sync]*1000/60),video=v[i:i+2],audio=a[i:i+2]))
    return rows
def build():
    ROOT.mkdir(exist_ok=True)
    spec=ROOT/'design.json'
    if not spec.exists():save(spec,plan())
    groups=json.loads(spec.read_text())
    out=ROOT/'transfer'
    out.mkdir(exist_ok=True)
    keys={}
    for b,g in enumerate(groups):
        tmp=ROOT/f'block{b}';tmp.mkdir(exist_ok=True)
        for arm in range(2):
            v=tmp/f'v{arm}.mp4';a=tmp/f'a{arm}.m4a'
            if not v.exists():render(g['video'][arm],v)
            if not a.exists():synth(g['audio'][arm],a)
        for x in range(2):
            for y in range(2):
                tag=secrets.token_hex(10)
                mux(tmp/f'v{x}.mp4',tmp/f'a{y}.m4a',out/(tag+'.mp4'))
                keys[tag]=dict(block=b,video=x,audio=y,trials=trials(g['video'][x],g['audio'][y]))
        print('Rendered block',b+1,flush=True)
    save(ROOT/'key.json',dict(nonce=secrets.token_hex(32),cases=keys))
    tasks={tag:sha(out/(tag+'.mp4')) for tag in sorted(keys)}
    save(out/'tasks.json',tasks)
    with zipfile.ZipFile(ROOT/'transfer.zip','x') as z:
        for name in ['tasks.json']+[t+'.mp4' for t in tasks]:
            z.writestr(zipfile.ZipInfo(name),(out/name).read_bytes())
if __name__=='__main__':build()
