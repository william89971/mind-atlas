# Specialization evidence · Microeconomics and Mathematics

The [two teaching sequences](../game/study/advanced-a.js) use invented decisions and measurements. Each builds on existing lessons, offers a worked example and a hint, and asks for a new answer before showing the comparison. A reader must judge reasoning, assumptions, projects and defenses. Internal author checks were performed on 18 December 2026 using the workspace clock. No independent academic review or learning outcomes are claimed.

## Microeconomics

The first three stages cover utility ranking, feasible bundles, corner cases, ties and compensated demand. The second three cover shutdown versus exit, strategic quantity choice and the interaction between damage and market power. The household exercises assume divisible goods, positive prices and stated preferences. Course projects treat tax revenue as a transfer and assume constant costs and harm, no other distortions and equal welfare weights.

For the river exercise, untaxed competitive and joint strategic outputs are 30 and 20. The efficient output is (60 − h)/2. With low harm of 10 the efficient quantity is 25, requiring a subsidy of 15 under two-firm quantity choice. With high harm of 30 the efficient quantity is 15, requiring a tax of 15. Replacing the unknown harm by its mean is justified only for the specified linear damage and expected-surplus objective. A regulator changing the loss criterion or discounting transfers should reconsider the recommendation.

| Harm | Strategic tax | Output | Tax revenue | Total gains after harm |
| --- | --- | --- | --- | --- |
| 10 | 0 | 20 | 0 | 600 |
| 10 | 10 | 50/3 | 500/3 | 5000/9 |
| 10 | −15 | 25 | −375 | 625 |
| 30 | 0 | 20 | 0 | 200 |
| 30 | 30 | 10 | 300 | 200 |
| 30 | 15 | 15 | 225 | 225 |

Evidence still needed includes independent transfer to nonlinear schedules, empirical identification of demand and costs, intermediate labor or product markets, uncertainty about strategic conduct and feedback on the distributional argument. The work covers one sequence within the school.

## Mathematics and statistics

Stages link a two-sided slope proof to multivariable composition, a saddle counterexample, constrained optimization, covariance and paired resampling. The proof must produce a distance that works for every step in the specified range. In the sensor example the criterion is variance of an unbiased estimate. Changing calibration or the admissible weights can change the optimum.

For the portfolio, sample variances are 2 and 2.4 with covariance .4. The minimizing weight on X is 5/9, giving sample variance 58/45 versus 1.3 for equal weights. The six paired records have differences occurring with multiplicities two, two, one and one. Of the 46,656 ordered paired resamples, 2 × 2⁶ + 2 = 130 give exactly constant differences. The fallback uses equal weights when the sample variance of differences is within 10⁻¹² of zero. The exact resampling distribution variances are approximately .179012346 for fixed weights and .261699819 after refitting. Both have mean ten. The refitted result is specific to the supplied empirical distribution.

Still open are proof assessment on unfamiliar functions, checking multivariable regularity conditions, treatment of dependent specimens, calibration error and an external dataset. The exact finite bootstrap is a classroom illustration. Enumerating nⁿ resamples becomes impractical rapidly.

## Verification and source record

Run `node agents/advanced-a.mjs` with Node 24. The [reference checks](../agents/advanced-a.mjs) compare all nine numerical keys and exercise selected invariants of the three proof or argument tasks. They use utility and cost grids, unilateral deviations, integrated welfare, a centered difference, covariance products and complete paired resampling. A finite grid tests the cases supplied. The analytical arguments establish the continuous optima under their assumptions. The script does not assess student explanations.

- [MIT 14.01 problem sets](https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/lists/problem-sets/) · Inspected the assignment PDFs for set 1 problem 3, set 3 problem 3 and set 5 problem 3. The movement from budget choice to aggregate supply and strategic deviations informed the sequence. The numeric cases were written separately.
- [Jonathan Gruber, Lecture 24](https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/resources/lec-24-externalities/) · Checked the linked transcript on corrective taxation and marginal damage in a steel example. The specialization asks how to revise the result under quantity competition. Playback and caption quality were not tested.
- [MIT 18.02SC Part B](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/2.-partial-derivatives/part-b-chain-rule-gradient-and-directional-derivatives/) and [Part C](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/2.-partial-derivatives/part-c-lagrange-multipliers-and-constrained-differentials/) · Verified the session map and topics for sessions 32–36 and 39–40. The local worked cases and proofs are original. No video completion claim.
- [Chris Piech, Correlation](https://chrispiech.github.io/probabilityForComputerScientists/en/part3/correlation/) and [Computational and Inferential Thinking §13.2](https://inferentialthinking.com/chapters/13/2/bootstrap/index.html) · Checked covariance identities and the empirical resampling procedure. The exercise changes the sampling unit to a paired specimen.
- [SciPy minimize](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.minimize.html) and [SLSQP implementation](https://github.com/scipy/scipy/blob/main/scipy/optimize/_slsqp_py.py) · Inspected the solver interface as a possible follow-up comparison. Exact low-dimensional cases allow a transparent analytic solution and finite numerical checks without a new numerical dependency. The moving branch is unsuitable as a fixed benchmark. No external solver code is bundled or executed.

The online links are optional references. Local tasks, hints and solutions require no network call. No third-party recording, exercise text, library or dataset was incorporated into these two modules.
