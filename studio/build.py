"""Build a public showcase or an independent, unreleased blind pack."""
from pathlib import Path
import hashlib,secrets,json,shutil,sys,subprocess as sp,zipfile
from cases import make,save_midi
from sound import render_sound
from render import browser,render
from field import ff,field
from contextlib import nullcontext

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(p,x):p.write_text(json.dumps(x,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
def verify(p,c):
    d=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',p]))
    assert len(d['streams'])==2 and [a['codec_name'] for a in d['streams']]==['h264','aac']
    v,a=d['streams']
    assert v['width']==1280 and v['height']==720 and int(a['sample_rate'])==48000
    assert abs(float(a['duration'])-c['duration'])<.12 and abs(float(v['duration'])-c['duration'])<.12,(p,a['duration'],v['duration'])
    assert not set(d['format'].get('tags',{}))&{'comment','title','description','artist'}
    sp.run(['ffmpeg','-v','error','-xerror','-i',p,'-f','null','-'],check=True)
def movie(page,c,output,work,cached):
    i=c['id'];name=f'{i:02}'+('r' if c['clean'] else '')
    if i in (6,8):
        if not cached:field(c,output,work)
    else:
        src=work/(name+'.mp4')
        if c['clean'] and i in (1,3):src=work/f'{i:02}.mp4'
        elif not cached:render(page,c,src)
        wav=work/(name+'.wav')
        render_sound(c,wav)
        ff('-i',src,'-i',wav,'-map_metadata','-1','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart',output)
    verify(output,c)
def build(public=False,cached=False):
    seed=635 if public else secrets.token_hex(32)
    root=Path('.') if public else Path('runs',secrets.token_hex(8))
    out=root/('show' if public else 'transfer')
    work=root/'cache'
    out.mkdir(parents=True,exist_ok=public);work.mkdir(exist_ok=public)
    if not public:(root/'vault').mkdir()
    keys={};tasks={};cases=[]
    with (nullcontext(None) if cached else browser()) as page:
        for i in range(1,9):
            c=make(i,seed)
            tag=f'{i:02}' if public else secrets.token_hex(10)
            mp4=out/(tag+'.mp4')
            movie(page,c,mp4,work,cached)
            print('Validated',tag,flush=True)
            if public:
                c['file']=mp4.name
                if i in [1,3,4,5,7]:
                    ref=out/(tag+'r.mp4')
                    movie(page,make(i,seed,True),ref,work,cached)
                    c['ref']=ref.name
                if i==3:save_midi(out/'performance.mid',c['ns'])
                t={1:.78,2:5.8,3:1.16,4:20.5,5:.7,6:14.7,7:10.2,8:9}[i]
                ff('-ss',t,'-i',mp4,'-frames:v',1,'-q:v',2,out/(tag+'.jpg'))
                cases.append(c)
            else:
                tasks[tag]={k:c[k] for k in ['question','items','choices']}
                tasks[tag]['sha256']=sha(mp4)
                keys[tag]=c
    if public:
        (out/'data.js').write_text('const films='+json.dumps(cases,ensure_ascii=False)+';',encoding='utf8')
    else:
        manifest=out/'tasks.json'
        save(manifest,dict(sorted(tasks.items())))
        vault=root/'vault'/'key.json'
        save(vault,dict(nonce=secrets.token_hex(32),seed=seed,manifest=sha(manifest),cases=keys))
        # Salt is private. The public digest cannot be searched over the tiny answer space.
        (root/'commitment.txt').write_text(sha(vault)+'  key.json\n'+sha(manifest)+'  tasks.json\n'+sha(Path('studio/score.py'))+'  score.py\n')
        with zipfile.ZipFile(root/'transfer.zip','w') as z:
            for f in sorted(out.iterdir()):
                info=zipfile.ZipInfo(f.name);z.writestr(info,f.read_bytes())
        print('Sealed',root,flush=True)
if __name__=='__main__':
    if sys.argv[1:] not in [['demo'],['demo','--cached'],['seal']]:raise SystemExit('Run from the repository root with demo or seal')
    build(sys.argv[1]=='demo','--cached' in sys.argv)
