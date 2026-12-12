# Phase 3 | Audiovisual synchronization

This is a planned experiment. We have collected no Phase 3 model responses at registration. The public three-pair demonstration has a different schedule and is excluded from scoring.

## Primary question

At what offset does GPT-6.3 Astra choose the synchronized take at least 75% of the time on the fitted curve? This is a two-alternative discrimination task with a 50% guessing baseline. It measures an end-to-end video-reader workflow on one synthetic scene. It cannot establish human perception, a universal model threshold or the temporal resolution of an internal representation.

## Design fixed before prediction

- In two successive two-second takes a red ball strikes a fixed gold stop. Contact is the frame at maximum horizontal position. Each take contains one click. One is synchronous. The other leads or lags by 50, 100, 150, 200, 250, 300, 350, 400, 450 or 500 ms.
- There are 24 requests with five pairs each. Each offset has 12 trials. The synchronized position (A or B) and distractor direction (early or late) cross evenly with three trials per combination. Offsets align to multiples of three frames at 60 fps. The soundtrack is mono at 48 kHz.
- Six blocks each cross two distinct video streams and two distinct audio streams to make four films. For each pair and each take choose two possible event frames separated by the target offset. Randomly order these for audio streams 0 and 1. Video 0 uses one of these indices for take A and the other for B. Video 1 uses their complements. Which index starts in A varies randomly by pair. Every preserved stream therefore occurs twice with opposite answers at every position. Each offset appears in three blocks. Only the paired timing resolves the choice systematically. A deterministic rule using only one stream and the fixed prompt scores exactly half when it gives the same choices for identical input streams.
- Independently decode each clip. Measure the ball's rightmost red edge and the first audio sample exceeding 3500 in absolute signed 16-bit amplitude. Require one unique visual endpoint per take, one short cluster of audio peaks, and onset within 48 samples (1 ms) of plan. Check stream repeats, answers, direction and counts. Keep the answer schedule private. Record a salted commitment before starting.
- Submit in sorted random identifier order. One anonymous MP4 per fresh request with only server-side video reading. Ask for independent estimates of both times relative to each take, followed by one forced choice per pair in the same response. Estimates may be missing. Inspection effort and frame sampling are chosen by the model. Store the complete receipt locally and audit separately.
- No feedback, manual editing, selective replacement, or automatic retries. A failed request without a saved response may resume after renewed authorization. Preserve previous responses, attempt logs and interruptions. Stop on an invalid saved choice array and report incompleteness. Do not report a partial batch as a completed threshold.

## Analysis fixed before prediction

Report hits out of 120, ten raw rates out of 12, early and late subtotals out of six per offset, choice counts, reads, missing channels and six block totals. Fit nondecreasing accuracy by pooling adjacent bins that violate monotonicity, weighted equally because their sizes match. Find the first fitted rate at least 75%. Report the bracket between that offset and the previous one, at or below 50 ms if the first bin qualifies, or unreached through 500 ms if none does. No interpolation. A bracket is a descriptive grid crossing, not a confidence interval. Always show the raw rates, including reversals.

As secondary diagnostics calculate the median absolute and signed errors of available contact and click estimates in milliseconds, with counts. Invalid or missing times are excluded from timing metrics only. Count choices contradicting the smaller absolute reported offset, ignoring missing estimates and ties. Score the forced choices directly. Neither timestamps nor reads can override a valid choice. The 120 decisions share repeated media, only six matched blocks, 30 distinct pair schedules and 24 responses. No independent-trial significance claim or population extrapolation.
