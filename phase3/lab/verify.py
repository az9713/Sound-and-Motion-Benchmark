"""Independent decode checks. Run before sealing, with no API or API key."""
import cv2, numpy as np, hashlib, json, subprocess as sp,zipfile
from collections import Counter,defaultdict
from pathlib import Path

root=Path('batch')
def scan(path):
    cap=cv2.VideoCapture(str(path))
    assert cap.get(cv2.CAP_PROP_FPS)==60
    raw=hashlib.sha256()
    contacts=[]
    for i in range(10):
        edge=[]
        for n in range(120):
            ok,f=cap.read()
            assert ok and abs(cap.get(cv2.CAP_PROP_POS_MSEC)-(120*i+n)*1000/60)<1
            raw.update(f)
            stripe=f[238:247,77:647]
            red=(stripe[:,:,2]>135)&(stripe[:,:,1]<130)&(stripe[:,:,0]<120)
            pts=np.flatnonzero(red.any(axis=0))
            edge.append(int(pts[-1])+77 if pts.size else 0)
        t=int(np.argmax(edge))
        assert edge[t]>=642 and edge[t-1]<640 and edge[t+1]<640 and sorted(edge)[-2]<640,(i,edge[t-1:t+2])
        contacts.append(t)
    assert not cap.read()[0]
    cap.release()
    pcm=sp.check_output(['ffmpeg','-nostdin','-v','error','-xerror','-i',path,'-vn','-f','s16le','-'])
    x=np.frombuffer(pcm,dtype='<i2').astype(float)
    assert 960000<=len(x)<=961024
    starts=[];errors=[]
    for y in x[:960000].reshape(10,96000):
        loud=np.where(abs(y)>3500)[0]
        assert len(loud)>20 and loud[-1]-loud[0]<4000
        at=int(loud[0])
        starts.append(round(at/800))
        errors.append(abs(at-800*starts[-1]))
    assert max(errors)<=48
    return raw.hexdigest(),hashlib.sha256(pcm).hexdigest(),contacts,starts,max(errors)
def verify():
    cases=json.loads((root/'key.json').read_bytes())['cases']
    bins=Counter()
    streams=defaultdict(list)
    errors=[]
    with zipfile.ZipFile(root/'transfer.zip') as z:
        tasks=json.loads(z.read('tasks.json'))
        assert set(tasks)==set(cases) and len(set(tasks.values()))==len(tasks)==24
        for n,tag in enumerate(tasks):
            path=root/'transfer'/(tag+'.mp4')
            assert z.read(path.name)==path.read_bytes() and hashlib.sha256(path.read_bytes()).hexdigest()==tasks[tag]
            c=cases[tag]
            v,a,seen,heard,err=scan(path)
            errors.append(err)
            values=[]
            for j,row in enumerate(c['trials']):
                video=seen[2*j:2*j+2];audio=heard[2*j:2*j+2]
                assert video==row['video'] and audio==row['audio']
                d=[s-f for s,f in zip(audio,video)]
                assert d.count(0)==1
                target='AB'[d.index(0)]
                assert row['answer']==target and sum(d)*1000==60*row['offset']
                values.append(target)
                bins[abs(row['offset']),target,row['offset']>0]+=1
            for h in (a,v):streams[h].append(values)
            print('Decoded',n+1,'of 24',flush=True)
    assert len(streams)==24
    for copies in streams.values():
        assert len(copies)==2 and all(a!=b for a,b in zip(*copies))
    assert bins==Counter({(ms,letter,late):3 for ms in range(50,501,50) for letter in 'AB' for late in (False,True)})
    print('120 answers verified from 28,800 frames and 240 attacks. Worst onset deviation in samples:',max(errors))
    print('All 12 picture and 12 sound streams have opposite answers on their matched repeats.')
if __name__=='__main__':verify()
