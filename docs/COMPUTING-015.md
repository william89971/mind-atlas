# Scientific Python investigations added in 0.15

Open Scientific Python from the school investigations or from the research notebook. Each assignment has three editable cells, prediction and interpretation fields, an optional reference reading, and debugging and self-review prompts. The three new notebooks extend the existing path to ten assignments. Their invented inputs and seeded experiments support practice. They provide no empirical evidence or automatic mastery credit.

To prepare for disconnected work, cache the scientific runtime while connected and confirm its availability in the notebook. The examples require only the existing local CPython and NumPy pack. Their reading links are optional and need a connection. Export the notebook as JSON before replacing a worked example with an independent implementation. State the seed, input assumptions, predicted result, output and conditions that change the conclusion.

| Route after opening Study | Investigation | Transfer test |
| --- | --- | --- |
| `#compute/science/incidence` | Trace which side of a competitive market absorbs a charge, then distinguish receipts from welfare. | Compare restricted and unrestricted policies under changed pollution damage. Reconstruct surplus from transfers and individual gains. |
| `#compute/science/equilibrium` | Enumerate symmetric pure bidding policies and measure conditional regret including fair ties. | Change the type distribution and report revenue and inefficient allocations. Check with explicit branches. |
| `#compute/science/coverage` | Generate repeated measurements that share a calibration shift. Compare interval procedures across new experiments. | Reallocate a fixed reading budget across instruments. Check predicted coverage against simulation and diagnose systematic error. |

## Source notes

- [Jonathan Gruber, MIT 14.01, lecture 24](https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/resources/lec-24-externalities/) provides context for corrective pricing. The model assumes competition, constant marginal damage and equal social weights. The linear schedules, fee grid and numerical checks are original exercises.
- [Ben Polak, Yale ECON 159, lecture 24](https://oyc.yale.edu/economics/econ-159/lecture-24) discusses how the payment rule changes the incentive to shade a bid. The exercise uses an invented finite action space with independent private values and explicit ties. It makes no equilibrium uniqueness or revenue equivalence claim.
- [Adhikari, DeNero and Wagner, Computational and Inferential Thinking §13.3](https://inferentialthinking.com/chapters/13/3/confidence-intervals/index.html) motivates repeated sampling and interval interpretation. Here a fully specified normal model permits a direct calculation of coverage. The simulation does not estimate covariance from empirical data.

## Reproduction and limits

Run `node agents/computing-reference.mjs` with a local `python3` and NumPy. The test reads the actual editable cells, executes each prefix in a new namespace, and checks independent formulas. In native CPython 3.12.14 with NumPy 2.3.5 the checks passed for three market grids including the no-trade boundary, every bid for eight candidate policies under two priors, and five correlations under each of three sampling designs. The strategy reference uses rational probabilities and explicit coin outcomes.

For coverage the reference sums a covariance block and evaluates the normal integral with the error function. A five Monte Carlo standard error tolerance tests seeded regression, without promising an error bound on every new simulation. At correlation .5, seed 915 and 4,000 experiments of 12 instruments by 7 readings, naive and adjusted empirical coverage were .669 and .944. At 28 by 3 with seed 372 they were .826 and .952. At 84 by 1 with seed 614 both were .94925. These are synthetic frequencies. The exact normal law depends on the stated measurement model.

`node agents/faculty-check.mjs` passed the reading and prerequisite checks. The separate browser suite `node agents/offline-compute.cjs` now includes all three routes. It checks worker output and a plotted series in a disconnected context with the bundled runtime. Native reference results alone do not certify browser execution. The self-review prompts need independent academic review and learner testing.
