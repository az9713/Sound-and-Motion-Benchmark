"""Recompute the descriptive metrics from scorecard.json using only the Python standard library."""
from pathlib import Path
from collections import Counter
from math import isclose
import json
if not __debug__:
    raise SystemExit("Run without -O to enable verification.")
data=json.loads(Path(__file__).with_name('scorecard.json').read_bytes())
q=data['phase3']['quartets']
assert len(set((r['block'],r['ms']) for r in q))==len(q)==30
assert all(r['hits']==r['early']+r['late'] and 0<=r['early']<=2 and 0<=r['late']<=2 for r in q)
levels=range(50,501,50)
assert len(data['phase3']['official_bins']) == len(levels)
assert Counter(r['block'] for r in q) == {i:5 for i in range(1,7)}
assert all(type(r[k]) is int for r in q for k in ('ms','hits','early','late','block'))
def curve(rows):
    # Pool adjacent violators, retaining the number of observations in each bin.
    parts=[]
    for m in levels:
        group=[r['hits'] for r in rows if r['ms']==m]
        assert group
        parts.append([sum(group),4*len(group),1])
        while len(parts)>1 and parts[-2][0]*parts[-1][1]>parts[-1][0]*parts[-2][1]:
            last=parts.pop()
            parts[-1]=[a+b for a,b in zip(parts[-1],last)]
    return [h/n for h,n,size in parts for _ in range(size)]
scores=Counter(r['hits'] for r in q)
hits=sum(r['hits'] for r in q)
assert hits==data['phase3']['official_hits']==sum(s*n for s,n in scores.items())
print('Timing',hits,'/120. All four correct',scores[4],'/30. Histogram',dict(sorted(scores.items())))
print('Offset   Hits by schedule    Total   Early   Late    Fit')
for m,fit,b in zip(levels,curve(q),data['phase3']['official_bins']):
    part=[r for r in q if r['ms']==m]
    assert len(part)==3 and b['ms']==m and isclose(fit,b['fitted'])
    for k in ('hits','early','late'):assert sum(r[k] for r in part)==b[k]
    print(f"{m:>4} ms  {sorted(r['hits'] for r in part)}          {b['hits']:2}/12   {b['early']}/6     {b['late']}/6    {fit:.1%}")
for i in range(1,7):
    keep=[r for r in q if r['block']!=i]
    assert len(keep)==25
    first=next((m for m,p in zip(levels,curve(keep)) if p>=.75),None)
    print('Omit block',i,'accuracy',sum(r['hits'] for r in keep),'of 100. First qualifying offset (ms)',first)
f=data['phase2']['films']
patterns=data['phase2']['patterns_AV_A_V']
assert len(f)==8 and all(0 <= r[k] <= r['items'] for r in f for k in ('AV','A','V'))
assert sum(patterns.values())==sum(r['items'] for r in f)==50
for i,arm in enumerate(['AV','A','V']):
    hits=sum(r[arm] for r in f)
    assert hits==sum(n for p,n in patterns.items() if p[i]=='1')
    print(arm,hits,'of 50')
    if i:
        delta=[r['AV']-r[arm] for r in f]
        print('AV advantage in points',sum(delta)*2,'films ahead/tied/behind',
              sum(x>0 for x in delta),delta.count(0),sum(x<0 for x in delta))
print('Reference',data['phase3']['post_hoc_full_decoder'])
