# Investigating access with a category hint

[Open the private investigation](../game/study/index.html#cues) from the [Memory seminar](../game/study/index.html#research/memory). Only your own responses are needed. Do not collect others’ personal records. You may study the supplied constructed examples without participating.

## Research question

A response can change even when encoding is over. Can a category name help retrieve an association, or does it simply narrow the plausible guesses? Before studying, predict the difference in correct proportions and describe what a null or reversed result would mean.

Tulving and Pearlstone (1966), [Availability versus accessibility of information in memory for words](https://www.sciencedirect.com/science/article/abs/pii/S0022537166800488), compared immediate recall with or without category names after studying categorized lists. The publisher abstract describes a benefit varying with list design. This original exercise uses arbitrary paired prompts, optional delay and within-list assignments. It cannot replicate the published manipulation or identify storage separately from guessing.

## Assignment and scoring

Study positions 1 and 2 form block 1, positions 3 and 4 form block 2 and so on. A fair bit per block assigns the hint to one position. A separately shuffled test order uses rejection sampling to avoid modulo bias. Both the assignment and order are saved before the first response. Half the items receive a category in addition to the original prompt. A response matches if its trimmed lowercase text equals the single target. Spelling, language, typing and prior familiarity can affect the result. A blank response scores zero.

For each of the six blocks record +1 if only the hinted word is correct, −1 if only the plain word is correct and 0 if they agree. The mean gives the hinted minus plain difference in proportions. If the block values are +1, +1, +1, −1, 0, 0, the difference is 2/6. Under the sharp null that the entire assignment has no effect, hold responses and order fixed. Each discordant pair contributes a fair sign. Of 16 patterns across the four discordant blocks, six balance exactly. The remaining ten are at least as extreme as observed. The two tied blocks multiply numerator and denominator by four, giving 40/64. Ties at the observed magnitude count. The example is invented.

The [browser code](../game/study/cue-study.js) enumerates all allocations and exports the observed scores, assignments and timing. [Reference checks](../agents/cue-study.mjs) use a binomial count of discordant signs for every binary score vector. [Browser checks](../agents/cue-browser.mjs) supply constructed responses, interrupt study and test, check the requested delay and compare the exported result with a known extreme pattern.

## Review criteria

Require a reader to reconstruct the mean and one tail count, identify the unit of assignment, challenge guessing and carryover, describe interruptions and distinguish an individual contrast from a population estimate. Complete separation in this exercise gives a two-sided p of 2/64. A statistically unusual pattern is insufficient for attributing the mechanism. A stronger study would include unstudied prompts with the same categories, counterbalance items across new participants and evaluate predictions on people excluded from fitting. A study involving other people requires appropriate approval, privacy safeguards and consent.

Study acknowledgments and answer times use the local clock. Reopening a study item can change exposure. One run per notebook limits repeat familiarity. The export includes the learner’s forecast and may contain sensitive text. Peer discussion should use a redacted copy. The app discards the typed test strings, so alternate spellings cannot be rescored later.

## Evidence still needed

The [Francis and Najera paired-associate data release](https://data.mendeley.com/datasets/wbwsk44pwb/1) describes different cue directions, language backgrounds and associative recognition. Its license is CC BY-NC 3.0. The public listing was available, but the workbook download returned HTTP 403 on 18 December 2026. No underlying rows were reviewed, no values were used, and no source file was included. A frozen, appropriately licensed dataset with repeated people, items and changed cues is still required for the proposed external validation.
