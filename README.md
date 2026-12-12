# Sound & Motion · GPT-6.3 Astra

**Can you tell which container holds the coins after six swaps?** The sound tells you what is inside. The motion tells you where it went. Try it yourself, then give GPT-6.3 Astra the same film.

[**Play the shell game**](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/index.html#film-2) · [Run all eight automatically](#run-all-eight-tests-automatically) · [All eight experiments](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/) · [3D scene viewer](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/studio/render.html) · [Silent cinema](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/silent-cinema.html) · [Method and credits](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/method.html)

[![Three identical brass-trimmed containers crossing paths on a teal table](show/02.jpg)](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/index.html#film-2)

This independent lab explores the [native audio and video capabilities described by OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/). Eight films ask for **50 scored observations**. Six use original 3D animation and synthesized sounds. Two use real field recordings. No model results are claimed.

## Try it in two minutes

1. Open the [13-second shell game](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/index.html#film-2) with sound on. Listen as each can shakes. Follow the cans through the shuffle.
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

Never paste a key into this website, a prompt, a command line or a GitHub issue. Keep the whole batch, receipts and scores private. If a request fails, [preserve the partial run](EVALUATION.md#if-a-run-stops) before doing anything else.

## Choose a challenge

| Film | Duration | Items | What to look or listen for |
| --- | ---: | ---: | --- |
| [01 · Musical Marble Machine](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/index.html#film-1) | 11 s | 9 | Match each landing to its attack. Distinguish early, late, missing and wrong-material sounds. |
| [02 · Virtual Shell Game](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/index.html#film-2) | 13 s | 3 | Associate materials with identical cans, then carry those identities through the shuffle. |
| [03 · Phantom Pianist](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/index.html#film-3) | 11.5 s | 12 | Compare visible keys with audible pitch and onset. Inspect the MIDI after scoring. |
| [04 · Impossible Physics Museum](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/index.html#film-4) | 40 s | 10 | Check one rule per exhibit, from rebound height to the pitch of a passing train. |
| [05 · Acoustic Maze](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/index.html#film-5) | 8 s | 1 | Combine the exit direction with the order of two hidden impacts. Open the cutaway after scoring. |
| [06 · Audiovisual Jigsaw](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/index.html#film-6) | 56 s | 4 | Match four silent excerpts to four shuffled field recordings. Use each track once. |
| [07 · Animation Quality Inspector](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/index.html#film-7) | 21 s | 7 | Inspect foot planting, body connections and step sounds in seven robot walks. |
| [08 · Blind Audiovisual Turing Test](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/index.html#film-8) | 56 s | 4 | Pick the original soundtrack alignment in each A/B pair. The source file defines the reference. |

All eight challenge files are 720p MP4s with 48 kHz sound. The player offers slow motion and 1/30-second seeking. Films 1, 3, 4, 5 and 7 include a second render or mix that illustrates the intended behavior.

## A more revealing test

Run the [maze](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/index.html#film-5) with sound muted. Which routes are still possible? Then listen without looking. The four choices combine two exits with two impact orders. Under equal priors, either clue alone leaves two choices. Both together specify one.

That logic does not apply to every film. A hovering robot can be spotted without listening. A correct response alone cannot establish which sensory channel the model used. Try independent muted, audio-only and intact trials before attributing a gain to audiovisual reasoning. Manual prompts cannot enforce tool restrictions.

The [silent cinema exercise](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/silent-cinema.html) takes the question in the opposite direction. Design Foley for three silent comedy excerpts. This creative exercise has no original audio reference and contributes no points.

## Use the code

- Open [index.html](index.html) from a local checkout for the film player, or serve the project locally for live WebGL. From a **public-only checkout**, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). Do not serve working directories containing private evaluations.
- [Studio](studio/) contains the procedural scenes, cue synthesis, editing pipeline and browser checks. See [building and evaluating](EVALUATION.md) for setup and the separate API workflow.
- The player includes public answers in [show/data.js](show/data.js). For an independent run, generate fresh cases and retain keys offline. Never send a judge the repository. No private suite, predictions or API credentials are published here.

## Credits and reuse

The [credits page](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/method.html#credits) identifies each source, creator, excerpt and license for the field footage. The adaptations in films 06 and 08 are distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Keep the credits with redistributed copies. The [silent film page](https://az9713.github.io/GPT-6.3-Astra-video-audio-understanding/silent-cinema.html) documents its three sources separately. The bundled Three.js components retain their [MIT license](studio/vendor/LICENSE).

This is an independent project with no implied endorsement by OpenAI or the source creators.
