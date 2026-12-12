# Sound & Motion Benchmark v0.1

**Status** — Preliminary research benchmark, retrospectively specified on 12 December 2026. One measured system. The timing task is the primary benchmark. The earlier studies provide diagnostics and development history. This document does not retroactively preregister any metric.

## Claim supported by the evidence

In one completed 24-request evaluation, GPT-6.3 Astra with server-side video reading chose the synchronized take in 105 of 120 comparisons on a controlled ball-and-click task. It answered all four counterbalanced versions correctly for 17 of 30 timing schedules. At the smallest offset tested, 50 ms, the system got 9 of 12 choices right. This constrains the tested workflow on this stimulus family. The exact threshold, generalization to other events and run-to-run variability remain unresolved.

## 1. Scope and tracks

| Track | Estimand | Recorded evidence | Role |
| --- | --- | --- | --- |
| Timing discrimination | Frequency of selecting the synchronized take over the specified balanced design | 105/120, or 87.5% | Primary |
| Channel contribution | Change in accuracy on the same questions when one channel is masked | Full 43/50, audio 30/50, video 31/50 | Secondary diagnostic |
| Eight-film showcase | Agreement with an authored answer key | Original 49/50 | Development evidence |

Keep these results separate. The tasks, scoring policies, stimuli and units differ. A combined accuracy would give arbitrary weights to linked decisions. The scored system includes the model, prompt, reader, output budget and adaptive inspection policy. No claim about the model's internal temporal resolution follows from this design.

## 2. Timing task specification

