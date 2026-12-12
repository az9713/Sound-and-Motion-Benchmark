"""Specification, sound cues and scoring units. Times are in seconds."""
import random, math, struct
from pathlib import Path
names=['Musical Marble Machine','Virtual Shell Game','Phantom Pianist','Impossible Physics Museum','Acoustic Maze','Audiovisual Jigsaw','Animation Quality Inspector','Blind Audiovisual Turing Test']
notes=['C4','D4','E4','F4','G4','A4','B4','C5','D5','E5']
midi=[60,62,64,65,67,69,71,72,74,76]
hz=lambda i:440*2**((midi[i]-69)/12)
def save_midi(path,ns):
    # 480 ticks per quarter at 120 bpm
    def vl(n):
        a=[n&127]
        while n>=128:
            n >>= 7
            a.insert(0,128|(n&127))
        return bytes(a)
    track=b'\x00\xff\x51\x03\x07\xa1\x20'
    last=0
    for j,k in enumerate(ns):
        t=round((1+j*.8)*960)
        track+=vl(t-last)+bytes([144,midi[k],92])+vl(432)+bytes([128,midi[k],0])
        last=t+432
    track+=b'\x00\xff\x2f\x00'
    path.write_bytes(b'MThd'+struct.pack('>IHHH',6,0,1,480)+b'MTrk'+struct.pack('>I',len(track))+track)

