"""Deterministic scorer. Run on the custodian machine only. No model access."""
import json,sys,hashlib
from pathlib import Path
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def check(ok,msg):
    if not ok: raise ValueError(msg)
def score(root,receipt,commit):
    v=root/'vault/key.json';m=root/'transfer/tasks.json'
    lines=commit.read_text().splitlines()
    check(lines==[digest(p)+'  '+p.name for p in (v,m,Path(__file__))],'Commitment mismatch')
    key=json.loads(v.read_bytes()); tasks=json.loads(m.read_bytes())
    check(key['manifest']==digest(m),'Changed manifest')
    result=json.loads(receipt.read_bytes())
    check(result['manifest']==digest(m) and set(result['answers'])==set(tasks)==set(key['cases']),'Incomplete or mismatched batch')
    rows=[];seen=set()
    for tag,c in key['cases'].items():
        t=tasks[tag];pred=result['answers'][tag]
        check(t['sha256']==digest(root/'transfer'/(tag+'.mp4'))==pred['sha256'],'Video mismatch')
        check(pred['model'].startswith('gpt-6.3-astra') and pred['response'] not in seen,'Missing or duplicate response')
        seen.add(pred['response'])
        a=pred['answers']
        check(len(a)==len(c['key']) and all(x in c['choices']+['unknown'] for x in a),'Malformed answer')
        n=sum(x==y for x,y in zip(a,c['key']))
        rows.append(dict(id=c['id'],title=c['title'],hits=n,total=len(a),exact=n==len(a),prediction=a,truth=c['key']))
    return dict(macro=sum(r['hits']/r['total'] for r in rows)/len(rows),exact=sum(r['exact'] for r in rows),results=rows,receipt_sha256=digest(receipt))
if __name__=='__main__':
    root,receipt,commit=map(Path,sys.argv[1:])
    print(json.dumps(score(root,receipt,commit),indent=2))
