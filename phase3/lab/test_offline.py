"""Simulate interrupted submissions and the entire offline audit. No network."""
import json,zipfile,tempfile,contextlib,io
from pathlib import Path
from types import SimpleNamespace
import receiver as broker
from score import score,isotonic,threshold

def run():
    cases=json.loads(Path('batch/key.json').read_bytes())['cases']
    assert isotonic([1,.5,1])==[.75,.75,1] and threshold([.5]*10).startswith('Not reached')
    with tempfile.TemporaryDirectory() as tmp,zipfile.ZipFile('batch/transfer.zip') as z:
        tasks,mid=broker.validate(z)
        ids=list(tasks)
        folder=Path(tmp)
        out=folder/'receipt';out.mkdir()
        attempts=[];deleted=[]
        def upload(file,purpose):
            tag=next(k for k,v in tasks.items() if v==broker.sha(file[1]))
            attempts.append(tag)
            return SimpleNamespace(id='file-'+tag)
        def respond(**req):
            tag=attempts[-1]
            if len(attempts)==9:
                class MockError(Exception):status_code=500
                raise MockError()
            assert req==broker.packet('file-'+tag)
            trials=cases[tag]['trials']
            msg=json.dumps(dict(answers=[x['answer'] for x in trials],
                      times=[[v/60*1000 for v in [x['video'][0],x['audio'][0],x['video'][1],x['audio'][1]]] for x in trials]))
            body=dict(id='resp_'+tag,status='completed',model=req['model'],output=[
                dict(type='video_read_call',file_id='file-'+tag,execution='server',call_id=tag),
                dict(type='video_read_call_output',execution='server',call_id=tag,output=dict(audio=dict(audio_url='fixture'),frames=[dict(timestamp_seconds=0)])),
                dict(type='message',content=[dict(type='output_text',text=msg)])])
            return SimpleNamespace(model_dump=lambda **kw:body)
        api=SimpleNamespace(files=SimpleNamespace(create=upload,delete=lambda fid:SimpleNamespace(deleted=not deleted.append(fid))),responses=SimpleNamespace(create=respond))
        def go():
            batch=broker.collect(out,tasks,mid)
            broker.checkpins(folder,batch)
            broker.submit(api,z,out,folder,tasks,mid,batch)
        try:go()
        except SystemExit:pass
        else:raise AssertionError('Failed to stop on simulated HTTP 500')
        assert attempts==ids[:9] and len(broker.collect(out,tasks,mid)['answers'])==8
        go();go()
        assert attempts==ids[:9]+ids[8:] and len(deleted)==25
        batch=broker.collect(out,tasks,mid)
        exact=score(cases,batch)
        assert exact['correct']==120 and not exact['missing_reads'] and exact['contact']['median_abs_ms']<.001
        for tag,ans in batch['answers'].items():
            ans['answers']=['A']*5
        flat=score(cases,batch)
        assert flat['correct']==60 and all(x['hits']==6 for x in flat['bins'])
        for tag,ans in batch['answers'].items():
            ans['answers']=[t['answer'] if abs(t['offset'])>=300 else 'AB'[t['answer']=='A'] for t in cases[tag]['trials']]
        assert score(cases,batch)['threshold75']=='250 to 300 ms'
        log=out/(ids[1]+'.json')
        raw=log.read_bytes()
        def reject():
            try:go()
            except ValueError:return
            raise AssertionError('Accepted edited response')
        log.write_bytes(raw+b' ');reject()
        obj=json.loads(raw)
        obj['request']['tools'].append(dict(type='external'))
        log.write_text(json.dumps(obj));reject()
        log.unlink();reject()
if __name__=='__main__':
    with contextlib.redirect_stdout(io.StringIO()):run()
    print('Mock tests passed. Interrupted on 9, resumed, audited, no duplicate saves, tamper rejection, perfect, always A and step curves.')