The reference implementation is the [published experiment code](https://github.com/az9713/Sound-and-Motion-Benchmark/tree/8e49f12/phase3/lab). Use the [replacement protocol](https://github.com/az9713/Sound-and-Motion-Benchmark/blob/2e3e971/phase3/REPLACEMENT.md) for the completed run. Keep the original protocol and aborted pilot visible.

1. Generate six blocks. Cross two picture tracks with two soundtracks in each block, giving 24 films. Each film contains five successive A/B pairs of two-second takes at 60 frames/s and 48 kHz. Use a fresh independent request per film.
2. Define visual contact as the farthest right point of the ball. Each take contains one click. Exactly one take in each pair has an aligned click. The other leads or lags by an absolute offset from 50 to 500 ms in 50 ms increments.
3. At each offset require 12 decisions from three distinct schedules, with three decisions in each combination of synchronized position and distractor sign. Reuse every decoded single stream twice with opposite labels at every pair. Verify position and onset after encoding, stream identity, condition counts and unique packets.
4. Use the same published prompt, GPT-6.3 Astra model identifier, server-side video reader only, no history or feedback and 24,000 output tokens per request for the reference configuration. Record actual model identifiers, date, service, versioned code, tool use, missing observations and resource budgets. The model identifier alone cannot guarantee that the hosted backend will remain unchanged.
5. Pin a salted commitment to private materials before evaluation and a receipt digest before scoring. Hold the label schedule separately. Disclose all incomplete attempts. Do not choose replacements by correctness. The first pilot stopped after two valid responses and a third truncated response at 6,000 tokens. All three were set aside before grading. The replacement used a new schedule with up to four outstanding requests. No claim of independent certification is made.

## 3. Scores and interpretation

**Prespecified timing scores.** Let each valid choice earn 1 if it matches the synchronized take and 0 otherwise. Report total hits divided by 120, hits per offset divided by 12, and hits by direction divided by six within each offset. Report all six block totals, A/B preference, media reads and channel coverage. Require a complete valid choice batch for the primary score.

Fit nondecreasing accuracy to the ten observed proportions by pooling adjacent violations with weights equal to the numbers of decisions. Report the first fitted accuracy at least 75%. If it is the first level, report that the criterion was met at the grid floor and the threshold cannot be localized below it. Otherwise give the previous and first qualifying levels as a bracket. If none qualifies report no crossing through 500 ms. No interpolation or extrapolation. This descriptive crossing has no confidence level attached.

**Why the control works.** For a fixed take pair and a fixed video stream, the two permissible audio partners have opposite correct choices. An identical prediction on both earns exactly one point out of two. The same identity holds with the channels exchanged. Thus any deterministic rule restricted to one decoded stream and the fixed prompt, giving identical choices on identical inputs, scores exactly 60/120. A stochastic rule can deviate in a single run. Container metadata, leaked identities and other side information fall outside the proof. Actual masked-condition trials are a useful empirical check.

**Additional retrospective scores.** For each of the 30 schedules, report success only if all four combinations are correct. This is analogous to the idea of requiring a complete matched group in [Winoground](https://openaccess.thecvf.com/content/CVPR2022/papers/Thrush_Winoground_Probing_Vision_and_Language_Models_for_Visio-Linguistic_Compositionality_CVPR_2022_paper.pdf), applied here to a different modality pair and task. Freeze it before testing a new batch.

| Correct in the four versions | Schedules | Hits |
| --- | ---: | ---: |
| 4 | 17 | 68 |
| 3 | 11 | 33 |
| 2 | 2 | 4 |
| 0 or 1 | 0 | 0 |

The group score is 17/30, or 56.7%. The same results give 105/120 item accuracy. At 50 ms the individual schedule scores were 2/4, 3/4 and 4/4. Only one of three schedules was perfect. Removing one block at a time yields overall accuracy of 85–91% on the remaining 100 decisions. The first qualifying level is 50 ms in five fits and 100 ms in one. These are sensitivity checks, not confidence intervals. The six blocks are the main units for dependence. A binomial interval treating 120 choices as independent would ignore repeated material and shared responses. See [Miller on evaluation uncertainty](https://arxiv.org/abs/2411.00640).

**Timing estimates and effort.** There were 1,641 reader outputs, including 1,564 sound-only reads. Four responses used extra JSON nesting. All 120 choices counted, while only 100 pairs contributed to the original timing analysis. Every one of the 100 assigned identical reported times to contact and click on the selected take, including 13 wrong choices. Median errors of about 0.33 ms reflect the submitted numbers and the frame grid. They cannot establish submillisecond perception. A separate timing task without a forced choice would be needed for timestamp precision.

**Scene-specific comparator.** After collection, a deterministic program decoded the 24 submitted films, tracked the horizontal center of red pixels in a fixed image band and found the peak absolute audio sample in each take. It chose the smaller absolute time difference. It scored 120/120 without reading the answer key during prediction. It was designed with knowledge of the scene and had unrestricted access to the decoded streams. It verifies that the task is solvable with simple alignment. It is neither a general model comparison nor a preregistered baseline.

## 4. Diagnostic evidence and exclusions

The [Phase 2 report](https://az9713.github.io/Sound-and-Motion-Benchmark/phase2.html) compares full, black-screen and muted films. The original score gained 24 percentage points when sound was added to video, and 26 points when pictures were added to audio. By film those are five wins and three ties over video, and six wins and two ties over audio. Seven items succeeded only with both channels. Three linked jigsaw answers account for three of the seven. Three other answers failed with both while succeeding in both controls. All four originals in one task occupied the same A/B position. Guesses earned credit. Inspection effort varied.

The metronome turned five times with four ticks. Correcting that label alone would give 44/50, 29/50 and 31/50, respectively. Keep this post hoc alternative separate from the original. The [Phase 1 report](https://az9713.github.io/Sound-and-Motion-Benchmark/results.html) also has the metronome issue, a missing cradle click and an exact practice duplicate. Its 49/50 original score is illustrative. The two phases do not establish a performance trend.

## 5. Evidence needed for stronger claims

| Proposed claim | Next discriminating evidence |
| --- | --- |
| Same system is reliable | Repeat the fixed packet in fresh contexts and separately test new schedules. Estimate agreement on repeats and variation across schedules. |
| Threshold near 50 ms | Oversample the boundary on both sides with a higher-frame-rate stimulus. At 120 fps, 25, 33.3, 41.7, 50, 58.3, 66.7 and 75 ms correspond to integer frame counts using exact frame times. Verify what the server returns. Analyze by matched block. |
| General motion–sound competence | Hold out event families, visual styles, recording devices and real recordings. Include multiple sources, distractor clicks, variable velocity and occlusion. Audit codec and metadata shortcuts. |
| Model comparison | Match films, prompts, reader access, scoring and resource budgets across systems. Use paired block differences. Report native-reader and standardized-input results separately when access differs. |
| Independent reproducibility | Have another operator generate an unreleased packet, independently verify the key and rerun the public scorer. Release a sanitized test fixture, versioned rubric and enough group-level data to recompute the metrics. |

Before a confirmatory run, choose a target precision or smallest meaningful difference. Plan the number of independent blocks by simulation under plausible within-block dependence and failure rates. The current six blocks give a weak basis for estimating that dependence. Repeatedly asking about one film cannot substitute for fresh events. No universal sample count is justified by the present data.

Related work already studies [audio–visual synchronization in diverse real videos](https://arxiv.org/abs/2112.04432). [SparseSync](https://arxiv.org/abs/2210.07055) identifies audio and video compression artifacts as possible shortcuts. Our contribution is a controlled matched-stream pilot and an auditable evaluation of one hosted workflow. A novelty or leadership claim would require further comparisons.

## 6. Reproduction

From the repository root, run `python benchmark/verify_card.py`. In the extracted [v0.1 release kit](https://github.com/az9713/Sound-and-Motion-Benchmark/releases/tag/v0.1), run `python verify_card.py`. Python 3 and its standard library suffice. No account, network connection or model calls are needed.

The script checks the published scorecard and recomputes the grouped scores, fitted curve, leave-one-block results and channel differences. Expect 105/120 choices, 17/30 perfect groups and 43, 30 and 31 hits in the three channel conditions. The summary omits private film IDs, raw responses and answer schedules. It permits arithmetic verification. Authentication of the service responses would require additional evidence.

For the optional full-decoder check, follow the [offline generator instructions](https://github.com/az9713/Sound-and-Motion-Benchmark/tree/v0.1/phase3/lab#generate-and-verify-offline) in a private folder. With NumPy, OpenCV and FFmpeg available, run `python measure.py PATH_TO_BATCH` from the kit directory, supplying the path to the newly generated `batch` folder. The program predicts all 120 choices before opening the answer key. This checks a fresh randomized instance. The original films remain private. Run this only on the scoring side, and keep the key and reference program away from the model receiver.
