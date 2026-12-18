# Review of diagnostic calculations

18 December 2026 · Study program 1.8.0 · internal review by a separate AI implementation agent responsible for exam migration. The reviewer had access to the item text and keys. This review establishes neither independent human academic approval nor a measured learning outcome.

## Coverage

Read both new [contrast templates](../game/study/assessment.js) for each of 82 lessons. The [reference check](../agents/diagnostic-reference.mjs) addresses their 2,788 registered instances, including both endpoints of the integer range 3 through 19. Run `node agents/diagnostic-reference.mjs` with Node 24. The check passed with the reviewed prompts. It resolves each form by ID and tests an independently specified relationship at the stored key. Reference arithmetic uses absolute differences below 0.00000001. Learner scoring has a separate tolerance.

The checks include enumerating ordered demonstration pairs with and without replacement, counting constrained truth assignments, reconstructing a trial total from a conditional rate, checking both channels' currents sum to zero at the proposed voltage, and testing the finite difference of a quadratic about a stationary point. The simpler cases include direct arithmetic identities. The check uses the engine's published form IDs and numbers. It would not detect every mismatch between prose and the numeric parameters, nor does one invariant prove uniqueness without the stated domain. The separate [generator regression](../agents/diagnostic-regression.mjs) checks distractors, repeat handling and tolerance boundaries.

## Corrections from the reading

- **Control.** At three conflicting trials the new rule accounts for one response and the old rule for two. “How many more” suggested a positive answer where the signed difference is −1. The prompt now specifies subtraction order.
- **Monitoring and exploration.** A failed forecast did not identify the observed binary event. The revised case stipulates outcome zero and asks for a probability, selecting the nonnegative root. A nonpreferred action is now distinguished from the act of exploring, which may also choose the preferred action.
- **Gradient, stability and readout.** Recovering residuals from a weight derivative requires the stated scalar linear model. The step-size comparison now specifies one row and no intercept. An implicit offset is ruled out in the inverse readout.
- **Valuation and ions.** The monetary utility scale is specified as u(m) = m. The membrane-balance calculation now limits the model to the indicated passive channels.
- **Sampling and causal preemption.** Each original row occurs nine times in the duplicated sample, leaving the mean unchanged in every resample. The route-removal case now specifies that the primary route succeeds and the backup is the sole alternative.

The reviewer raised these issues before release and inspected the revised wording. The underlying numerical keys were consistent with the intended assumptions. During review the declared-help checkbox could also lose its state on interruption, even though reopening a question made it practice. The revised single and mixed forms store the declaration in the draft. The answer label now gives the strict absolute tolerance of 0.00051. See the [browser check](../agents/diagnostic-browser.mjs) for the interrupted declaration test.

## Historical ambiguities

The [baseline diagnostic](handoff/baseline-evidence.json) reports these coincidences. Each contrast below concerns two reasoning methods yielding one number. A correct value alone cannot identify the method.

| Lesson | Original indexes | Requested operation | Alternative operation |
|---|---|---|---|
| rates | 3, 14 | Hits per target = 16/20 | Hits per flag = 16/(16+4) |
| bayes | 5, 16 | Hits per flag = 15/(15+5) | Hits per target = 15/20 |
| savings | 8, 19 | Time saved relative to initial time = (20−10)/20 | Time still needed relative to initial time = 10/20 |
| crossroads | 3, 14 | Separating fraction = (20−10)/20 | Agreement fraction = 10/20 |
| control | 8, 19 | Distinguishing trials = 20−10 | Congruent trials = 10 |
| bounds | 6, 17 | Travel time = unit distance / unit drift | Reporting the drift itself also gives 1, with different dimensions |

The reference suite imported all twelve positions with preceding synthetic responses. Each remained marked ambiguous, with no inferred misconception or delayed pass. New questions still require scrutiny of units, independence, sign conventions, sample selection and competing explanations. Multiple settings of a familiar formula can support procedural practice. Transfer to an unfamiliar investigation and interpretation of learner reasoning require separate work and review.
