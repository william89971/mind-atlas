# One withheld condition in visual search

Use [the offline library](../game/study/index.html#downloads) to open [the visual search exercise](../game/packs/psychophysics.json). First study [conditional rates](../game/study/index.html#reading/rates), [criterion](../game/study/index.html#reading/criterion) and [sampling](../game/study/index.html#reading/sampling). Use [least squares](../game/study/index.html#reading/fit) for the second forecast and [paired uncertainty](../game/study/index.html#reading/paired) for the audit. The worked comparison below reveals the reserved result.

## Source record · visual-search-2014

Doug J. K. Barrett and Oliver Zobay, *Attentional Control via Parallel Target-Templates in Dual-Target Search*, PLOS ONE 9(1), e86848 (2014). Read [Method and Table 2](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0086848#pone-0086848-t002) to check what the cue specifies. [The publisher’s correction](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0094894) records republication on March 18, 2014. The 16 numerical summaries in Table 2 of [corrected File S2](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0094894.s002), page 5, agree with the current article XML. Keep the small reversal in single-target accuracy at the last size, even though the prose describes an overall decline.

- © 2014 Barrett and Zobay. The publisher’s current copyright statement and XML link to [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), allowing adaptation and offline redistribution with attribution. We transposed the published means and standard deviations to one row per condition, changed labels and moved the last dual-target summary into the answer. The two classroom forecasts, calculations and questions are original. The paper compares other models using more detailed data.
- Fourteen Leicester undergraduates participated in all conditions. The authors report ethics approval and written consent. Each trial asked whether an array contained a target. One or two orientations could qualify. A target-present array contained just one target. The design balanced presence and absence. The two visual cue elements could show the same or different orientations.
- The pack contains published group summaries only. No individual, trial or session records were needed. Preserve rounding. Do not turn these values into supposed exact counts or infer individual decisions. The paper’s observer-level analyses cannot be reproduced from these summaries.
- Online materials were available without login during the development check. The exercise works from its local JSON after download. No scripts, figures or supplementary files are bundled. Development source check by Codex on 2026-12-18 UTC. Independent academic review and learner testing remain open. Recheck the correction record, license and table before replacing the fixture.

## Forecast before inspecting the last cell

Let S be single-target accuracy and D dual-target accuracy for one display size. Imagine the response process sometimes falls back on a fair coin. With probability q it guesses and otherwise performs at S. This gives D = (1 − q)S + q/2. When S approaches .5, guessing sacrifices less. A constant subtraction predicts the same loss even close to chance and could become implausible outside the fitted range.

The following example fits equally weighted, squared deviations of the printed dual means. The classroom split reserves the dual mean and SD at size 16. The single mean at 16 is a supplied predictor. Making both forecasts from data at smaller sizes alone would be a different problem.

| Rectangles | S | D | x = S − .5 | y = S − D | xy | x² |
| --- | --- | --- | --- | --- | --- | --- |
| 4 | .90 | .81 | .40 | .09 | .0360 | .1600 |
| 8 | .82 | .72 | .32 | .10 | .0320 | .1024 |
| 12 | .77 | .69 | .27 | .08 | .0216 | .0729 |

For a fixed loss c, the sum of squared residuals equals the sum of squared deviations about the mean loss plus 3(c − mean loss)². Hence c = .09. The mixture minimizes Σ(y − qx)². Expanding gives Σy² − 2qΣxy + q²Σx². Positive Σx² makes the stationary point a minimum. Here q = .0896/.3353 ≈ .2672 lies inside [0, 1]. In other cases check the endpoints. If every S equals .5 the data cannot identify q.

With S = .78 the constant forecast is .6900 and the mixture forecast .7052. Against .67, the absolute errors are .0200 and .0352. State this narrow comparison before examining other splits. Withholding size 12 instead gives .6700 and .6917 against .69, favoring the mixture. Rotating through all four omissions gives mean absolute errors .01333 and .02228. These are retrospective calculations on rounded aggregates. All splits reuse the same people and share training conditions. Neither the four errors nor the eight cell means constitute independent replication. Error in measured S also enters y, so an estimated q cannot be taken as a measured lapse frequency.

## What uncertainty survives aggregation?

Assume independent, identically distributed observers. For their mean single accuracy at size 16 the estimated standard error is .10/√14 ≈ .0267. The number of observers sets the divisor. Repeated trials help estimate each person’s score. They do not supply additional independent people. [Stanford CS109, sampling, slide 12](https://web.stanford.edu/class/archive/cs/cs109/cs109.1202/lectures/19_sampling.pdf#page=12) gives the independent mean variance. The variance identity does not require normal scores.

For loss, expand the square of the difference of the two centered scores. With paired correlation r across people this gives an estimated standard error of √((.10² + .11² − 2r × .10 × .11)/14). Letting r vary from −1 to 1 gives algebraic outer bounds .00267 to .05612 at the reported precision. Some correlations might be infeasible for bounded scores. A single paired standard error requires additional information. Even that error would omit uncertainty from fitting both models on the same people. To estimate forecast uncertainty in a new study, resample entire independent observers with their full score vectors, refit the rules in each replicate, and retain a separately recruited cohort for a final evaluation.

## A sensitivity claim to challenge

[David Heeger’s criterion diagrams](https://www.cns.nyu.edu/~david/handouts/sdt/sdt.html) show how moving one threshold changes both the hit and false-alarm rates. For a hypothetical observer with balanced trials, accuracy A = (1 + H − F)/2 fixes a difference. Under unit-variance Gaussian evidence distributions with means ±d′/2, the inverse standard normal function z yields d′ = z(H) − z(F) and criterion c = −(z(H) + z(F))/2 measured from their midpoint.

| Constructed case | H | F | A | d′ | c |
| --- | --- | --- | --- | --- | --- |
| Baseline | .78 | .22 | .78 | 1.5444 | 0 |
| Smaller separation | .67 | .33 | .67 | .8798 | 0 |
| Higher threshold | .37038 | .03038 | .67 | 1.5444 | 1.1030 |

The last two accounts agree on accuracy while predicting opposite changes in false alarms. These pairs illustrate non-identification. They are neither observed rates nor estimates of mean individual d′. A strong answer specifies which prediction would fail, preserves present and absent denominators, varies the decision costs across counterbalanced blocks and examines within-person operating points on new observers. Require a challenge to the equal-variance assumption and a discussion of heterogeneous strategies before generalizing. Use simulated designs for practice. Any new human research requires appropriate approval and consent.

## Reproduction

Run `node agents/psychophysics.mjs` offline. It compares the activity with a transcription of the published wide table, checks the training split, optimizes the mixture numerically, rotates the withheld size, checks the paired bounds and integrates the Gaussian density directly for the counterexample. For a fresh publication check, download the [PLOS manuscript XML](https://journals.plos.org/plosone/article/file?id=10.1371/journal.pone.0086848&type=manuscript) separately and run `node agents/psychophysics.mjs --source /path/to/article.xml`. The optional check expects the current table layout. Inspect any source change against the corrected publication before revising the fixture.
