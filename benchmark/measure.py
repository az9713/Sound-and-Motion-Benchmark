"""Offline retrospective check. No model, credentials, answers or metadata as prediction features."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import hashlib
import subprocess
import json
import numpy as np
import cv2

import argparse

def predict(path):
    # Task-specific rule devised after the study. The stop and red ball are known.
    # Full decoded RGB/PCM access differs from the model's server-side reader.
    pcm = subprocess.check_output(["ffmpeg","-nostdin","-loglevel","error","-i",str(path),
          "-map","0:a:0","-ar","48000","-ac","1","-f","s16le","-"])
    sound = np.frombuffer(pcm, dtype="<i2")[:960000].astype(float).reshape(10,96000)
    clicks = np.argmax(np.abs(sound),axis=1) / 48000
    movie = cv2.VideoCapture(str(path))
    if not movie.isOpened() or movie.get(cv2.CAP_PROP_FPS)!=60:
        raise ValueError("Need 60 fps input")
    positions=[]
    try:
        for _ in range(1200):
            ok,frame=movie.read()
            if not ok:raise ValueError("Missing frame")
            # Median x coordinate of red pixels on the track. No timing grid or key.
            stripe=frame[225:259,77:647]
            mask=cv2.inRange(stripe,(0,0,130),(120,130,255))
            x=np.flatnonzero(mask[::3,:].any(axis=0))
            positions.append(np.median(x) if x.size else -1)
        if movie.read()[0]:raise ValueError("Extra frame")
    finally:movie.release()
    contacts=np.argmax(np.array(positions).reshape(10,120),axis=1)/60
    mismatch=np.abs(clicks-contacts).reshape(5,2)
    return ["A" if a<=b else "B" for a,b in mismatch]

def main():
    if not __debug__:
        raise SystemExit("Run without -O to enable verification.")
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("batch", type=Path, help="Local timing batch containing transfer/ and key.json")
    batch=parser.parse_args().batch
    paths=sorted((batch/"transfer").glob("*.mp4"))
    assert len(paths)==24
    with ThreadPoolExecutor(max_workers=3) as pool:
        answers=dict(zip([p.stem for p in paths],pool.map(predict,paths)))
    # Open reference data only after making all 120 predictions.
    tasks=json.loads((batch/"transfer/tasks.json").read_bytes())
    assert all(hashlib.sha256(p.read_bytes()).hexdigest()==tasks[p.stem] for p in paths)
    cases=json.loads((batch/"key.json").read_bytes())["cases"]
    assert set(cases)==set(answers)==set(tasks)
    assert all(len(c["trials"])==5 for c in cases.values())
    hits=[sum(ans==t["answer"] for ans,t in zip(answers[tag],case["trials"])) for tag,case in cases.items()]
    out=dict(label="Scene-specific full-decoder reference, post hoc",hits=sum(hits),total=120,perfect_films=hits.count(5))
    print(json.dumps(out, indent=2))

if __name__=="__main__":main()
