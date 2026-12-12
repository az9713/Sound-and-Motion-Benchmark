from pathlib import Path
import zipfile,hashlib,shutil,sys,json
from subprocess import run
R=Path(sys.argv[1])
station=R/'station'
station.mkdir(exist_ok=True)
for f in [R/'transfer.zip',Path('evaluate.py')]:shutil.copyfile(f,station/f.name)
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
(station/'README.txt').write_text("""Receiver for one sealed audiovisual batch. Use on a trusted machine with Python and OpenAI Python installed.
Never open this folder as an agent workspace. The local process is the broker. Only the remote model is a participant.
Run python -I evaluate.py transfer.zip for offline checks. It makes no network calls.
Compare the manifest digest with the custodian's pre-run record before authorizing any paid test.
For an explicitly authorized paid run only, set OPENAI_API_KEY securely in the process environment and run
python -I evaluate.py transfer.zip --live-paid
This uploads eight files one at a time. Each request starts fresh with server-side video_read only. Keep the complete receipt folder. Pin the printed digest independently before returning the receipt for offline audit.
If a call fails, preserve logs and quarantine this batch. Do not selectively retry or edit responses.
Keep the clips private. Field footage credits are in the custodian's method.html and must accompany any public demonstration.
""",encoding='utf8')
run([sys.executable,'-I','evaluate.py','transfer.zip'],cwd=station,check=True)
for title,base,files in [('Sound-and-Motion.zip',Path('.'),[Path('index.html'),Path('results.html'),Path('phase2.html'),Path('phase3.html'),Path('phase3/example.mp4'),Path('phase3/poster.jpg'),Path('phase3/demo.js'),Path('phase3/PROTOCOL.md'),Path('phase3/REPLACEMENT.md'),Path('phase3/results.json'),Path('benchmark/scorecard.json'),Path('phase2/data.js'),Path('phase2/replay.js'),Path('phase2/press.mp4'),Path('phase2/cradle.mp4'),Path('phase2/metronome.mp4'),Path('phase1/data.js'),Path('phase1/report.js'),Path('phase1/report.css'),Path('phase1/cradle.mp4'),Path('phase1/cradle.jpg'),Path('method.html'),Path('player.js'),Path('guide.css'),Path('onboard.js'),Path('silent-cinema.html'),*sorted(Path('silent').iterdir()),Path('studio/render.html'),Path('studio/scenes.js'),*sorted(Path('studio/vendor').iterdir()),*sorted(Path('show').iterdir())]),('Evaluator.zip',station,[station/n for n in ['README.txt','evaluate.py','transfer.zip']])]:
    with zipfile.ZipFile(title,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=1) as z:
        for p in files:z.write(p,p.relative_to(base))
    with zipfile.ZipFile(title) as z:
        assert z.testzip() is None
        print(title,len(z.namelist()),Path(title).stat().st_size)
paths=[R/'commitment.txt',Path('audit.py'),Path('evaluate.py'),Path('Evaluator.zip'),Path('Sound-and-Motion.zip')]
(R/'record.txt').write_text(''.join(digest(p)+'  '+p.name+'\n' for p in paths))
print('Pin this SHA-256 of record.txt:',digest(R/'record.txt'))
