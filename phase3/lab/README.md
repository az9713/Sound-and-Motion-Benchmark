# Reproduce the Phase 3 design

[Try three public pairs](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/phase3.html) or read the [analysis plan](../PROTOCOL.md). These scripts create a new randomized schedule. The published experiment's films and responses are private. The original run stopped when submission three reached the output limit. The [replacement run](../REPLACEMENT.md) completed with 105/120 correct. The receiver in this folder uses the replacement limit of 24,000 output tokens. Its example CLI sends requests sequentially. The recorded run used up to four concurrent requests with local spend checks. See the [pilot record](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/phase3.html#pilot).

## Generate and verify offline

Start in PowerShell on Windows with Python 3.13, FFmpeg on PATH and Consolas Bold installed. Copy only the five Python files from this directory to a fresh private working directory outside your web root and repository. Change into that directory.

```powershell
python -m venv .venv
$python = (Resolve-Path .venv/Scripts/python.exe).Path
& $python -m pip install numpy pillow opencv-python
& $python build.py
if ($LASTEXITCODE) { throw "Build failed" }
& $python verify.py
if ($LASTEXITCODE) { throw "Media check failed" }
& $python test_offline.py
if ($LASTEXITCODE) { throw "Mock checks failed" }
Get-FileHash -Algorithm SHA256 *.py, batch/key.json, batch/design.json, batch/transfer.zip, batch/transfer/tasks.json
```

Save these hashes independently. The renderer makes 24 films at 60 fps. Verification decodes all 240 takes and checks stream matches, timing and answer balance. The offline fixtures simulate an HTTP 500, restart, tampering and known score curves. No model calls occur in these checks.

## Optional paid replication

On a trusted Windows receiver, copy only the verified `receiver.py` and `batch/transfer.zip` side by side into an empty working directory. Compare their hashes to the saved values. Keep the key, scorer, original checkout and prior responses off that station. The receiver needs Python with the OpenAI Python package installed in its environment. The receiver CLI reads a process variable. It does not load a key file.

Run `python -I receiver.py` there to check the archive and display the remaining count. No upload occurs. The next block is optional. It submits up to **24 paid requests** with no dollar cap. It prompts for a masked key and explicit authorization. Run only if the displayed remaining count is 24. Use a project with video reading access and review [pricing](https://developers.openai.com/api/docs/models/gpt-6.3-astra) first.

```powershell
$remaining = 24
if ((Read-Host "Type RUN to authorize up to $remaining paid requests") -ceq 'RUN') {
    $prior = $env:OPENAI_API_KEY
    try {
        if (!$prior) { $env:OPENAI_API_KEY = Read-Host 'Project key' -MaskInput }
        if (!$env:OPENAI_API_KEY) { throw 'Missing key' }
        python -I receiver.py --remaining $remaining
    } finally {
        $env:OPENAI_API_KEY = $prior
    }
}
```

Each request supplies one film and the same prompt to a fresh context with server-side video reading. The client requests deletion of each upload. This does not guarantee zero retention. Keep the terminal open. If interrupted, preserve the receipt and progress folders. Check cleanup warnings and run the offline check again. Only after reviewing the failure, set `$remaining` in the block to the exact outstanding count and confirm again. The receiver checks the count and saved logs, skips completed calls and never automatically retries. A failed attempt might have been billed. Stop if a saved response fails validation.

## Audit and score privately

Record the printed receipt digest independently. Return the complete receipt folder to the original private working directory. Check all previously recorded file hashes before running the following Python in that directory. It uses the same parser and scoring rules as the live workflow.

```python
from pathlib import Path
import json, zipfile
import receiver, score

root = Path("batch")
out = Path(input("Receipt directory: "))
expected = input("Independently saved receipt SHA-256: ").strip().lower()
if receiver.sha((out / "predictions.json").read_bytes()) != expected:
    raise ValueError("Receipt mismatch")
with zipfile.ZipFile(root / "transfer.zip") as z:
    tasks, mid = receiver.validate(z)
batch = receiver.collect(out, tasks, mid)
key = json.loads((root / "key.json").read_bytes())
report = score.score(key["cases"], batch)
score.show(report)
```

These are local operator checks. The service does not sign the audit. Report interruptions, missing reads, all ten raw bins and the six block totals alongside the fitted threshold. Never publish raw logs, the private schedule, keys, local paths or account identifiers.
