# Building and evaluating Sound & Motion

[Play the public edition](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/) for a quick comparison. Its keys are public. Make new variants for any independent run.

## Setup

The film player needs only a browser. Rebuilding is a separate Windows workflow using Python 3.13, Chrome, NumPy, Playwright, FFmpeg and FFprobe. The title filters use the Windows Consolas Bold and Georgia fonts. FFmpeg must include drawtext, AAC and libx264. Three.js 0.180.0 and the two required addons are included under studio/vendor with their license.

From the project root in a Python virtual environment, run the following.

```powershell
python -m pip install -r requirements.txt
python studio/check_ui.py
python studio/check_pages.py
```

The first check uses local file playback and the second runs a temporary loopback server. Use only a public-only checkout for server tests. To regenerate the films, first download the four field originals. Review [sources and licenses](method.html#credits) before reuse. If a source is rate-limited, wait and repeat the download. Verify all four files are present in source before building.

```powershell
python studio/sources.py
python studio/build.py demo
```

The demo command replaces files under show. The renderer joins studio/base.js and studio/exhibits.js into studio/scenes.js. Keep that generated browser module in sync with any changes. Studio uses scripted trajectories and simplified acoustic signatures. The comparison films are authored corrections. No trained model is involved in rendering them.

## Make a private batch

Work on a separate, trusted machine or in a private checkout. Never serve its contents or expose the checkout to a judging agent. The following commands do not call a model.

```powershell
python studio/build.py seal
```

Use the newly printed run directory in place of RUN_ID below. Each build creates fresh assignments and a private random seed. The vault includes a secret nonce so the published key hash cannot be matched by guessing a short list of labels.

```powershell
python studio/check_boundary.py runs/RUN_ID
python studio/check_receipts.py runs/RUN_ID
python studio/package.py runs/RUN_ID
```

Packaging replaces the two local ZIPs. Preserve previous kits first. Keep the printed SHA-256 of record.txt independently before evaluation, along with the commitment and script versions. Check the digest when auditing later. A checksum editable by the same operator as the data cannot establish an independent timestamp.

Keep the vault, caches, generator, project and source media on the custodian side. Transfer only Evaluator.zip to a trusted operator. Its receiver program works with a nested archive of eight anonymous MP4s and a task manifest. The receiver is a trusted local process, never a model workspace.

## Offline preflight and optional paid evaluation

In the extracted receiver directory, run `python -I evaluate.py transfer.zip`. Check the manifest digest against the pinned commitment. This verifies structure and media hashes without submitting anything.

Only a deliberate live run uploads the eight clips and incurs API charges. It requires the OpenAI Python package, a video-enabled API project, and OPENAI_API_KEY supplied securely in the process environment. Do not paste keys into prompts, source code or this repository. The receiver README documents its explicit paid flag. No hard dollar cap is enforced. Each call limits output to 6,000 tokens. Input usage varies. The live path has not been independently validated in this release.

The broker makes a fresh [Responses API request with server-side video_read](https://developers.openai.com/api/docs/guides/tools-video-understanding) per film. The model receives only sample.mp4, the question, item names and allowed labels. No local commands, browsing, previous responses, answer keys or scoring feedback are provided. The receiver requests store=false and attempts to delete each upload. This does not promise zero provider retention.

## Audit before interpretation

Preserve all logs, including failures. Pin the printed predictions digest before scoring. Return the complete receipt directory to the custodian. Check the pre-run file hashes and prediction digest against independent records. From the project root, run the following with the actual paths.

```powershell
python audit.py runs/RUN_ID RECEIPT_FOLDER/predictions.json PINNED_COPY/commitment.txt
```

The audit checks request content, model, IDs, logs and parsed labels before deterministic scoring. Unexpected tool output, missing files or malformed predictions should quarantine the batch. Preserve failures and avoid selective reruns. The logs are not signed by the provider. The protocol assumes a trusted operator, custodian and service.

Report per-film accuracy, the unweighted mean of the eight accuracies and the number of completely correct films. Unknown earns no points. Evidence quality and timing still need review. Public and private batches share mechanisms, some timings and the four field recordings. A fresh permutation does not imply the model has never seen the material. A single batch cannot establish generalization. For a stronger claim, compare independent audio-only, muted, synchronized and deliberately mismatched conditions and report uncertainty.
