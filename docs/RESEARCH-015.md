# Source and software decisions for 0.15

Internal desk review, 18 December 2026 on the workspace clock. Official programs serve as curriculum references. No equivalence, endorsement, eligibility determination or permission to redistribute is implied. Follow the linked pages to check terms, corrections and current requirements.

## Curriculum comparisons

- [SEP on classical logic](https://plato.stanford.edu/entries/logic-classical/) — Ask for a countermodel before appealing to the plausibility of a conclusion. Later work needs proofs beyond propositional examples.
- [MIT 14.01 syllabus](https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/pages/syllabus/) — The combination of calculus, eight required problem sets and exams argues for repeated cumulative work. The economics sequence presently uses constrained choice, costs, equilibrium and policy. A full set sequence remains open.
- [SEP on deontology](https://plato.stanford.edu/entries/ethics-deontological/) — Distinguish restrictions on permissible action from ranking aggregate outcomes. Require an actual defense of refusal.
- [Yale ECON 159, lecture 2](https://oyc.yale.edu/economics/econ-159/lecture-2) — Pause before the payoff analysis and reconstruct a best response to each action. The linked lecture page includes a transcript and the YouTube presentation linked from the strategy school.
- [Scikit-learn cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) — Use grouped validation for participants. A held-out group does not automatically remove a site confound.
- [Yale ECON 159, lecture 1](https://oyc.yale.edu/economics/econ-159/lecture-1) — Start with dominance and incentives. Repeat the same example with a payoff tie before moving to mixed strategies.
- [SEP on argumentation](https://plato.stanford.edu/entries/argument/) — Separate the act of persuading from justification and assess objections in their strongest form.
- [Harvard Psychology](https://undergrad.psychology.fas.harvard.edu/requirements) — Connect the method and lab requirements to design, measurement and analysis. A simulated study cannot substitute for a supervised laboratory.
- [CDC Clear Communication Index](https://www.cdc.gov/ccindex/tool/index.html) — Use the main message, action and numbers criteria to revise risk communication and test for comprehension.
- [Princeton Economics independent work](https://economics.princeton.edu/undergraduate-program/independent-work/) — Separate preparing a research proposal from writing and defending an analysis. The current portfolio provides these stages without supervised independent work.
- [Oxford PPE](https://www.ox.ac.uk/admissions/undergraduate/courses/course-listing/philosophy-politics-and-economics) — Combine formal, empirical and normative arguments. The decision project asks when a policy should change and who bears the loss. A primary-text tutorial sequence is missing.
- [Berkeley Cognitive Science](https://cogsci.berkeley.edu/undergraduate-program/major-program/degree-requirements) — Practice statistics, calculus and programming before comparing the six disciplinary approaches. The preparation page links to the school and ASSIST. Distribution work and the admission-term rules need individual advising.

Some candidate URLs failed, including economics, social research and CMU pages returning 404 and a statistics page returning 503. No finding was drawn from an error page. See the [course audit](COMPLETION-015.md) for specific alternative sources and limits. See [the corrected visual-search table](PSYCHOPHYSICS.md) and [Python examples](COMPUTING-015.md) for reproducible exercises.

## Open-source screening

Public GitHub repository metadata was checked for references and possible reuse. The API license field is a discovery aid. An unresolved value requires a file-level review. The push date measures activity only. No new runtime library was imported through this screening. Existing runtimes remain subject to their bundled licenses and checksums. Review the exact revision, transitive dependencies, security record, permissions, accessibility, offline cost and license compatibility before adopting any candidate.

| Project | Reported license | Latest push observed | Relevance and decision |
| --- | --- | --- | --- |
| [NeuromatchAcademy/course-content](https://github.com/NeuromatchAcademy/course-content) | CC-BY-4.0 | 2026-11-12 | Sequence modeling tutorials. Link to original teaching and verify individual assets. |
| [jspsych/jsPsych](https://github.com/jspsych/jsPsych) | MIT | 2026-12-14 | Experimental timing. Keep the existing local trials pending device validation. |
| [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) | MIT | 2026-12-18 | Preserve the separate Field Station and rerun campaign recovery. |
| [brian-team/brian2](https://github.com/brian-team/brian2) | Unresolved | 2026-12-18 | Compare integration conventions before any neural simulation port. |
| [psychopy/psychopy](https://github.com/psychopy/psychopy) | GPL-3.0 | 2026-12-18 | Timing reference. Native runtime exceeds the current browser scope. |
| [pyodide/pyodide](https://github.com/pyodide/pyodide) | MPL-2.0 | 2026-12-18 | Retain the existing isolated WebAssembly runtime. |
| [numpy/numpy](https://github.com/numpy/numpy) | Unresolved | 2026-12-18 | Retain pinned numerical operations. Check the bundled distribution notices. |
| [jupyterlite/jupyterlite](https://github.com/jupyterlite/jupyterlite) | BSD-3-Clause | 2026-12-15 | Compare notebook reproducibility against the smaller existing cell system. |
| [scipy/scipy](https://github.com/scipy/scipy) | BSD-3-Clause | 2026-12-18 | Consider additional statistical references off-device before adding binary cost. |
| [sympy/sympy](https://github.com/sympy/sympy) | Unresolved | 2026-12-17 | Explore symbolic checks for derivatives. Avoid a second implicit grading system. |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | BSD-3-Clause | 2026-12-18 | Compare participant-level splits. Keep the current transparent calculations. |
| [matplotlib/matplotlib](https://github.com/matplotlib/matplotlib) | Unresolved | 2026-12-18 | Consider plot idioms. Existing text readouts remain required. |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | Unresolved | 2026-12-18 | Use as a reference for numerical gradient comparisons. Avoid a large runtime. |
| [tensorflow/tfjs](https://github.com/tensorflow/tfjs) | Apache-2.0 | 2026-12-16 | Consider browser inference only after measuring device and download cost. |
| [Farama-Foundation/Gymnasium](https://github.com/Farama-Foundation/Gymnasium) | MIT | 2026-12-18 | Compare repeatable agent interfaces. No new execution environment. |
| [mesa/mesa](https://github.com/mesa/mesa) | Apache-2.0 | 2026-12-18 | Review agent simulation schedules and reproducible seeding. |
| [google-deepmind/open_spiel](https://github.com/google-deepmind/open_spiel) | Apache-2.0 | 2026-12-17 | Compare extensive game representations before adding sequential play. |
| [drvinceknight/Nashpy](https://github.com/drvinceknight/Nashpy) | MIT | 2026-11-24 | Check degeneracy and best-response examples by enumeration. |
| [QuantEcon/QuantEcon.py](https://github.com/QuantEcon/QuantEcon.py) | MIT | 2026-12-16 | Compare economic models and derivations before selecting a subset. |
| [networkx/networkx](https://github.com/networkx/networkx) | Unresolved | 2026-12-18 | Consider graph algorithms and disconnected-case checks. |
| [OpenLogicProject/OpenLogic](https://github.com/OpenLogicProject/OpenLogic) | CC-BY-4.0 | 2026-12-04 | Review deduction exercises with explicit attribution before adaptation. |
| [nltk/nltk](https://github.com/nltk/nltk) | Apache-2.0 | 2026-12-07 | Check tokenizer assumptions. Corpora require separate rights reviews. |
| [3b1b/manim](https://github.com/3b1b/manim) | MIT | 2026-09-09 | Consider graphical explanations with text alternatives. No video dependency. |
| [phetsims](https://github.com/phetsims) | Unresolved | Unknown | Organization directory only. Select a particular simulation and check its terms first. |
| [d3/d3](https://github.com/d3/d3) | ISC | 2026-12-12 | Review direct manipulation patterns. Keep controls usable by keyboard. |
| [microsoft/playwright](https://github.com/microsoft/playwright) | Apache-2.0 | 2026-12-18 | Retain the pinned test-only runner across three engines. |
