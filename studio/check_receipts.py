"""Offline broker exercise with dummy video IDs and unknown answers. No model calls."""
import sys,json,zipfile,tempfile
from pathlib import Path
from types import SimpleNamespace
sys.path.insert(0,str(Path.cwd()))
from evaluate import validate,call
from audit import audit
class Mock:
    def __init__(self,tasks):
        self.files=self
        self.responses=self
        self.queue=iter(tasks.values())
        self.count=0
        self.removed=0
    def create(self,**kw):
        if 'file' in kw:
            self.count+=1
            assert kw['file'][0]=='sample.mp4' and kw['purpose']=='user_data'
            return SimpleNamespace(id='file-offline'+str(self.count))
        q=next(self.queue)
        a=dict(answers=['unknown']*len(q['items']),evidence=['offline QA']*len(q['items']))
        r=dict(status='completed',model=kw['model'],id='resp_fixture'+str(self.count),output=[dict(type='message',content=[dict(type='output_text',text=json.dumps(a))])])
        return SimpleNamespace(model_dump=lambda mode:r)
    def delete(self,fid):
        self.removed+=1
        return SimpleNamespace(deleted=True)
root=Path(sys.argv[1])
with zipfile.ZipFile(root/'transfer.zip') as z, tempfile.TemporaryDirectory() as d:
    out=Path(d)
    t,mid=validate(z)
    api=Mock(t)
    batch=dict(manifest=mid,answers={k:call(api,z.read(k+'.mp4'),q,k,out) for k,q in t.items()})
    assert api.count==api.removed==8
    f=out/'test.json'
    f.write_text(json.dumps(batch))
    assert audit(root,f,root/'commitment.txt')['macro']==0
    batch['answers'][next(iter(t))]['answers'][0]='tamper'
    f.write_text(json.dumps(batch))
    try:audit(root,f,root/'commitment.txt')
    except ValueError:print('Offline mock receipts passed. Edited answers rejected.')
    else:raise AssertionError('Accepted edited receipt')
