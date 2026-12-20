# Evaluating learning in Mind Atlas

This is a proposed protocol. No learner outcomes have been collected or independently verified. No analytics, remote notebook reading or research enrollment is part of the app.

## Evidence and design choices

- [Roediger and Karpicke, 2006](https://doi.org/10.1111/j.1467-9280.2006.01693.x) report different rankings of restudy and retrieval at short and long delays for prose. [Cepeda et al., 2006](https://doi.org/10.1037/0033-2909.132.3.354) synthesize distributed verbal practice. Their designs motivate distinct practice and delayed checks. Neither establishes our particular schedule.
- [Dunlosky et al., 2013](https://doi.org/10.1177/1529100612453266) review learning techniques with different levels of support and boundary conditions. Generating predictions, alternating disciplines, explaining a rival and revealing worked rules in stages are design hypotheses here. Test each against a reasonable alternative. Evaluate whether the extra prompts help inexperienced learners or impose unnecessary load.
- The first diagnostic per topic is a local baseline. Exposure beforehand is unknown. An alternate context and changed numbers test near transfer. The generators repeat after 22 attempts. Learners can inspect answers. Neither self-study records nor public tests establish independent performance. A lesson calculation, its cumulative question and a generated diagnostic are distinct records.
- Confidence is a forecast about one's next response. The [binary Brier score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html) averages (forecast probability − correctness)². A learner predicting 90% on one miss incurs .81. The aggregate mixes difficulty and calibration. With enough comparable items, also inspect reliability plots with denominators. Hint use is logged per attempt on this device. Other help cannot be detected.

## Five distinct decisions

| Dimension | Required evidence | Current limit |
| --- | --- | --- |
| Software correctness | Reproducible regression suite, migrations, offline recovery, malicious or malformed inputs | Tested routes and bounded cases only |
| Mathematical correctness | Hand anchors, independent implementation, boundary behavior and sensitivity to assumptions | No formal proof or independent analyst |
| Scientific validity | Primary-source checks, methods review, competing accounts and corrected record of disagreements | Author checks only. A matching fit cannot identify a neural mechanism |
| Usability and accessibility | First-use observation, keyboard and screen reader sessions, zoom, alternative tasks and language review | Automated scans and layout checks only |
| Educational effectiveness | Held-back tests, comparative design, delayed retention, blinded scoring and replication | Unknown |

## Competency rubric for a human assessor

Use a new case unseen in the product. Record each dimension separately. Mark 0 for missing or incompatible evidence, 1 for a partially defensible answer requiring substantive prompting and 2 for a correct independent demonstration meeting the anchor. Use “unobserved” for missing opportunities. Retain the reasoning and distinguish self, peer and independent review. Do not sum the marks into a credential.

| Dimension | Anchor for independent demonstration |
| --- | --- |
| Recognition | Distinguish savings from a recall probability and identify an invalid interpretation. |
| Recall | Reconstruct the measure without options and explain a negative value. |
| Mechanism | Derive the recurrence under reversal and predict an intervention before seeing outcomes. |
| Quantitative computation | Fit a new series, document held-out error and reproduce a result in code, including a failing edge case. |
| Appraisal | Identify the randomization unit, a threat to inference and a design that could resolve it. |
| Synthesis | Relate a behavioral contrast to an algorithm and two candidate implementations, then discuss context or language. |
| Independent inquiry | Commit a novel comparison, document a deviation, share reproducible artifacts, address criticism and narrow the claim. |

## Prospective pilot

1. Obtain ethics and privacy review before recruitment. Provide accessible consent, separate anonymous participant IDs, withdrawal rules and a fixed deletion date. Never request a whole notebook for scoring. Restrict to volunteered artifacts stripped of personal data. Offer optional feedback on confusion, workload, exclusion and reasons for stopping.
2. Before examining outcomes, preregister the population, prior-knowledge strata, accommodations, form assignment, analysis code, missing-data treatment and stopping rule. Specify one primary outcome, the blinded quantitative transfer rubric at day 28. Agree on a smallest worthwhile difference with educators. Power the design by simulation over plausible variances and attrition, documenting the input assumptions. No arbitrary sample-size target.
3. Compare randomized learners using Mind Atlas and time-matched active reading with the same subject matter and practice opportunity. Measure unaided baseline, immediate learning, seven-day recall and four-week transfer on counterbalanced forms. Include an unfamiliar domain, a code repair and an oral defense. Keep these outcome forms outside the public item bank. Monitor compensatory practice and contamination.
4. Blind two assessors to condition. Calibrate on separate examples, double-score a prespecified sample, report weighted agreement with uncertainty and adjudicate disagreements. Analyze assigned groups, adjust for baseline and account for repeated measures within learners. Report effect estimates, intervals, attrition, response distributions and sensitivity to missing outcomes. Treat domain comparisons as secondary. Keep null, adverse and inconclusive findings visible.
5. Report conflicts, version, protocol deviations and de-identified aggregate results with an independent reproduction. Review disproportionate barriers across backgrounds before expanding. Reject an efficacy claim if the evidence is weak, unreplicated or applies only to the practiced forms.
