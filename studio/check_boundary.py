"""Exercise the separation without submitting any media or inferring any answers."""
from pathlib import Path
import tempfile,zipfile,io,json,sys,hashlib,shutil
sys.path.insert(0,str(Path('.').resolve()))
from evaluate import packet,validate
from score import score
def rejects(fn):
    try:fn()
    except ValueError:return
    raise AssertionError('Accepted invalid input')
def run(root):
    with zipfile.ZipFile(root/'transfer.zip') as z:
        tasks,h=validate(z)
        for tag,q in tasks.items():
            d=packet(tag,q,'file-dummy')
            assert d['store'] is False and len(d['input'][0]['content'])==2
            assert d['input'][0]['content'][0]==dict(type='input_video_reference',execution='server',file_id='file-dummy')
            assert tag not in str(d) and q['sha256'] not in str(d)
            assert not any(k in d for k in ('conversation','previous_response_id','metadata','instructions'))
        for mode in ('extra','altered','key'):
            buf=io.BytesIO()
            with zipfile.ZipFile(buf,'w') as dirty:
                if mode=='extra':dirty.writestr('answer.txt','forbidden')
                for n in z.namelist():
                    b=z.read(n)
                    if n=='tasks.json' and mode=='key':
                        a=json.loads(b);a[tag]['key']='forbidden';b=json.dumps(a).encode()
                    if mode=='altered' and n==tag+'.mp4':b=b[:-1]+bytes([b[-1]^1])
                    dirty.writestr(n,b)
            with zipfile.ZipFile(buf) as bad:rejects(lambda:validate(bad))
    with tempfile.TemporaryDirectory() as tmp:
        receipt=Path(tmp,'dummy.json')
        # No attempts to classify any item. All unknown is always zero.
        records={tag:dict(response='dummy-'+tag,model='gpt-6.3-astra',sha256=t['sha256'],answers=['unknown']*len(t['items'])) for tag,t in tasks.items()}
        receipt.write_text(json.dumps(dict(manifest=h,answers=records)))
        pin=root/'commitment.txt'
        assert score(root,receipt,pin)['macro']==0
        fake=Path(tmp,'fake.txt');fake.write_text('0')
        rejects(lambda:score(root,receipt,fake))
        records.popitem();receipt.write_text(json.dumps(dict(manifest=h,answers=records)))
        rejects(lambda:score(root,receipt,pin))
    print('PASS: isolated payloads, extra file, media tamper, key injection, zero fixture, false commitment, missing response')
if __name__=='__main__':run(Path(sys.argv[1]))