def make(i,seed,clean=False):
    r=random.Random(str(seed)+'_'+str(i))
    c=dict(id=i,title=names[i-1],clean=clean,cues=[],items=[],key=[],why=[],times=[])
    def cue(t,k,f=440,v=.6):
        c['cues'].append([round(t,4),k,f,v])
    def item(label,t,ans,reason):
        c['items'].append(label); c['times'].append(round(t,3)); c['key'].append(ans); c['why'].append(reason)
    def task(d,q,opts,**kw): c.update(duration=d,question=q,choices=opts,**kw)
    if i in [1,3]:
        piano=i==3
        ns=r.choice([[0,2,4,7,6,4,1,3,5,8,7,4],[4,2,0,4,5,7,9,8,5,4,1,0]]) if piano else [0,2,4,5,7,5,4,2,0]
        opts=['match','silent','early','late','wrong pitch'] if piano else ['match','silent','early','late','wrong material']
        wrong=dict(zip(r.sample(range(1,len(ns)-1),4),opts[1:]))
        step=.8 if piano else 1.15
        task(11.5 if piano else 11,'Classify each numbered '+('keystroke. Use the labeled keys and concert pitch A4 = 440 Hz.' if piano else 'landing. Brass rings, wood knocks and a membrane gives a low drum sound.')+' Use the nearest attack. A displacement of roughly a third of a second counts as early or late. Tails may overlap.',opts,ns=ns,step=step)
        for j,n in enumerate(ns):
            t=1+step*j
            a='match' if clean else wrong.get(j,'match')
            dt={'early':-.325,'late':.325}.get(a,0)
            k='piano' if piano else ['brass','wood','drum'][j%3]
            f=hz(n) if k!='drum' else 92
            sound=k
            if a=='wrong material':
                sound,f=('drum',92) if k=='brass' else ('brass',750)
            if a=='wrong pitch': f*=2**(7/12)
            if a!='silent': cue(t+dt,sound,f)
            details='No attack.' if a=='silent' else f'{sound} at {t+dt:.3f} s, {f:.0f} Hz nominal.'
            item(str(j+1),t,a,('Key '+notes[n] if piano else k.title()+' target')+f' at {t:.2f} s. '+details)
    if i==2:
        opts=['bell','grains','coins']
        contents=r.sample(opts,3); order=r.sample(range(3),3)
        seq=[]; loc=list(range(3))
        for j in range(6):
            a=r.choice([0,1]) if len(seq)<2 or seq[-2]!=seq[-1] else 1-seq[-1]

            seq.append(a);loc[a],loc[a+1]=loc[a+1],loc[a]
        if loc==[0,1,2]:seq.pop(); loc[a],loc[a+1]=loc[a+1],loc[a]
        for j,k in enumerate(order):
            for m in range(3):cue(.76+j*1.6+m*.29,contents[k],970,.55)
        task(13,'Identify the final contents from left to right. Each occurs once. A single ringing chime, a granular swish and clusters of metallic clinks identify the loads. Track the cans after the shakes.',opts,order=order,swaps=seq,contents=contents)
        for j,k in enumerate(loc):
            item(['Left','Middle','Right'][j],.76+1.6*order.index(k),contents[k],f'Can {k+1} from the left shook in turn {order.index(k)+1} and finished in position {j+1}.')
    if i==4:
        labels=['Free bounce','Pendulum','Plucked string','Press','Dominoes','Cradle','Spring','Chime bars','Metronome','Flyby']
        errs=['energy gain','period change','pitch change','premature sound','broken chain','premature sound','energy gain','silent','premature sound','reversed Doppler']
        opts=list(dict.fromkeys(['consistent']+errs))
        bad=r.sample(range(10),5)
        task(40,'Judge the stated rule in each numbered exhibit. Assume passive free motion after release, fixed string tension and a constant source tone. For timing judge contact or the metronome tick at each turning point. Treat these as idealized demonstrations.',opts,bad=[] if clean else bad,labels=labels)
        for j,name in enumerate(labels):
            fail=j in c['bad']; a=errs[j] if fail else opts[0]; t=4*j
            dt=-.38 if a=='premature sound' else 0
            if j==0:
                for x in ([.82,2.64] if fail else [.82,2.14,3.20]):cue(t+x,'drum',110,.5)
            if j==1:
                for x in ([.55,1.65,2.5,3.1,3.7] if fail else [.55,1.65,2.75,3.85]):cue(t+x,'wood',500,.3)
            if j==2:
                for x in [.5,2.3]:cue(t+x,'piano',490 if fail and x>1 else 330)
            if j in [3,5,8]:
                for x in ([1,2.6] if j==3 else [.85,1.85,2.85] if j==5 else [.6,1.4,2.2,3]):
                    cue(t+x+dt,'drum' if j==3 else 'wood',80 if j==3 else 710)
            if j==4:
                for m in range(9):
                    if not fail or m!=4:cue(t+.72+m*.29,'wood',450+m*27,.35)
            if j==7:
                for m in range(3):
                    if not fail or m!=1:cue(t+.85+m,'brass',hz(m*2))
            if j==9:cue(t+.12,'reverse' if fail else 'pass',400)
            rule=['Successive rebounds must lose height.','A fixed small-angle pendulum keeps its period.','The same string sounds twice at the same pitch.','The press sounds on contact.','Each tile must strike the next.','Impacts sound as the end ball hits the row.','A freely damped mass loses amplitude.','Each of the three contacts rings.','Ticks coincide with direction changes.','Approach sounds higher than recession.'][j]
            item(name,t+.05,a,rule+' '+('The rule is violated.' if fail else 'The rule holds.'))
    if i==5:
        routes=r.sample(['LWB','LBW','RWB','RBW'],4); chosen=r.randrange(4)
        route=routes[chosen]; task(8,'Choose the internal route. Observe the exit side and identify the order of two hidden impacts. W is a short wooden knock and B is a sustained brass ring. Candidate labels give the two materials and the exit side.',list('ABCD'),routes=routes,route=route)
        for j,k in enumerate(route[1:]):cue(2.4+j*1.6,'wood' if k=='W' else 'brass',340 if k=='W' else 815)
        item('Route',2.4,'ABCD'[chosen],f'Contacts at 2.40 and 4.00 s follow {route[1:]}. The marble exits on the '+('left.' if route[0]=='L' else 'right.'))
    if i==6:
        perm=r.sample(range(4),4) if seed!=635 else [2,0,3,1]
        task(56,'First come four silent films A through D. Then listen to four numbered soundtracks. Select the matching track for each picture, using every number once. Each block lasts seven seconds.',list('1234'),perm=perm)
        for j in range(4):item('ABCD'[j],28+7*perm.index(j),str(perm.index(j)+1),['Tower bell','Crowing rooster','Steam locomotive','Electric typewriter'][j]+' paired with its original audio.')
    if i==7:
        opts=['clean','hover','sliding','detached head','late steps','silent steps','floor clipping']
        faults=r.sample(opts,7)
        task(21,'Inspect seven robot walk cycles. Classify the main defect in each take. The sole should plant on the deck, the neck should connect to the head and a step should sound at every landing.',opts,faults=['clean']*7 if clean else faults)
        for j,a in enumerate(c['faults']):
            if a!='silent steps':
                for m in range(4):cue(j*3+.3+m*.68+(.28 if a=='late steps' else 0),'step',165,.58)
            item('Take '+str(j+1),3*j+.12,a,dict(zip(opts,['Normal stance and contact audio.','Feet clear the deck by 0.43 units.','The body drifts over the planted foot.','Head is separated from the neck.','Every landing sounds 280 ms late.','All four step attacks were removed.','The soles pass below the deck.']))[a])
    if i==8:
        task(56,'In each pair the picture repeats. Choose the take with the original sound alignment. The alternative is shifted in time, locally reversed or replaced. Use synchronization and source identity. Each take lasts seven seconds.',list('AB'))
        for j,reason in enumerate(['Bell audio shifted by 0.39 s','Call shifted by 1.15 s','Reversed steam soundtrack','Different recording substituted']):
            ans=r.choice(['A','B']) if seed!=635 else 'BAAB'[j]
            item('Pair '+str(j+1),14*j,ans,reason+' in take '+('B' if ans=='A' else 'A')+'.')
    return c
