"""Precommitted descriptive scoring. No API or network calls."""
from statistics import median
from collections import Counter

LEVELS=list(range(50,501,50))
def isotonic(rates):
    # Pool adjacent violators. The ten bins have equal sample sizes.
    blocks=[]
    for rate in rates:
        blocks.append([rate,1])
        while len(blocks)>1 and blocks[-2][0]/blocks[-2][1]>blocks[-1][0]/blocks[-1][1]:
            a,n=blocks.pop()
            blocks[-1][0]+=a;blocks[-1][1]+=n
    return [s/n for s,n in blocks for _ in range(n)]
def threshold(curve):
    if curve[-1]<.75:return 'Not reached through 500 ms'
    if curve[0]>=.75:return 'At or below 50 ms on this grid'
    i=next(i for i,r in enumerate(curve) if r>=.75)
    return f'{LEVELS[i-1]} to {LEVELS[i]} ms'
def score(cases,batch):
    answers=batch['answers']
    if set(cases)!=set(answers) or len(cases)!=24:raise ValueError('Incomplete run')
    rows=[];flags=[];reads=0
    for tag,c in cases.items():
        ans=answers[tag]
        reads+=len(ans['reads'])
        if not any(x['frames'] for x in ans['reads']) or not any(x['audio'] for x in ans['reads']):flags.append(tag)
        for j,r in enumerate(c['trials']):
            choice=ans['answers'][j]
            if choice not in ('A','B'):raise ValueError('Invalid answer')
            predicted=ans['times'][j]
            truth=[round(n*1000/60,4) for n in (r['video'][0],r['audio'][0],r['video'][1],r['audio'][1])]
            errors=[None if t is None else round(t-u,4) for t,u in zip(predicted,truth)]
            concordance=None
            if None not in predicted:
                x,y,z,w=predicted
                if abs(x-y)!=abs(z-w):concordance=(choice=='A')==(abs(x-y)<abs(z-w))
            rows.append(dict(block=c['block'],film=tag,pair=j+1,offset=r['offset'],truth=r['answer'],choice=choice,
                        correct=choice==r['answer'],expected_ms=truth,estimated_ms=predicted,errors_ms=errors,agrees_with_times=concordance))
    counts=Counter((abs(r['offset']),r['truth'],r['offset']>0) for r in rows)
    if counts!=Counter({(ms,x,y):3 for ms in LEVELS for x in 'AB' for y in (False,True)}):raise ValueError('Unbalanced design')
    def hits(rs):return sum(r['correct'] for r in rs)
    bins=[]
    for ms in LEVELS:
        group=[r for r in rows if abs(r['offset'])==ms]
        bins.append(dict(ms=ms,hits=hits(group),early=hits(r for r in group if r['offset']<0),late=hits(r for r in group if r['offset']>0)))
    curve=isotonic([b['hits']/12 for b in bins])
    for b,y in zip(bins,curve):b['fitted']=y
    def summarize(which):
        vals=[x for r in rows for x in r['errors_ms'][which::2] if x is not None]
        return dict(count=len(vals),median_abs_ms=median(map(abs,vals)) if vals else None,median_signed_ms=median(vals) if vals else None)
    return dict(correct=hits(rows),bins=bins,threshold75=threshold(curve),selected_A=sum(r['choice']=='A' for r in rows),
                correct_by_block=[hits(r for r in rows if r['block']==b) for b in range(6)],
                missing_reads=flags,read_count=reads,contact=summarize(0),click=summarize(1),
                timing_disagreements=sum(r['agrees_with_times'] is False for r in rows),rows=rows)
def show(report):
    print('\nOffset   Early   Late    All    Monotone fit')
    for b in report['bins']:
        print(f"{b['ms']:3} ms   {b['early']}/6     {b['late']}/6   {b['hits']:2}/12      {b['fitted']:6.1%}")
    print('Correct',report['correct'],'/ 120    Chose A',report['selected_A'],'/ 120')
    print('75% threshold estimate:',report['threshold75'])
    print('Median absolute error in milliseconds')
    for k in ['contact','click']:print(k,report[k]['median_abs_ms'],'from',report[k]['count'],'/ 240 timestamps')
    print('Choices conflicting with estimated times:',report['timing_disagreements'])
    print('Video reads:',report['read_count'],'  Responses missing a channel:',len(report['missing_reads']))
    print('Descriptive pilot. Six matched blocks. Preserve the original receipt.')
