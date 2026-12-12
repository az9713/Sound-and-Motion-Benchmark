"""Verify saved response logs before scoring. Assumes a trusted evaluation operator."""
from pathlib import Path
import sys,json,re,zipfile
from evaluate import packet,validate,digest,require
from studio.score import score
def audit(root,receipt,pin):
    data=json.loads(receipt.read_bytes())
    with zipfile.ZipFile(root/'transfer.zip') as z:tasks,mid=validate(z)
    require(mid==data['manifest'] and set(tasks)==set(data['answers']),'Batch mismatch')
    for tag,q in tasks.items():
        ans=data['answers'][tag]
        b=(receipt.parent/(tag+'.json')).read_bytes()
        require(ans['log']==digest(b),'Response log mismatch')
        raw=json.loads(b)
        req,r=raw['request'],raw['response']
        fid=req['input'][0]['content'][0]['file_id']
        require(req==packet(tag,q,fid) and fid.startswith('file-'),'Unapproved request')
        require(r['status']=='completed' and r['model']==ans['model'] and r['id']==ans['response'] and r['id'].startswith('resp_'),'Unverified response')
        require(not r.get('previous_response_id') and not r.get('conversation'),'Context carryover')
        require(all(i['type'] in ('reasoning','message','video_read_call','video_metadata_call','video_read_call_output','video_metadata_call_output') for i in r['output']),'Unexpected tool or output type. Quarantine for review.')
        s=''.join(part['text'] for i in r['output'] if i['type']=='message' for part in i['content'] if part['type']=='output_text')
        a=json.loads(s.strip().removeprefix('```json').removesuffix('```').strip())
        require(a['answers']==ans['answers'] and a['evidence']==ans['evidence'] and len(a['evidence'])==len(q['items']),'Edited prediction or evidence')
    return score(root,receipt,pin)
if __name__=='__main__':print(json.dumps(audit(*map(Path,sys.argv[1:])),indent=2))
