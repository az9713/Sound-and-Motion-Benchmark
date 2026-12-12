# Sound & Motion Benchmark

**Can a model tell which click lands exactly when a ball hits a stop?** Each timing comparison shows two takes. The picture and sound tracks are reused in combinations that reverse the correct answer. A deterministic rule that sees just one stream and always responds identically to identical inputs scores exactly 50%.

[**Get v0.1**](https://github.com/az9713/Sound-and-Motion-Benchmark/releases/tag/v0.1) · [Try three practice pairs](https://az9713.github.io/Sound-and-Motion-Benchmark/phase3.html#practice) · [Read the specification](benchmark/BENCHMARK.md) · [Inspect the scorecard](benchmark/scorecard.json) · [Generate a fresh batch](phase3/lab/README.md)

### First reference result · GPT-6.3 Astra

| Measure | Result | Interpretation |
| --- | ---: | --- |
| Synchronized take chosen | **105/120 (87.5%)** | Primary score across 24 films in six matched blocks |
| All four versions correct | **17/30 (56.7%)** | Stricter measure defined after data collection |
| Smallest tested offset, 50 ms | **9/12** | Met the 75% criterion at the edge of the grid. The exact threshold remains unknown. |
| Scene-specific detector | **120/120** | Designed after the study with direct access to decoded frames and audio |

This preliminary benchmark measures one synthetic scene and one hosted workflow. The first two studies below document development and channel controls. We report their scores separately. See the [timing report](https://az9713.github.io/Sound-and-Motion-Benchmark/phase3.html#benchmark) for limitations.

**Verify offline** with Python 3 from the repository root. No API key or paid requests are involved.

```sh
python benchmark/verify_card.py
```

The [release kit](https://github.com/az9713/Sound-and-Motion-Benchmark/releases/download/v0.1/sound-and-motion-v0.1.zip) also works on its own. Extract the files together and run `python verify_card.py`. The script checks the published aggregates. The original evaluation films, answer keys and model receipts stay private.

## Explore the eight films

**Can you tell which container holds the coins after six swaps?** The sound tells you what is inside. The motion tells you where it went. Try it yourself, then give GPT-6.3 Astra the same film.

[**Phase 3 · 105/120**](https://az9713.github.io/Sound-and-Motion-Benchmark/phase3.html) · [**Phase 2 · Compare three conditions**](https://az9713.github.io/Sound-and-Motion-Benchmark/phase2.html) · [**Phase 1 · Original 49/50**](https://az9713.github.io/Sound-and-Motion-Benchmark/results.html) · [Play the shell game](https://az9713.github.io/Sound-and-Motion-Benchmark/index.html#film-2) · [Run all eight automatically](#run-all-eight-tests-automatically) · [All eight experiments](https://az9713.github.io/Sound-and-Motion-Benchmark/) · [3D scene viewer](https://az9713.github.io/Sound-and-Motion-Benchmark/studio/render.html) · [Silent cinema](https://az9713.github.io/Sound-and-Motion-Benchmark/silent-cinema.html) · [Method and credits](https://az9713.github.io/Sound-and-Motion-Benchmark/method.html)

[![Three identical brass-trimmed containers crossing paths on a teal table](show/02.jpg)](https://az9713.github.io/Sound-and-Motion-Benchmark/index.html#film-2)

This independent lab explores the [native audio and video capabilities described by OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/). Eight films ask for **50 scored observations**. Six use original 3D animation and synthesized sounds. Two use real field recordings.

## Phase 3 results

**GPT-6.3 Astra picked the synchronized take on 105/120 pairs (87.5%).** At 50 ms it got 9/12, exactly the preregistered 75% criterion. The first qualifying level was the smallest one tested. We cannot locate the threshold more precisely.

[**Explore all ten offsets**](https://az9713.github.io/Sound-and-Motion-Benchmark/phase3.html) · [Try three practice pairs](https://az9713.github.io/Sound-and-Motion-Benchmark/phase3.html#practice) · [Aggregate data](phase3/results.json) · [Replacement protocol](phase3/REPLACEMENT.md) · [Experiment code](phase3/lab/README.md)

| Click offset in ms | 50 | 100 | 150 | 200 | 250 | 300 | 350 | 400 | 450 | 500 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Correct out of 12 | 9 | 10 | 11 | 11 | 11 | 10 | 11 | 11 | 11 | 10 |

Astra got 50/60 when the displaced click came early and 55/60 when it came late. It chose A on 61/120 pairs. All 24 requests returned frames and audio, with 1,641 media reads. Seventeen films were perfect and one scored zero. The 120 answers share six matched blocks and 30 timing schedules.

**Limits.** Four responses used extra nesting for times. The scorer retained the choices but excluded those 20 pairs from timing statistics. In every remaining pair the chosen take’s reported contact and click times were identical, even on 13 misses. The small median error therefore gives little independent evidence about perception. [Inspect the audit](https://az9713.github.io/Sound-and-Motion-Benchmark/phase3.html#results).

**Original pilot.** We stopped when request three hit 6,000 output tokens without returning choices. We excluded the entire pilot before scoring. We then [registered the replacement](https://github.com/az9713/Sound-and-Motion-Benchmark/commit/2e3e971) and ran a fresh 24-film schedule with a 24,000-token limit per request. The model, prompt, stimulus design and scoring rule stayed fixed. Eight requests exceeded the earlier limit.

## Phase 2 results

**Sound added 12 correct answers on the same 50 questions.** We sent eight fresh variants in three conditions, with one separate request per film and condition. These are the scores against the original key.

| Input | Correct | Accuracy | Mean across films | Perfect films |
| --- | ---: | ---: | ---: | ---: |
| Picture and sound | 43/50 | 86% | 89.65% | 4/8 |
| Sound over black frames | 30/50 | 60% | 46.00% | 0/8 |
| Picture with silent audio | 31/50 | 62% | 65.55% | 2/8 |

[**Replay three timing tests**](https://az9713.github.io/Sound-and-Motion-Benchmark/phase2.html#replay) · [Compare the 150 answers and explanations](https://az9713.github.io/Sound-and-Motion-Benchmark/phase2.html#answers) · [Public data](phase2/data.js)

Adding sound yielded 15 gains and 3 losses. Adding picture yielded 18 gains and 5 losses. Seven answers were correct only with both channels, including three linked jigsaw matches. On three other items the full film yielded a wrong answer while both controls were right. Astra explicitly guessed all three contents correctly in the muted shell game. All four original takes in film 8 happened to occupy position B.

**Astra caught a mistake in our key.** The metronome turned five times and ticked four times. The full-film answer correctly flagged the silent turn at 35.8 s. Changing only this label after the run would yield **44/50, 29/50 and 31/50** respectively. We preserved the original scores. Astra again missed the 380 ms lead in Newton’s cradle after we restored the fourth sound.

We verified the original eight logs after a server error on submission 9 and resumed the remaining 16. There were 77, 21 and 15 media reads respectively. Inspection effort varied and the controls required guesses. Questions within films are linked. These results describe one batch. The automatic eight-film instructions below reproduce the Phase 1 procedure, which allowed abstention.

## Phase 1 results

**Correction.** The same missing metronome tick affected Phase 1. Astra agreed with the faulty key. Correcting only this item would change the score to **48/50**. [Read the correction](https://az9713.github.io/Sound-and-Motion-Benchmark/results.html#correction).


**GPT-6.3 Astra matched 49 of 50 labels (98%) in one sealed batch.** It got seven films entirely right. Giving each film equal weight yields 98.75%. The model received audio and frames on all eight requests. Its 38 video reads included 21 combined, 16 audio-only and one frames-only read.

[**Replay the missed clicks at quarter speed**](https://az9713.github.io/Sound-and-Motion-Benchmark/results.html#replay) · [Inspect all 50 labels and explanations](https://az9713.github.io/Sound-and-Motion-Benchmark/results.html#answers) · [Public data](phase1/data.js)

| Film | Correct | What the score misses |
| --- | ---: | --- |
| Musical Marble Machine | 9/9 | The model caught 325 ms timing shifts here but missed a larger shift in the cradle. |
| Virtual Shell Game | 3/3 | Five swaps in this variant included two pairs that canceled out. |
| Phantom Pianist | 12/12 | The model correctly named E5 when the visible key was A4. |
| Impossible Physics Museum | 9/10 | The model called three early clicks synchronized. We also left a fourth transfer silent. |
| Acoustic Maze | 1/1 | Route correct, second knock reported about 0.6 s late. |
| Audiovisual Jigsaw | 4/4 | The four source identities are distinct. Timing precision earns no extra points. |
| Animation Quality Inspector | 7/7 | Several defects are visible even without sound. |
| Blind Audiovisual Turing Test | 4/4 | Randomization reproduced the public A/B order and the identical MP4. |

**The miss and the test defect.** In Newton’s cradle, three audible clicks led the visual transfers by 380 ms. We verified their timing in the submitted MP4 and both returned audio buffers covering the sequence. The key marked only the early sound. It did not account for our missing fourth click. We retained the precommitted score. Separately, excluding the duplicate film gives 45/46 and excluding the flawed cradle item gives 49/49. Both are post hoc checks.

**Scope.** Only the final labels were graded. We did not run muted or audio-only controls. The questions share context, and one batch cannot establish general audiovisual accuracy. Seven evaluation clips differ from the practice player. The published evidence includes the scored answers, per-item explanations, read windows and a short replay excerpt. The sealed archive, private logs and identifying metadata stay offline.

## Try it in two minutes

1. Open the [13-second shell game](https://az9713.github.io/Sound-and-Motion-Benchmark/index.html#film-2) with sound on. Listen as each can shakes. Follow the cans through the shuffle.
2. Choose what ends up on the left, in the middle and on the right. Leave the answers hidden.
3. Select **Download film** and **Copy prompt**. Open a fresh GPT-6.3 Astra conversation in [ChatGPT Work or Codex with video understanding](https://help.openai.com/en/articles/20001708-analyze-uploaded-videos-with-video-understanding). Attach only the MP4 and paste the prompt. Keep the project files and answer key out of that conversation.
4. Open **Compare a model response** in the player, paste the JSON and select **Save model answers**. Then select **Score & reveal**. Compare the labels and replay the decisive moments.
5. Read the model’s evidence. Did it identify the sounds correctly but lose track of a crossing? If the model reports no audio access, check the client before scoring the run.

You can play and score yourself without an account. The website makes no model calls, collects no answers and requires no API key. Attaching a clip to a separate AI service sends it to that service. The player keeps state only until refresh. **Save your results** exports your selected labels, scores and any imported model labels without the pasted free text.

## Run all eight tests automatically

**One command submits all eight films to GPT-6.3 Astra**, one at a time in separate API requests. You do not need eight chats or any manual uploads. Scoring runs separately after you save the predictions, so the model never receives the answer key.

1. **Prepare a fresh batch.** Follow the [Windows setup and batch instructions](EVALUATION.md#1-prepare-a-private-checkout). The repository includes public practice films. The build creates a new private `Evaluator.zip` for each run. Already have a kit from a trusted operator? [Start with the receiver](EVALUATION.md#3-check-the-receiver-offline).
2. **Check the kit for free.** From the extracted receiver directory, run `python -I evaluate.py transfer.zip`. Look for `Verified 8 anonymous films` and compare the printed manifest digest with the one supplied by the builder. This step makes no API requests.
3. **Run the paid batch.** Use the [masked key prompt and paid command](EVALUATION.md#4-run-all-eight-tests) or, if your process already has `OPENAI_API_KEY`, use the command below. The public script reads the process environment. It does not load a `.env` file.
4. **Audit and score.** Preserve the receipt folder and printed digest. [Run the offline audit](EVALUATION.md#5-audit-and-score-offline) to get each film’s score, the total correct out of 50 and the number of perfect films.

**Paid command** · This uploads the films to OpenAI and starts billing immediately. [API charges](https://developers.openai.com/api/docs/models/gpt-6.3-astra) are separate from ChatGPT subscriptions. The runner has no dollar cap.

```powershell
python -I evaluate.py transfer.zip --live-paid
```

Never paste a key into this website, a prompt, a command line or a GitHub issue. Keep your batch, full receipts and unredacted scores private. If a request fails, [preserve the partial run](EVALUATION.md#if-a-run-stops) before doing anything else.

## Choose a challenge

| Film | Duration | Items | What to look or listen for |
| --- | ---: | ---: | --- |
| [01 · Musical Marble Machine](https://az9713.github.io/Sound-and-Motion-Benchmark/index.html#film-1) | 11 s | 9 | Match each landing to its attack. Distinguish early, late, missing and wrong-material sounds. |
| [02 · Virtual Shell Game](https://az9713.github.io/Sound-and-Motion-Benchmark/index.html#film-2) | 13 s | 3 | Associate materials with identical cans, then carry those identities through the shuffle. |
| [03 · Phantom Pianist](https://az9713.github.io/Sound-and-Motion-Benchmark/index.html#film-3) | 11.5 s | 12 | Compare visible keys with audible pitch and onset. Inspect the MIDI after scoring. |
| [04 · Impossible Physics Museum](https://az9713.github.io/Sound-and-Motion-Benchmark/index.html#film-4) | 40 s | 10 | Check one rule per exhibit, from rebound height to the pitch of a passing train. |
| [05 · Acoustic Maze](https://az9713.github.io/Sound-and-Motion-Benchmark/index.html#film-5) | 8 s | 1 | Combine the exit direction with the order of two hidden impacts. Open the cutaway after scoring. |
| [06 · Audiovisual Jigsaw](https://az9713.github.io/Sound-and-Motion-Benchmark/index.html#film-6) | 56 s | 4 | Match four silent excerpts to four shuffled field recordings. Use each track once. |
| [07 · Animation Quality Inspector](https://az9713.github.io/Sound-and-Motion-Benchmark/index.html#film-7) | 21 s | 7 | Inspect foot planting, body connections and step sounds in seven robot walks. |
| [08 · Blind Audiovisual Turing Test](https://az9713.github.io/Sound-and-Motion-Benchmark/index.html#film-8) | 56 s | 4 | Pick the original soundtrack alignment in each A/B pair. The source file defines the reference. |

All eight challenge files are 720p MP4s with 48 kHz sound. The player offers slow motion and 1/30-second seeking. Films 1, 3, 4, 5 and 7 include a second render or mix that illustrates the intended behavior.

## A more revealing test

Run the [maze](https://az9713.github.io/Sound-and-Motion-Benchmark/index.html#film-5) with sound muted. Which routes are still possible? Then listen without looking. The four choices combine two exits with two impact orders. Under equal priors, either clue alone leaves two choices. Both together specify one.

That logic does not apply to every film. A hovering robot can be spotted without listening. A correct response alone cannot establish which sensory channel the model used. Try independent muted, audio-only and intact trials before attributing a gain to audiovisual reasoning. Manual prompts cannot enforce tool restrictions.

The [silent cinema exercise](https://az9713.github.io/Sound-and-Motion-Benchmark/silent-cinema.html) takes the question in the opposite direction. Design Foley for three silent comedy excerpts. This creative exercise has no original audio reference and contributes no points.

## Use the code

- Open [index.html](index.html) from a local checkout for the film player, or serve the project locally for live WebGL. From a **public-only checkout**, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). Do not serve working directories containing private evaluations.
- [Studio](studio/) contains the procedural scenes, cue synthesis, editing pipeline and browser checks. See [building and evaluating](EVALUATION.md) for setup and the separate API workflow.
- The player includes public answers in [show/data.js](show/data.js). For an independent run, generate fresh cases and retain keys offline. Never send a judge the repository. No private suite, predictions or API credentials are published here.

## Credits and reuse

The [credits page](https://az9713.github.io/Sound-and-Motion-Benchmark/method.html#credits) identifies each source, creator, excerpt and license for the field footage. The adaptations in films 06 and 08 are distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Keep the credits with redistributed copies. The [silent film page](https://az9713.github.io/Sound-and-Motion-Benchmark/silent-cinema.html) documents its three sources separately. The bundled Three.js components retain their [MIT license](studio/vendor/LICENSE).

This is an independent project with no implied endorsement by OpenAI or the source creators.
