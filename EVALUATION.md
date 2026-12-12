# Automatic evaluation of all eight films

[Try the free player](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/) or use this guide to test GPT-6.3 Astra through the API. One batch contains eight independent film requests and 50 scored decisions. The builder keeps the answer key, the receiver submits the films, and the builder audits the saved predictions offline. One person can perform both roles.

| What you have | Where to start |
| --- | --- |
| A fresh checkout | [Prepare a private checkout](#1-prepare-a-private-checkout) |
| A sealed run directory | [Check and package the batch](#2-build-and-package-eight-tests) |
| A trusted `Evaluator.zip` | [Check the receiver offline](#3-check-the-receiver-offline) |
| A complete receipt and the original private run | [Audit and score offline](#5-audit-and-score-offline) |

**Only step 4 submits films to the API.** Preparing a batch downloads dependencies and source recordings. No evaluation credentials are needed for those downloads. Use PowerShell 7.1 or later on Windows for the examples. Stop if a command fails.

The commands here cover the eight-film Phase 1 design. [Phase 2](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/phase2.html) was a separately sealed 24-request comparison with forced guesses and verified channel masking. Its [replay and correction](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/phase2.html#replay) document a missing metronome tick that affects both phases. Public results preserve the original scores.

## 1. Prepare a private checkout

Use a dedicated checkout that you never serve as a website or open as the judging model’s workspace. Start in the repository root. Rendering uses Python 3.13, Google Chrome, FFmpeg and FFprobe on PATH, and the Windows Consolas Bold and Georgia fonts. FFmpeg needs drawtext, AAC and libx264. The renderer includes Three.js 0.180.0 and its required addons.

```powershell
python -m venv .venv
$python = (Resolve-Path .venv/Scripts/python.exe).Path
& $python -m pip install -r requirements.txt
Get-Command ffmpeg, ffprobe
& $python studio/sources.py
Get-ChildItem source/*.webm
```

Check that `0.webm` through `3.webm` are present and nonempty. If the source host rate-limits downloads, wait and rerun the downloader. Review the [field recording credits](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/method.html#credits) before reuse. Keep this terminal open for step 2. If you reopen it, define `$python` again.

## 2. Build and package eight tests

From the private repository root, run the following once. You can skip rendering the public demo.

```powershell
& $python studio/build.py seal
```

Wait for `Sealed runs\...`. Copy the directory printed after `Sealed` into the next prompt. If you already have a sealed run, use its directory. The two checks use offline fixtures, including deliberately altered data, to exercise rejection and scoring. Packaging replaces the two top-level ZIP files, so save any prior archives first.

```powershell
$run = (Resolve-Path -LiteralPath (Read-Host "Sealed run directory")).Path
& $python studio/check_boundary.py $run
if ($LASTEXITCODE) { throw "Boundary checks failed" }
& $python studio/check_receipts.py $run
if ($LASTEXITCODE) { throw "Receipt checks failed" }
& $python studio/package.py $run
if ($LASTEXITCODE) { throw "Packaging failed" }
Get-Content "$run/commitment.txt"
```

Save the printed SHA-256 of `record.txt` independently before testing. Keep a separate copy of `commitment.txt` and record the script versions. The commitment binds the private key file, manifest and scoring script. The private key file includes a random nonce to prevent simple guessing of the answer hash. The record binds that commitment, both archives, the audit script and the receiver script. An editable file stored alongside the run alone cannot prove when it was created.

Give the receiver **only** `Evaluator.zip` and the independently recorded hashes of that archive and `tasks.json`. Keep the vault, seed, caches, source films, public answers and project directory on the builder side. `Sound-and-Motion.zip` is the public demo and contains answers.

## 3. Check the receiver offline

On a trusted computer, compare the output of `Get-FileHash -Algorithm SHA256 .\Evaluator.zip` with its entry in the builder’s pinned `record.txt`. Extract the kit into a fresh private directory outside the checkout. Open a new PowerShell 7 terminal there. The receiver needs Python, but no renderer or FFmpeg. If you are both builder and receiver, keep the original checkout open in a separate terminal.

```powershell
Get-ChildItem -Name
python -I evaluate.py transfer.zip
```

Expect `README.txt`, `evaluate.py` and `transfer.zip`. Leave the inner ZIP intact. The check should print `Verified 8 anonymous films` and `Offline preflight only`. Compare its manifest SHA-256 with the `tasks.json` digest in the builder’s commitment. **Stop on any mismatch.** The check confirms media integrity. It does not verify credentials, billing or model access.

## 4. Run all eight tests

Use an [OpenAI API project](https://platform.openai.com/api-keys) with access to [GPT-6.3 Astra and video understanding](https://developers.openai.com/api/docs/guides/tools-video-understanding). [API billing is separate from ChatGPT](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform). Review [current pricing](https://developers.openai.com/api/docs/models/gpt-6.3-astra) first. Output is limited to 6,000 tokens per request. Video input usage varies, and there is **no hard dollar cap**.

Install the API package in a receiver-only virtual environment. Stay in the extracted directory.

```powershell
python -m venv .venv
$receiver = (Resolve-Path .venv/Scripts/python.exe).Path
& $receiver -m pip install openai
```

**The following block starts a paid run.** It uses an existing process key if present. Otherwise it prompts once with hidden input and removes that temporary variable afterward. The script does not read a `.env` file. Never put a key in a script, a command argument, a prompt, a screenshot or a GitHub issue.

```powershell
$promptForKey = -not $env:OPENAI_API_KEY
try {
    if ($promptForKey) {
        $env:OPENAI_API_KEY = Read-Host "OpenAI project API key" -MaskInput
    }
    if (-not $env:OPENAI_API_KEY) { throw "No key provided" }
    & $receiver -I evaluate.py transfer.zip --live-paid
    if ($LASTEXITCODE) { throw "Batch stopped. Preserve the receipt directory." }
} finally {
    if ($promptForKey) {
        Remove-Item Env:OPENAI_API_KEY -ErrorAction SilentlyContinue
    }
}
```

The receiver processes the eight clips sequentially. Each fresh request provides a single anonymous MP4, the question, item order and allowed labels. Only server-side `video_read` is offered. The model has no local file interface, previous conversations, external search, shell, answer vault or scoring feedback. The client requests `store=false` and attempts to delete each upload. This does not guarantee zero provider retention.

A successful batch prints eight `Submitting` lines followed by `Pin receipt before scoring` and a SHA-256 digest. Record that digest independently. Return the **whole** `receipt-…` directory, including the eight request and response logs and `predictions.json`, privately to the builder. Never post raw logs or predictions publicly.

## 5. Audit and score offline

Return to the original private checkout. Copy the complete receipt folder under the private run directory without renaming its files. Verify the saved `record.txt` hash against the independently pinned digest and check the script and commitment hashes in that record before running the audit. You need the original vault and a saved copy of the original commitment. No API key is required.

At the prompts enter the run directory, the receipt directory, the independent commitment file path and the predictions digest from step 4. The audit checks the saved requests and responses before using the scorer. This block also computes the total out of 50.

```powershell
$run = (Resolve-Path -LiteralPath (Read-Host "Sealed run directory")).Path
$folder = (Resolve-Path -LiteralPath (Read-Host "Receipt directory")).Path
$pin = (Resolve-Path -LiteralPath (Read-Host "Pinned commitment.txt")).Path
$predictions = Join-Path $folder "predictions.json"
$expected = (Read-Host "Pinned predictions SHA-256").Trim()
if ((Get-FileHash -Algorithm SHA256 -LiteralPath $predictions).Hash -ne $expected) {
    throw "Prediction digest mismatch"
}
$report = python audit.py $run $predictions $pin
if ($LASTEXITCODE) { throw "Audit failed. Preserve the original files." }
$score = $report | ConvertFrom-Json
$score.results | Sort-Object id | Format-Table title, hits, total, exact
$hits = ($score.results | Measure-Object hits -Sum).Sum
"Correct {0}/50 | Mean film accuracy {1:P1} | Perfect films {2}/8" -f $hits, $score.macro, $score.exact
$report | Out-File -LiteralPath "$run/scores.json" -Encoding utf8 -NoClobber
```

The output file is written once. If you run the audit again, the command preserves the existing file. The total gives each item equal weight. The mean gives each film equal weight, so the one-question maze counts as much as the twelve-note piano. Unknown earns zero. Keep `scores.json` private because it contains the correct labels. Review the evidence before sharing scores. The public Phase 1 report is a separate, sanitized selection. Keep original logs, secrets, receipts, private paths and identifiers out of any release.

## If a run stops

- **Missing key or access error.** Check the receiver’s Python environment, project access and billing. Do not paste credentials or raw errors into public issues.
- **Partial receipt, malformed response or unexpected tool.** Preserve the directory, including any incomplete logs. Earlier calls may already have incurred charges. The client does not automatically retry and refuses to overwrite an existing receipt. Avoid selective reruns. Investigate the failure before starting a fresh sealed batch.
- **Upload cleanup warning.** Check the indicated file in the API project. Verify removal before closing the incident.
- **Audit fails.** Check that the complete receipt, run, script versions and pinned commitment belong together. Do not edit predictions or regenerate the key to force a match.

## Limits and reproducibility

The offline checks use mocked responses. The [Phase 1 report](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/results.html) covers one completed live batch, including a duplicated practice film and a flawed scoring item. The local audit reproduced the scores. No external replication is claimed. Logs are not signed by the provider. The workflow assumes a trusted operator, builder and service.

Public and private batches share mechanisms, some timings and four field recordings. A new permutation cannot guarantee unfamiliar material. To test whether sound changes an answer, compare independently randomized muted, audio-only, synchronized and mismatched conditions. Report timing uncertainty and review the model’s reasoning against the recording.

## Optional public demo checks

Use a public-only checkout with the rendering dependencies installed. The first command tests local file playback and the second starts a temporary loopback server. Never serve a private evaluation checkout.

```powershell
python studio/check_ui.py
python studio/check_pages.py
```

To rebuild the public films, download the sources and run `python studio/build.py demo`. This replaces files under `show/`. The renderer joins `studio/base.js` and `studio/exhibits.js` into `studio/scenes.js`. The trajectories and acoustic signatures are simplified teaching models. Reference corrections are authored controls.
