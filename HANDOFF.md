# Mind Atlas implementation handoff

**Target GitHub repository — [william89971/mind-atlas](https://github.com/william89971/mind-atlas)**

Start on [codex/mind-atlas-university](https://github.com/william89971/mind-atlas/tree/codex/mind-atlas-university) or a descendant that includes this handoff. The original main commit 91d8d9b lacks the Academy. Check the actual Git history, branch, working tree and [continuation record](docs/handoff/continuation.json) before editing. Preserve local changes and later work. No external handoff archive is needed.

I authorize you to implement the Open University of Mind, Intelligence and Society. Begin with the existing application. I have already approved the implementation plan, all six defaults and all 14 refinements. Start coding and testing in this session. Do not return another planning document or ask me to approve routine implementation decisions.

This is a handoff to a fresh coding conversation. No previous chat history is needed. Read this document in full, including both appendices. If a tool truncates the file, read it in sections. The refinements below govern the approved plan. The original master directive defines the full academic scope. The “pending” wording at the end of the historical plan is superseded by my approval here.

Support independent preparation for transfer into UC Berkeley cognitive science. Design for anyone, including a complete beginner. Keep core instruction accessible without an account, payment or external AI service. Maintain the distinction between independent education, university credit and measured learning outcomes.

## Six approved decisions

1. Keep focused courses and combine them into increasingly comprehensive academic sequences. Keep the original learning objectives intact.
2. Deliver verified improvements in stages, prioritizing all 21 original courses. Continue through subsequent milestones.
3. Keep a guided investigation as the first Academy experience, with access to the school catalog, Berkeley preparation and Field Station.
4. Make Human Decision-Making the first end-to-end interdisciplinary integration test. All seven programs stay in scope.
5. Preserve the existing offline core. Provide optional downloadable academic packs and a download-everything option.
6. Retain authored offline mentorship. Investigate optional grounded assistance separately. No mandatory generative AI integration.

## My 14 implementation refinements

1. Complete all 21 original courses under the established academic completion contract. Reaudit the two courses currently meeting bounded internal acceptance criteria and resolve the deficiencies in the remaining 19. Do not allow expansion into new disciplines to displace this requirement.
2. Establish explicit academic completion criteria for every newly added school. Develop a comprehensive curriculum matrix mapping every major subject in the original master directive to its instructional content, prerequisites, worked examples, independent assignments, assessments, academic references and verification status.
3. Ensure that every academic school eventually supports a coherent progression from beginner foundations through intermediate and advanced instruction. Do not classify a school as complete because it contains one introductory course or a single interdisciplinary pathway.
4. Build a university-inspired shared core curriculum in mathematics, statistics, logic, programming, scientific methodology, critical reasoning and academic communication. These foundations should prepare learners for advanced study across all eight schools.
5. Develop substantial independent academic assignments appropriate to each discipline, including mathematical proofs, economic analysis, strategic reasoning, scientific experiments, computational projects, philosophical essays, argument construction, negotiation exercises and research reports.
6. Ensure that academic completeness reflects genuine instructional depth. Do not confuse competency mapping, functioning pages, passing software tests or large content counts with a comprehensive education.
7. Integrate specific high-quality lectures, YouTube videos, textbook chapters, scientific illustrations, interactive explanations and primary research directly into appropriate learning sequences. Continue actively researching credible academic websites and open-source GitHub repositories throughout development.
8. Support both interdisciplinary education and individual academic specialization. A learner should be able to pursue comprehensive study in economics, psychology, computer science, mathematics or another school while benefiting from shared foundations and interdisciplinary connections.
9. Preserve the established teaching philosophy throughout the actual implementation. Combine direct instruction, Socratic questioning, mastery learning, experiential learning, cognitive apprenticeship, constructivist instruction, scientific inquiry and productive intellectual difficulty.
10. Preserve and extend the editorial educational design. Make the expanded institution visually coherent, intuitive, welcoming and academically sophisticated. Prioritize the learning material rather than decorative dashboards.
11. Thoroughly verify the academic registry, storage migrations, historical learner records, offline expansion packs, computational environments and original Field Station before accepting consequential architectural changes.
12. Continue autonomously through every implementation milestone. Completing an individual course, a flagship pathway or a working preliminary release is not sufficient reason to stop. Reevaluate outstanding requirements and continue implementing them wherever responsibly possible.
13. Maintain a persistent, machine-readable completion register and execution record so that work can resume without losing context if additional development sessions become necessary. Record actual acceptance evidence, unresolved requirements and next actions.
14. Before concluding, conduct a requirement-by-requirement audit against the original master directive. Resolve remaining consequential deficiencies wherever feasible. Distinguish genuinely completed academic resources from partially implemented or planned resources.

Use the full extent of your available reasoning, research, development and verification capabilities. Where independent implementation and review processes are available, use them to accelerate development without compromising consistency or quality.

Do not return another planning document unless a consequential blocker genuinely requires my decision.

Proceed with implementation, testing, academic review, refinement and successive completion audits.

The objective is not merely to deliver another impressive release. It is to complete the original cognitive science curriculum and establish comprehensive, academically rigorous education across all eight schools.

Build the institution.

## Source of truth and immediate startup

- GitHub remote — https://github.com/william89971/mind-atlas.git
- Release commit — `7157a7ef61eda57b88edcd0989dc8c7d3876b861`. All 181 files in the 0.14.0 release are tracked. The next commit adds the handoff, diagnostics and [19 reference screenshots](docs/handoff/screens).
- Read [AGENTS.md](AGENTS.md), [current status](docs/PROJECT_STATUS.md), [course decisions](docs/COMPLETION-014.md), [educational standards](docs/EDUCATIONAL_STANDARDS.md), [teaching philosophy](docs/TEACHING_PHILOSOPHY.md), [quality requirements](docs/QUALITY_STANDARDS.md) and [engineering guide](docs/DEVELOPMENT.md). Follow their references for curriculum, sources, design and verification.
- At handoff, university expansion and D1–D3 repairs remain open. The evidence below describes the original release. Verify subsequent work before repeating any step.

On the original handoff checkout, run these from the repository root with Node 24 and Python 3.

```sh
git status --short --branch
sha256sum -c docs/handoff/SHA256SUMS
npm test
python3 agents/solutions-014.py
node docs/handoff/check-baseline.mjs .
```

The hash and diagnostic checks are historical. After changes, use the following commands with the release commit available in Git history. They also recreate the upgrade fixture without changing your checkout.

```sh
tmp=$(mktemp -d)
git archive 7157a7ef61eda57b88edcd0989dc8c7d3876b861 | tar -x -C "$tmp"
node docs/handoff/check-baseline.mjs "$tmp"
cut -c67- docs/handoff/SHA256SUMS > "$tmp/files"
python3 "$tmp/agents/source-archive.py" "$tmp/mind-atlas-study-0.14.0.zip" --files "$tmp/files"
```

The original ZIP has SHA-256 `594fbca132b434b56137f2e163dc073800a0d071f654bb66da30aad014d3a43d`. Keep the original evidence fixed. Add regression tests for the corrected behavior alongside the application's existing tests.

## Three reproduced defects to fix before expanding the curriculum

The 0.14.0 Node suite passes despite these findings. Reproduce them on an untouched copy first. Read [baseline-evidence.json](docs/handoff/baseline-evidence.json) for the complete list of courses, prompt counts and the exact conflicting items. The supplied script characterizes the old behavior and asserts that it exists. Keep that as historical evidence. Write separate permanent regression tests asserting the corrected behavior. Never use a real learner’s saved state as a test fixture.

### D1 · Historical backups can be rejected after course expansion

**Priority — protect records before editing course structure.** In game/study/core.js, historical exams are validated against the current course unit count or milestone task count. A valid synthetic backup with a historical exam was accepted for each course. After simulating one extra unit in memory, the same backup failed validation for all 21 courses. This demonstrates an incompatibility under curriculum change. It does not establish that anyone has already lost data. Reordering questions without changing length also needs testing because positional answers could acquire different meanings.

- Freeze the historic exam and diagnostic definitions, including IDs, ordering, assessment versions and scoring meaning, before editing them. Associate new attempts with stable form and item identifiers. Avoid reconstructing old grades from today's curriculum.
- Give old records an explicit migration path. Preserve original answers, timestamps, conditions, writing, confidence, assistance, code, research records and lab settings. Preserve unresolved evidence with a transparent status if its meaning cannot be recovered. Do not silently discard or award credit.
- Verify valid imports and round trips across additions, reorderings, revisions and retirements. Test malformed backups, interrupted migration, unavailable storage, version rollback and mixed old/new records. Failed imports must leave the original untouched.
- Study uses `mind-atlas-study-v1`, save schema 2, program 1.7.0 at baseline. Check legacy schema 1 and all supported schema 2 versions. The Game-Anything campaign has separate keys including `mind-atlas-field-campaign-v2`. Preserve them.

### D2 · All 82 lesson diagnostics exhaust their prompt pool

In game/study/assessment.js, the original diagnostic generator uses an 11-value numeric cycle and alternates one Boolean. For every lesson, prompts 22–43 repeat prompts 0–21 exactly. Of 82 lessons, 34 have just 11 distinct prompts and 48 have 22 in a 44-attempt sample. The existing repeat guard is useful. With the bank exhausted, a learner cannot produce fresh diagnostic evidence from this sequence.

- Preserve legacy item reconstruction and repeated-item safeguards. Introduce versioned families with genuinely different contexts, inference directions, assumptions and transfer tasks. Changing only a number or noun cannot establish broad transfer.
- Track previous exposure, substantial assistance, elapsed time, available fresh forms and the distinction between practice and independent evidence. Preserve the seven-day delayed defense rule unless a documented replacement passes review.
- Exercise all 82 lessons beyond the old 22-attempt cycle. Require a fresh valid assessment opportunity beyond that boundary. Test repeated, assisted, interrupted and delayed attempts. If reviewed material runs out, explicitly offer practice and a fresh human-review assignment without inflating mastery.

### D3 · Correct answers coincide with misconception answers

The baseline has 12 conflicting diagnostic instances across six lessons among 1,804 generated cases covering indexes 0–21. The correct number equals the number associated with a suspected misconception. These are diagnostic interpretation collisions. They do not necessarily indicate an incorrect mathematical key. The existing ambiguity guard should be preserved for historical records.

| Lesson ID | Zero-based indexes | Shared value |
| --- | --- | --- |
| rates | 3, 14 | 0.8 |
| bayes | 5, 16 | 0.75 |
| savings | 8, 19 | 0.5 |
| crossroads | 3, 14 | 0.5 |
| control | 8, 19 | 10 |
| bounds | 6, 17 | 1 |

- Independently derive the correct answer and each intended error. Select diagnostic cases with distinguishable responses or explicitly assess the reasoning when values must coincide. Never infer a misconception from a correct value.
- Check finite results, domains, units, rounding and non-overlapping tolerance ranges. The old per-answer absolute tolerance is .00051 and the ambiguity guard checks distances below .00102. Test both sides of tolerance boundaries. Audit all generators, including the six known cases. Preserve historical ambiguity without retroactive penalties.

## Execution safeguards and evidence

- Start with the three fixes and the original-course audit. Build shared prerequisite instruction where needed to unblock completion. Implement program-wide work in the approved sequence. Give new schools explicit coverage criteria spanning foundational, intermediate, advanced and independent work. An introductory course or one flagship pathway is insufficient.
- At baseline, the internal design gate was met only for Introduction to Cognitive Science and Change, Rates & Accumulation. Reaudit both. All 19 other courses remain partial. The review was internal. There is no claim of independent peer review, credit or demonstrated learning outcomes.
- The existing architecture already supplements local prerequisites with Campus.needs. Preserve that information while unifying the graph. The current validator assumes a lab, a code exercise and three numeric tasks per lesson. Replace forced activity types with discipline-appropriate ones. Preserve stable routes, old form meanings and offline help. Keep the existing worker installation and upgrade protections until replacements have verified parity.
- Maintain a machine-readable completion register and execution log inside the repository. Give each requirement, competency and assessment a stable ID. Link required prerequisites, substantive instruction, examples, investigations, independent assignments, sources, rubrics, tests and dated evidence. Keep implementation, technical verification, internal scientific review, independent review and learner outcomes separate. A missing gate keeps the item partial.
- Keep a current phase, accepted work, flaws, dependencies, verification commands and results, unresolved IDs and next concrete action after each checkpoint. Track all 38 master-directive sections and these 14 refinements. Record failures and corrections. Independent agent review counts as internal QA.
- The prior Field Station reload failure was reproduced with a missing research script and a guarded retry was implemented in 0.14.0. The original interruption remains unconfirmed. Keep and rerun the existing campaign and injected-failure tests. Treat this separately from the three open defects above.

From the editable repository, these are the baseline verification commands. Inspect current dependencies and environment first. Preserve working installations. Add Firefox coverage where supported and run new migration, offline pack and academic checks as they are developed.

```sh
npm test
npm ci --ignore-scripts
npx playwright install --with-deps chromium webkit firefox
npm run test:studio
npm run test:offline
npm run test:workshops
npm run test:paths
npm run test:inquiry
npm run test:courses
python3 agents/solutions-014.py
export ATLAS_CHROMIUM="$(node -p 'require("playwright").chromium.executablePath()')"
npm run test:field
```

For the next release, adapt the upgrade fixture to start from the untouched 0.14.0 archive. The existing upgrade-014 fixture expects 0.13.0 as input. The source is a static web app. Serve game/ using a suitable local HTTP preview port, for example `python3 -m http.server 3000 --directory game`. The root should open the Academy. Preserve `/?field` and the existing study fragments. Verify the actual served application and supply the new live preview address when available.

Deliver reproducible source, clean-extraction verification, screenshots, academic and technical evidence and a candid list of outstanding requirements. Keep all work local unless separately authorized to publish. Continue through all feasible work within the active session. If a real limitation interrupts execution, leave precise resumption instructions and evidence. Do not claim background work or future results.

The two appendices preserve the supplied academic scope and implementation requirements. Personal background has been generalized for publication. The approved plan comes first. The master directive follows for complete disciplinary coverage and the final requirement-by-requirement audit.

---

## Appendix A — Approved implementation plan in full

# Mind Atlas — The Open University of Mind, Intelligence and Society

## 1. Mission and release strategy

Transform Mind Atlas into an interconnected, open-source academic institution supporting eight schools, rigorous independent education, scientific experimentation and computational research.

Preserve cognitive science as the intellectual foundation of the institution. Expand its connections to economics, strategic reasoning, communication, philosophy, mathematics and computer science.

**The development cycle will prioritize academic completion, instructional depth and demonstrated competence.** The proposed scale of 100 courses and 1,000 lessons remains a long-term architectural target.

Work through successive verified development milestones. Continue automatically between milestones during implementation, maintaining a recoverable working state and updating the execution record after each checkpoint.

### Verified starting point

The release commit matches all 181 files in the reproducible 0.14.0 archive. The baseline Node tests pass.

| Existing component | Current inventory |
|---|---:|
| Courses | 21 |
| Registered lessons | 82 |
| Scientific models | 45 |
| Programming exercises | 50 |
| Academic reading guides | 89 |
| Encyclopedia terms | 104 |
| Research workshops | 6 |
| Courses meeting bounded internal acceptance criteria | 2 |
| Courses requiring further completion | 19 |

These figures describe the implementation inventory. Academic completeness will be evaluated independently.

## 2. Institutional and technical architecture

### Eight interconnected schools

| School | Principal educational progression |
|---|---|
| Cognitive Science | Six original pillars, computational cognition, cognitive neuroscience and interdisciplinary research |
| Psychology | Foundations, perception, learning, development, personality, social psychology, psychometrics and clinical frameworks |
| Microeconomics | Choice, markets, consumer and producer theory, welfare, information and market design |
| Game Theory and Strategic Decision-Making | Strategic reasoning, equilibrium, sequential games, incomplete information, cooperation and mechanism design |
| Persuasion, Communication and Social Influence | Rhetoric, argument, social influence, negotiation, media literacy and ethical communication |
| Ethics and Philosophy | Logic, epistemology, metaphysics, philosophy of mind, moral theory and applied ethics |
| Mathematics and Statistics | Arithmetic through multivariable calculus, linear algebra, probability, inference, optimization and dynamical systems |
| Computer Science and AI | Programming, algorithms, computing systems, machine learning, neural networks, reinforcement learning and AI evaluation |

Retain the six cognitive science departments within the expanded institution. Cross-list relevant courses across schools using shared identifiers, prerequisites, assessments and learner evidence.

Preserve and expand the existing academic centers for research methods, mathematical reasoning, computational modeling, interdisciplinary research, assessment, the library and open educational collaboration.

### Replace architectural constraints

The current implementation requires every lesson to have a scientific model, coding exercise and exactly three numerical problems. Its original validation also assumes prerequisite ordering within individual courses.

Introduce a versioned academic registry supporting:

- Schools, departments, programs, courses, units, lessons and competencies.
- Shared competencies referenced by multiple courses.
- Explicit required prerequisites, recommended preparation and optional extensions.
- Modular instructional activities appropriate to each discipline.
- Stable assessment, laboratory, reading, assignment and research-project identifiers.
- Source provenance, review decisions, known limitations and estimated workload.

Support numerical problems, proofs, executable assignments, experiments, argument construction, source criticism, research writing and qualitative analysis through distinct activity types.

Adapt the existing curriculum into the registry without changing historical identifiers or assessment meanings. Replace positional curriculum mappings with stable references.

Validate missing prerequisites, cycles, unreachable outcomes, broken references, unsupported assessments and unprepared advanced competencies automatically.

### Preserve existing learner data

Introduce a versioned storage migration with reversible backups and transactional storage for growing research records.

- Read existing Study backups and preserve historical attempts, notes, projects and settings.
- Preserve the separate Game-Anything campaign and its storage keys.
- Retain existing URLs and provide redirects for reorganized academic routes.
- Maintain the current offline curriculum while adding downloadable academic packs and an explicit download-everything option.
- Preserve the isolated CPython, NumPy, MicroPython and JavaScript execution environments.

Establish a local version-control baseline for the existing 0.14.0 workspace before subsequent changes. Keep implementation checkpoints separate from publication and production deployment.

## 3. Academic development sequence

### Milestone A — Institutional audit and permanent standards

Reassess every original course, lesson, assessment, model, programming assignment and workshop against the twelve-point completion contract in the directive.

Construct a machine-readable competency crosswalk containing the expected performance, prerequisites, existing teaching, independent evidence, assessment validity, academic references, deficiencies and required corrections.

Update the permanent repository documentation to reflect the expanded mission while preserving the established teaching philosophy, academic standards and design principles.

Use the following initial academic benchmarks alongside continued research throughout implementation.

- [UC Berkeley Cognitive Science](https://cogsci.berkeley.edu/undergraduate-program/major-program/degree-requirements)
- [Harvard Psychology requirements](https://undergrad.psychology.fas.harvard.edu/requirements)
- [MIT Principles of Microeconomics](https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/pages/syllabus/)
- [Yale Game Theory](https://oyc.yale.edu/economics/econ-159)
- [Princeton Economics independent work](https://economics.princeton.edu/undergraduate-program/independent-work/)
- [Stanford CS109](https://web.stanford.edu/class/cs109/)
- Carnegie Mellon research-methods courses, MIT mathematics and computation courses, Oxford philosophy programs and relevant open textbooks.

Compare actual problem sets, mathematical expectations, research work and assessment requirements. Record institutional differences and limitations.

### Milestone B — Complete the original curriculum

Preserve the scope of focused specialist courses while assembling increasingly demanding course sequences.

Complete the following groups in dependency order, developing missing mathematical or programming prerequisites whenever they block progress.

| Priority | Existing courses | Principal deficiencies to resolve |
|---|---|---|
| 1 | Introduction to Cognitive Science, Change, Rates & Accumulation | Reaudit the accepted courses, strengthen transfer variants and obtain additional review evidence |
| 2 | Signal & Noise, Uncertainty & Information, Design & Causal Contrasts | Distributions, probability density, uncertainty, experimental design, dependence and causal identification |
| 3 | Neuroscience, Cognitive Psychology, Computational Intelligence, Linguistics, Philosophy of Mind, Cultural Cognition | Missing mechanisms, disciplinary theory, empirical evidence, independent investigations and cumulative assessment |
| 4 | Memory & Learning, Representations & Optimization, Neural Dynamics & Plasticity, Time, Noise & Choice | Model identification, calculus, matrix theory, dynamics and empirical comparison |
| 5 | Networks & Collective Judgment, Grammar & Dynamic Programming, Reasons Under Risk | Proof, recurrence relations, strategic and normative reasoning |
| 6 | From Neurons to Neural Networks, From Samples to Causes, How Minds Inherit Patterns | Advanced prerequisite chains, substantial computational work, unfamiliar datasets and research defenses |

Revisit all six research workshops and the research ethics case alongside their parent courses.

Each course must contain coherent teaching, supported prerequisites, worked cases, meaningful disciplinary interactions, independent assignments, credible references, cumulative assessment and documented limitations.

A failed or unchecked acceptance condition keeps the course partial.

### Milestone C — Shared mathematical, computational and research foundations

Build reusable academic sequences supporting every school.

**Mathematics**

Progress from arithmetic, algebra, notation, functions, logarithms and trigonometry through proof, single-variable calculus, multivariable differentiation, constrained optimization, linear algebra, differential equations, numerical methods and information theory.

Teach derivations through meaningful applications. Include independent mathematical problems, limiting cases and computational verification.

**Probability and statistics**

Develop random variables, distributions, conditioning, expectation, covariance, sampling distributions, estimation, confidence intervals, hypothesis testing, regression, statistical power, likelihood, Bayesian reasoning and causal inference.

Include repeated-sampling experiments demonstrating coverage, bias, dependence and model misspecification.

**Scientific programming**

Extend the existing seven Python investigations into a complete programming pathway covering algorithms, data structures, recursion, debugging, testing, complexity, numerical computation, visualization, software design and independent implementation.

Develop progressively larger assignments culminating in reproducible scientific software projects.

**Research methodology**

Teach measurement validity, research ethics, experimental design, longitudinal studies, literature appraisal, replication, missing data, analysis planning and scientific communication.

Require independent analysis of appropriately licensed empirical datasets alongside explicitly labeled simulations.

### Milestone D — Develop the expanded schools

Develop substantive foundational, intermediate and advanced sequences within all eight schools.

Prioritize complete learning pathways in each new discipline.

1. **Psychology** — Psychological science and research methods, learning and development, social psychology, individual differences and psychological measurement.
2. **Microeconomics** — Economic reasoning, competitive markets, consumer optimization, firms, market power, welfare and information economics.
3. **Game theory** — Matrix games, mixed strategies, extensive-form games, repeated interaction, bargaining, incomplete information and evolutionary games.
4. **Communication** — Argumentation, rhetoric, social influence, judgment, negotiation, misinformation and ethical communication.
5. **Ethics and philosophy** — Formal reasoning, epistemology, moral philosophy, normative theories and applied ethics.
6. **Mathematics and computer science** — Continue the shared foundations into advanced disciplinary study, including computational complexity, optimization, machine learning and intelligent systems.

Clinical psychology will remain educational. Persuasion instruction will emphasize ethical communication, autonomy, consent and resistance to manipulation.

Develop the broader topics specified in the directive through the competency framework, with accurate status labels throughout development.

### Milestone E — Interdisciplinary programs

Establish seven connected programs with prerequisites, shared coursework, cumulative examinations and independent capstones.

| Program | Representative capstone |
|---|---|
| Mind and Intelligence | Compare competing biological and computational explanations of learning |
| Human Decision-Making | Investigate how evidence, uncertainty, incentives and ethical considerations affect a decision |
| Strategy and Cooperation | Model cooperation under changing incentives, information and social norms |
| Artificial Intelligence and Society | Construct and evaluate a predictive system, including institutional consequences and ethical limitations |
| Persuasion and Human Communication | Analyze evidence, construct a defensible communication strategy and evaluate competing interpretations |
| Mathematical and Computational Sciences | Derive, implement and validate a computational model |
| Scientific Research and Independent Investigation | Reanalyze published evidence and defend an original research proposal |

Use Human Decision-Making as the first complete cross-school integration test.

Develop the Knowledge Atlas to distinguish prerequisite relationships, complementary explanations, competing theories, shared mathematical tools and empirical evidence.

## 4. Learning experiences and scientific environments

### Interactive academic instruction

Extend the existing editorial lesson experience with progressively disclosed explanations covering intuition, terminology, mechanisms, mathematical formulation, worked reasoning, investigation, evidence, independent application and advanced extensions.

Provide discipline-specific interactions including:

- Participatory mathematical derivations and proof construction.
- Manipulable scientific models with explanatory diagrams.
- Predict-before-observing experiments.
- Editable computational notebooks.
- Argument maps, counterexamples and structured debates.
- Empirical data analysis and research-paper interpretation.
- Independent projects with explicit review criteria.

Fade scaffolding as the learner demonstrates competence. Preserve access to direct teaching whenever requested during practice.

### Contextual academic mentor

Extend the existing fourteen authored assistance modes using the current competency, attempted solution, error history, prerequisite evidence and selected activity.

Develop contextual assistance for mathematical errors, programming failures, experimental design weaknesses, conceptual misunderstandings and incomplete arguments.

Provide progressive hints, alternative explanations, worked examples and changed follow-up problems. Explain the limits of authored evaluation.

Keep protected examinations free from substantive hints. Retain fully functional offline tutoring. Investigate grounded generative assistance separately without introducing mandatory model integrations.

### Assessment and learner evidence

Track distinct evidence for recognition, recall, explanation, mechanism, quantitative reasoning, computational implementation, transfer, interpretation, critical evaluation and synthesis.

Record confidence, assistance, problem version, timing and review provenance independently.

Implement:

- Entry diagnostics with prerequisite repair.
- Independent problem sets and programming assignments.
- Alternative cumulative examination forms.
- Delayed assessment with unfamiliar applications.
- Departmental examinations and interdisciplinary defenses.
- Human-readable rubrics, reference solutions and optional human review.

Repeated exposure, assisted success and submitted text cannot independently establish competence.

### Economics Laboratory

Build reusable economic models supporting:

- Supply and demand, taxes, price controls, elasticity and surplus.
- Consumer preferences, budget constraints and optimal choice.
- Production, costs, competitive supply and monopoly.
- Oligopoly, externalities, public goods and information problems.

Expose mathematical assumptions, equilibrium conditions, feasibility constraints, welfare calculations and comparative statics. Handle corner solutions, absent equilibria and parameter degeneracy explicitly.

### Strategic Intelligence Laboratory

Implement editable payoff matrices, best-response analysis, pure and mixed equilibrium calculations, sequential games, backward induction, repeated play and agent comparison.

Extend toward auctions, bargaining, signaling, Bayesian games, evolutionary dynamics and multi-agent learning.

Begin with exact finite-game solutions where tractable. Label approximations and unsupported game classes clearly. Validate results against independent calculations and established reference implementations.

### Communication and Argumentation Laboratory

Develop negotiation scenarios, structured dialogue, argument construction, logical countermodels, evidence appraisal and ethical decision exercises.

Support competing interpretations and justified uncertainty. Require learners to reconstruct opposing arguments fairly before evaluating them.

### Scientific computing and external resources

Build on the existing isolated scientific notebook runtime. Introduce additional packages only after checking educational value, compatibility, licensing, resource costs and offline behavior.

Evaluate the repositories named in the directive, including Neuromatch Academy, Brian2, jsPsych, Pyodide, JupyterLite, SciPy, SymPy, Mesa, Gymnasium, OpenSpiel, Nashpy, QuantEcon and NetworkX.

Use established libraries as dependencies or independent benchmarks according to suitability. Maintain a documented decision for each investigated integration.

Integrate selected readings and lectures with preparation questions, specific objectives, follow-up exercises, attribution and online-access labels.

## 5. Experience, verification and delivery

### Academic interface and personal study

Preserve the existing editorial identity, scientific illustrations, reading-focused typography and restrained visual system.

Expand the Academy with:

- A guided first investigation and eight-school catalog.
- Clear introductory, intermediate, advanced and research pathways.
- A prominent Berkeley preparation route and preserved Field Station access.
- Personalized programs based on interests, available time and prerequisite evidence.
- Daily recommendations, unfinished assignments, retrieval schedules and research milestones.
- Accessible mathematical notation, keyboard interactions, reduced motion and alternatives to graphical explanations.

Preserve unrestricted exploration while communicating prerequisite gaps.

### Verification gates

Require each consequential milestone to pass applicable checks before acceptance.

| Area | Required evidence |
|---|---|
| Academic completeness | Objective-by-objective mapping, sufficient teaching, independent practice, assessment alignment and documented limitations |
| Mathematical correctness | Independent derivations, reference implementations, numerical tolerances, boundary cases and invalid inputs |
| Scientific credibility | Verified citations, evidence provenance, model assumptions and competing explanations |
| Economic and strategic models | Analytical solutions, reference-library comparisons, equilibrium checks and degeneracy tests |
| Learner journeys | Beginner remediation, guided practice, independent transfer, interruption, restoration and delayed reassessment |
| Browser compatibility | Chromium, WebKit and Firefox where supported, including desktop, tablet and mobile layouts |
| Accessibility | Automated audits, keyboard navigation, focus management, text equivalents and targeted screen-reader testing where available |
| Offline reliability | Interrupted installation, cold offline launch, pack integrity, migration, storage pressure, backup restoration and campaign recovery |
| Computational safety | Worker isolation, interruption, malformed input handling, resource limits and protection of learner records |
| Visual quality | Rendered screenshot inspection of every major learning environment |

Conduct adversarial academic and technical reviews after each major phase. Separate implementation review, internal scientific checks, independent human academic review and demonstrated educational effectiveness.

### Persistent execution and final delivery

Maintain the roadmap as the authoritative execution record, including current phase, dependencies, acceptance criteria, completed work, unresolved defects and next actions.

Use independent implementation and review processes for separable work where appropriate. Integrate changes through verified checkpoints and preserve the last working state.

Deliver the working application, personal live preview, reproducible source archive, installation instructions, clean-extraction test results, updated competency crosswalk, academic source register, GitHub investigation register, scientific validation evidence, browser results and representative screenshots.

Do not publish changes externally or modify production without authorization.

### Default decisions pending your preferences

- Retain focused courses and combine them into increasingly comprehensive academic sequences.
- Deliver verified educational improvements progressively while prioritizing original course completion.
- Keep the guided investigation as the first Academy experience.
- Use Human Decision-Making as the initial interdisciplinary integration pathway.
- Preserve the existing offline core and provide optional downloadable expansion packs.
- Retain authored offline mentorship without mandatory generative AI.

The implementation will proceed through the successive milestones until the academic contract is satisfied or a specific, documented blocker prevents further responsible progress. Remaining deficiencies will stay visible throughout development.


---

## Appendix B — Original master directive in full

# Mind Atlas — The Open University of Mind, Intelligence and Society

## Supreme mission

Undertake the most substantial development cycle in the history of Mind Atlas.

Transform the existing platform into a comprehensive, intellectually demanding, scientifically credible, exceptionally accessible and visually sophisticated open-source academic institution dedicated to understanding minds, intelligence, human behavior, decision-making, strategic interaction, morality, mathematics and computation.

Do not approach this as another incremental feature release.

Approach it as an ambitious attempt to build an entire interconnected digital university, combining the academic rigor of leading universities, the instructional quality of exceptional educators, the scientific interactivity of research laboratories, the computational capabilities of scientific notebooks and the accessibility of open educational resources.

Support rigorous preparation for transfer to UC Berkeley. The platform must serve complete beginners, undergraduate students, advanced independent learners, educators and researchers worldwide.

The academic ambition should be inspired by institutions such as UC Berkeley, Stanford, Carnegie Mellon, MIT, Princeton, Oxford and Harvard.

The platform should enable a motivated individual to pursue years of structured independent education, beginning with no prior knowledge and progressing toward sophisticated mathematical reasoning, scientific investigation, computational competence, philosophical argumentation and interdisciplinary expertise.

Use the full extent of your available reasoning, research, development, testing and execution capabilities.

Challenge previous architectural decisions where justified. Discover opportunities beyond this specification. Work autonomously through successive implementation cycles rather than stopping after a single round of development.

The objective is to make this development directive sufficient to guide the entire undertaking, without requiring repeated prompts to complete obvious outstanding work.

Be extraordinarily ambitious in implementation and uncompromising in verification.

---

# PART I — ESTABLISH THE EXPANDED INSTITUTION

## 1. Preserve and complete the original Mind Atlas curriculum

Do not abandon, dilute or neglect the original cognitive science mission.

Begin by examining the entire existing repository, application, curriculum, competency graph, scientific models, assessments, research workshops, computational environments, permanent documentation and verification history.

Identify the actual implementation state rather than relying on previous release announcements.

Establish a comprehensive inventory of:

- Existing courses.
- Existing instructional units.
- Existing lessons.
- Scientific laboratories.
- Computational assignments.
- Research workshops.
- Academic assessments.
- Encyclopedia entries.
- External educational resources.
- Prerequisite pathways.
- Incomplete features.
- Known technical limitations.
- Scientific and educational gaps.

Determine why existing academic courses remain classified as partially complete.

Resolve those deficiencies systematically.

Complete the original courses under the established academic acceptance criteria. Expand inadequate instruction, repair missing prerequisites, improve scientific explanations, add worked examples, introduce appropriate independent exercises, strengthen assessments and resolve relevant technical deficiencies.

Do not merely reclassify courses as complete.

Do not remove existing academic material to reduce the scope of completion.

Preserve all six original cognitive science pillars and their interdisciplinary relationships.

The completion of existing academic courses is a primary deliverable of this undertaking, not an optional future objective.

## 2. Establish an expanded academic institution

Expand Mind Atlas into eight interconnected academic areas:

1. Cognitive Science.
2. Psychology.
3. Microeconomics.
4. Game Theory and Strategic Decision-Making.
5. Persuasion, Communication and Social Influence.
6. Ethics and Philosophy.
7. Mathematics and Statistics.
8. Computer Science and Artificial Intelligence.

Establish an institutional structure that allows these disciplines to share courses, mathematical foundations, scientific methods, computational environments and interdisciplinary projects.

Avoid unnecessary duplication.

For example, probability theory should be taught through a coherent mathematical curriculum and then applied in economics, psychology, artificial intelligence, neuroscience and game theory.

Similarly, cognitive psychology should retain its connection to cognitive science while becoming part of a broader psychology curriculum.

Develop supporting academic centers for scientific methodology, quantitative reasoning, computational modeling, interdisciplinary research, academic communication and open educational collaboration.

The expanded institution must operate as a coherent educational ecosystem, not eight disconnected websites.

## 3. Update permanent project documentation

Revise the applicable permanent repository documentation to reflect the expanded institutional mission.

Include AGENTS.md, EDUCATIONAL_STANDARDS.md, TEACHING_PHILOSOPHY.md, CURRICULUM.md, ACADEMIC_SOURCES.md, QUALITY_STANDARDS.md, DESIGN_SYSTEM.md, PROJECT_STATUS.md, ROADMAP.md and other relevant documents.

Preserve all established educational, scientific, accessibility, design and verification principles.

Create additional documentation only where necessary.

Establish a comprehensive, machine-readable academic competency framework connecting courses, lessons, prerequisites, mathematical skills, assessments, laboratories, computational projects, readings and research experiences.

Maintain explicit distinctions between planned, partially implemented, instructionally complete, technically verified, internally scientifically reviewed and independently academically reviewed content.

Future development agents should be able to understand the institution's mission and continue work without requiring this entire directive again.

---

# PART II — BUILD A COMPREHENSIVE ACADEMIC CURRICULUM

## 4. Benchmark the institution against leading universities

Conduct extensive external academic research.

Investigate official university curricula, publicly available course syllabi, learning objectives, academic textbooks, open educational resources, lecture recordings, assignments, examinations and research literature.

Benchmark the relevant academic disciplines against institutions such as UC Berkeley, Stanford, Carnegie Mellon, MIT, Princeton, Oxford and Harvard.

Do not simply copy course titles.

Analyze actual academic expectations, prerequisite relationships, mathematical difficulty, conceptual depth, independent assignments and research competencies.

Develop a competency-by-competency crosswalk identifying what Mind Atlas teaches, what it assesses, how deeply it teaches each subject and what remains missing.

Use this crosswalk to guide implementation.

The objective is meaningful academic breadth and depth comparable in ambition to rigorous undergraduate education, without misrepresenting Mind Atlas as an accredited institution or claiming equivalence that has not been established.

## 5. Complete Cognitive Science

Preserve and comprehensively develop all six foundational pillars:

### Neuroscience

Teach cellular neuroscience, molecular neuroscience, neuroanatomy, electrophysiology, neural circuits, synaptic plasticity, sensory systems, motor systems, systems neuroscience, cognitive neuroscience, computational neuroscience, neuroimaging, brain networks, learning, memory and consciousness.

### Cognitive psychology

Teach perception, attention, memory, learning, reasoning, judgment, decision-making, executive functions, intelligence, mental representation, cognitive development and metacognition.

### Computer science and artificial intelligence

Teach computational models of cognition, symbolic reasoning, Bayesian inference, neural networks, reinforcement learning, cognitive architectures and artificial intelligence.

### Philosophy

Teach epistemology, logic, metaphysics, philosophy of science, philosophy of mind, intentionality, consciousness, mental representation and philosophical questions concerning intelligence.

### Linguistics

Teach phonetics, phonology, morphology, syntax, semantics, pragmatics, language acquisition, psycholinguistics, neurolinguistics and computational linguistics.

### Anthropology

Teach human evolution, comparative cognition, cultural cognition, social learning, distributed cognition, cultural transmission, cooperation, collective intelligence and cross-cultural research methods.

Develop comprehensive interdisciplinary pathways through these disciplines.

Teach learners how neural, psychological, computational, philosophical, linguistic and cultural explanations complement or challenge one another.

Complete existing foundational courses and develop progressively advanced academic sequences.

## 6. Build a comprehensive School of Psychology

Expand psychology beyond its current cognitive science emphasis.

Develop substantial courses covering:

- Introduction to psychology.
- History and major schools of psychology.
- Cognitive psychology.
- Biological psychology.
- Social psychology.
- Developmental psychology.
- Personality psychology.
- Behavioral psychology.
- Learning and conditioning.
- Sensation and perception.
- Emotion and motivation.
- Human intelligence.
- Judgment and decision-making.
- Educational psychology.
- Industrial and organizational psychology.
- Psychological disorders.
- Clinical psychology and treatment frameworks.
- Psychometrics.
- Experimental psychology.
- Quantitative psychological research.

Develop strong connections between psychology, neuroscience, economics, persuasion, ethics and computer science.

Introduce landmark experiments, contemporary findings, methodological controversies, replication challenges and alternative explanations.

Create interactive behavioral experiments and scientifically meaningful simulations.

Distinguish established empirical findings from disputed theories, historical ideas and oversimplified popular psychology.

Treat clinical psychology as education rather than individual diagnosis or treatment.

## 7. Build a comprehensive School of Microeconomics

Develop an exceptionally rigorous microeconomics curriculum spanning introductory, intermediate, quantitative and advanced material.

Cover:

### Foundations

- Scarcity and choice.
- Opportunity cost.
- Economic incentives.
- Marginal reasoning.
- Economic models.
- Comparative advantage.
- Supply and demand.
- Equilibrium.
- Elasticity.
- Consumer and producer surplus.

### Consumer theory

- Preferences.
- Utility functions.
- Indifference curves.
- Budget constraints.
- Constrained optimization.
- Income and substitution effects.
- Demand theory.
- Revealed preference.
- Decisions under uncertainty.
- Expected utility.

### Producer theory

- Production functions.
- Marginal productivity.
- Cost functions.
- Economies of scale.
- Profit maximization.
- Firm behavior.
- Competitive supply.

### Market structures

- Perfect competition.
- Monopoly.
- Monopolistic competition.
- Oligopoly.
- Strategic pricing.
- Price discrimination.
- Market power.
- Competition policy.

### Welfare and market failures

- Economic efficiency.
- Pareto efficiency.
- Welfare economics.
- Externalities.
- Public goods.
- Common resources.
- Asymmetric information.
- Adverse selection.
- Moral hazard.
- Principal-agent problems.

### Advanced and interdisciplinary microeconomics

- Behavioral economics.
- Information economics.
- Industrial organization.
- Auctions.
- Contract theory.
- Market design.
- Mechanism design.
- Experimental economics.
- Computational economics.
- Economics of attention.
- Economics of technological innovation.

Teach intuitive economic reasoning before introducing increasingly formal mathematical models.

Develop interactive simulations that allow learners to manipulate prices, costs, preferences, incentives, market conditions, information availability and strategic behavior.

Provide mathematical derivations, numerical examples, graphical representations and independent quantitative problem sets.

Teach the assumptions and limitations of economic models.

## 8. Build a comprehensive School of Game Theory

Develop rigorous academic pathways from beginner strategic reasoning through advanced mathematical game theory.

Cover:

- Strategic interaction.
- Normal-form games.
- Payoff matrices.
- Dominant and dominated strategies.
- Best responses.
- Nash equilibrium.
- Mixed strategies.
- Zero-sum games.
- Extensive-form games.
- Sequential decision-making.
- Backward induction.
- Subgame perfection.
- Credible commitment.
- Repeated games.
- Reputation.
- Cooperation and competition.
- Coordination games.
- Bargaining.
- Negotiation.
- Auctions.
- Signaling games.
- Screening.
- Bayesian games.
- Incomplete information.
- Evolutionary game theory.
- Population dynamics.
- Cooperative game theory.
- Mechanism design.
- Social choice theory.
- Multi-agent reinforcement learning.

Create an advanced Game Theory Laboratory with editable strategic environments.

Allow learners to modify payoff matrices, information structures, available strategies, player types, environmental conditions and repeated interaction rules.

Support interactive equilibrium calculations, numerical simulation, independent proofs and strategy comparisons.

Allow learners to play against authored strategies, computational agents and their own implementations where appropriate.

Connect game theory to human cooperation, business competition, economics, cultural evolution, ethics, negotiation and artificial intelligence.

Distinguish idealized rational-agent assumptions from empirical human behavior.

## 9. Build a comprehensive School of Persuasion and Communication

Develop academically grounded instruction in how humans communicate, influence beliefs, evaluate arguments and make social decisions.

Cover:

- Classical rhetoric.
- Ethos, pathos and logos.
- Argument construction.
- Informal logic.
- Critical thinking.
- Audience analysis.
- Scientific communication.
- Public speaking.
- Active listening.
- Interpersonal communication.
- Social influence.
- Attitude formation.
- Attitude change.
- Judgment and cognitive biases.
- Dual-process theories.
- Framing.
- Negotiation.
- Conflict resolution.
- Behavioral change.
- Narrative persuasion.
- Advertising psychology.
- Media literacy.
- Misinformation.
- Propaganda.
- Resistance to manipulation.
- Ethical communication.

Investigate scholarly theories and evidence concerning persuasion and social influence.

Clearly communicate the limitations, contextual dependence and replication status of consequential psychological findings.

Create interactive communication scenarios, structured debates, negotiation laboratories, rhetorical analysis exercises and argument-building environments.

Teach learners both how to communicate persuasively and how to recognize misleading, manipulative or coercive communication.

Integrate ethics throughout this curriculum.

Do not frame deception, exploitation or manipulation of vulnerable individuals as desirable persuasion competencies.

The objective is effective, ethical communication and sophisticated understanding of human influence.

## 10. Build a comprehensive School of Ethics and Philosophy

Expand philosophical education beyond philosophy of mind.

Develop rigorous instruction in:

- Ancient philosophy.
- Modern philosophy.
- Contemporary philosophy.
- Formal logic.
- Informal logic.
- Propositional logic.
- Predicate logic.
- Epistemology.
- Metaphysics.
- Philosophy of science.
- Philosophy of mind.
- Philosophy of language.
- Political philosophy.
- Moral philosophy.
- Metaethics.
- Normative ethics.
- Applied ethics.
- Consequentialism.
- Deontological ethics.
- Virtue ethics.
- Contractualism.
- Rights and duties.
- Distributive justice.
- Autonomy.
- Responsibility.
- Business ethics.
- Research ethics.
- Technology ethics.
- Artificial intelligence ethics.
- Ethics of persuasion and communication.

Develop formal proof environments, philosophical argument maps, ethical dilemmas and Socratic seminars.

Require learners to explain assumptions, reconstruct competing positions, construct counterexamples, evaluate objections and defend conclusions.

Represent serious philosophical positions fairly and distinguish logical validity, empirical evidence and normative judgment.

Do not reduce philosophy to memorizing the positions of famous philosophers.

Teach learners how to do philosophy.

## 11. Build a comprehensive School of Mathematics and Statistics

Develop a mathematically rigorous educational program that can support advanced work across all other disciplines.

Begin with prerequisite remediation where necessary.

Cover:

### Mathematical foundations

- Arithmetic.
- Algebra.
- Mathematical functions.
- Trigonometry.
- Mathematical notation.
- Mathematical reasoning.
- Logic.
- Sets and relations.
- Proof techniques.

### Calculus

- Limits.
- Differentiation.
- Integration.
- Infinite series.
- Taylor approximations.
- Multivariable calculus.
- Partial derivatives.
- Gradients.
- Jacobian matrices.
- Hessian matrices.
- Constrained optimization.

### Linear algebra

- Vectors.
- Matrices.
- Vector spaces.
- Linear transformations.
- Rank.
- Basis and dimension.
- Orthogonality.
- Eigenvalues and eigenvectors.
- Matrix decomposition.
- Singular value decomposition.

### Probability and statistics

- Probability distributions.
- Conditional probability.
- Bayesian inference.
- Expected values.
- Sampling.
- Covariance.
- Statistical inference.
- Confidence intervals.
- Hypothesis testing.
- Regression.
- Statistical power.
- Effect sizes.
- Maximum likelihood.
- Bayesian statistics.
- Causal inference.
- Longitudinal analysis.

### Advanced mathematical methods

- Differential equations.
- Dynamical systems.
- Numerical analysis.
- Discrete mathematics.
- Graph theory.
- Mathematical optimization.
- Convex optimization.
- Information theory.
- Game-theoretic mathematics.
- Mathematical modeling.

Develop interactive mathematical explanations inspired by exceptional mathematical educators.

Teach intuition, formal definitions, derivations, proofs, worked examples, computational implementations and independent problem-solving.

Connect mathematics to actual problems in neuroscience, artificial intelligence, economics, psychology and game theory.

The mathematical curriculum should become one of the institution's strongest foundations.

## 12. Build a comprehensive School of Computer Science and Artificial Intelligence

Develop coherent foundational, intermediate and advanced academic sequences.

Cover:

### Programming and software development

- Python.
- JavaScript.
- Programming fundamentals.
- Control flow.
- Functions.
- Data structures.
- Object-oriented programming where appropriate.
- Functional programming concepts.
- Debugging.
- Testing.
- Version control.
- Software architecture.
- Software engineering.
- Web development.

### Classical computer science

- Algorithms.
- Computational complexity.
- Discrete mathematics.
- Computer architecture.
- Digital logic.
- Operating systems.
- Networking.
- Databases.
- Distributed systems.
- Computer security principles.
- Computability.
- Theory of computation.

### Artificial intelligence

- Search and planning.
- Symbolic reasoning.
- Knowledge representation.
- Probability and inference.
- Machine learning.
- Supervised and unsupervised learning.
- Neural networks.
- Optimization.
- Backpropagation.
- Deep learning.
- Convolutional networks.
- Sequence models.
- Attention mechanisms.
- Transformers.
- Large language models.
- Reinforcement learning.
- Multi-agent systems.
- Cognitive architectures.
- AI evaluation.
- Generalization.
- Robustness.
- Alignment, safety and ethics.

Develop substantial programming assignments and independent software projects.

Teach learners to implement computational systems from first principles before relying on high-level libraries.

Build academic pathways that connect conventional computer science, artificial intelligence, cognitive science, economics and game theory.

---

# PART III — DEVELOP A TRULY INTERDISCIPLINARY EDUCATION

## 13. Establish major interdisciplinary programs

Build academic programs that integrate multiple disciplines rather than treating the schools as isolated catalogs.

Develop programs such as:

### Mind and Intelligence

Cognitive science, neuroscience, psychology, computational modeling and philosophy of mind.

### Human Decision-Making

Behavioral economics, cognitive psychology, probability, neuroscience, judgment and decision science.

### Strategy and Cooperation

Game theory, microeconomics, evolutionary cognition, negotiation, social psychology and ethics.

### Artificial Intelligence and Society

Computer science, machine learning, economics, ethics, philosophy, social psychology and institutional decision-making.

### Persuasion and Human Communication

Psychology, rhetoric, linguistics, philosophy, negotiation and ethical communication.

### Mathematical and Computational Sciences

Mathematics, statistics, algorithms, scientific computing, modeling and optimization.

### Scientific Research and Independent Investigation

Research methodology, experimental design, statistics, causal inference, computational replication and scientific communication.

Create additional interdisciplinary programs where academically justified.

Each program should contain coherent prerequisites, meaningful coursework, independent assignments, cumulative assessments and capstone projects.

## 14. Build interconnected intellectual pathways

A learner studying a major phenomenon should be able to investigate it from multiple disciplinary perspectives.

For example, a pathway on human decision-making could connect:

- Neural mechanisms of valuation.
- Psychological judgment and cognitive biases.
- Bayesian probability.
- Expected utility theory.
- Behavioral economics.
- Strategic interaction.
- Reinforcement learning.
- Ethical responsibility.
- Cultural influences.

A pathway on cooperation could connect evolutionary biology, anthropology, repeated games, collective intelligence, economic incentives, social psychology, moral philosophy and multi-agent reinforcement learning.

Make these relationships explicit through the curriculum and Knowledge Atlas.

Teach learners when disciplinary explanations complement one another and when they make competing claims.

Develop interdisciplinary examinations and research projects requiring genuine synthesis.

---

# PART IV — DEVELOP THE EDUCATIONAL EXPERIENCE

## 15. Apply the complete Mind Atlas teaching philosophy

Preserve and substantially implement the established educational philosophy across every academic area.

Use:

- Socratic teaching.
- Mastery learning.
- Experiential learning.
- Constructivist learning.
- Cognitive apprenticeship.
- Guided inquiry.
- Explicit instruction.
- Evidence-informed learning.
- Productive intellectual difficulty.

Select the appropriate approach according to the subject and the learner's demonstrated competence.

Teach unfamiliar foundations explicitly.

Provide meaningful guided discovery after adequate preparation.

Gradually reduce assistance and demand increasing independence.

Challenge weak reasoning, expose unsupported assumptions, introduce counterarguments and encourage revision based on evidence.

Make learning difficult because it requires thought, not because essential explanations are missing.

## 16. Transform lessons into exceptional educational experiences

Develop comprehensive, academically substantive instructional material.

A substantial lesson should contain the appropriate combination of conceptual instruction, definitions, mechanisms, mathematical derivations, scientific illustrations, worked examples, meaningful interactions, independent practice, academic sources and assessment.

Do not mechanically force every lesson into the same format.

Create an interactive scientific textbook architecture with progressive explanatory layers:

1. Intuitive understanding.
2. Formal academic explanation.
3. Mechanistic understanding.
4. Mathematical formulation.
5. Worked examples.
6. Interactive investigation.
7. Computational implementation.
8. Empirical evidence.
9. Independent application.
10. Advanced extensions.

Use original explanations and appropriate licensed resources.

Develop scientific animations, interactive diagrams and meaningful mathematical visualizations.

Allow learners to manipulate relevant quantities, make predictions, observe consequences and examine limiting cases.

Prioritize self-exploration and substantial intellectual participation.

Do not mistake superficial sliders, short quizzes or decorative animations for meaningful educational interaction.

## 17. Establish complete prerequisite pathways

Programmatically audit prerequisite relationships across the expanded curriculum.

Identify missing foundational knowledge and circular dependencies.

Verify that advanced topics have genuinely sufficient preparatory instruction.

For example:

- Game-theoretic equilibrium analysis requires mathematical and strategic foundations.
- Consumer optimization requires functions, calculus and constrained optimization.
- Neural network implementation requires programming, linear algebra, probability and differentiation.
- Experimental psychology requires measurement, research design and statistical reasoning.
- Formal ethics and philosophy require appropriate logical and argumentative foundations.

Create diagnostic assessments, remediation pathways, optional foundational explanations and progressively challenging exercises.

Allow learners to explore advanced material freely while clearly communicating missing prerequisites.

Do not expect learners to independently discover educational foundations that Mind Atlas should provide.

## 18. Develop the universal academic mentor

Expand the existing academic assistance system into a powerful interdisciplinary instructional environment.

Make contextual assistance consistently available across lessons, mathematical exercises, laboratories, notebooks, philosophical seminars, practice assessments and research projects.

Support:

- Direct instruction.
- Socratic questioning.
- Alternative explanations.
- Prerequisite assistance.
- Misconception diagnosis.
- Interactive worked examples.
- Mathematical derivation assistance.
- Scientific visualization.
- Computational debugging.
- Argument evaluation.
- Counterarguments.
- Additional practice.
- Understanding checks.
- Independent research guidance.

Ensure assistance responds meaningfully to the current concept, learner's attempts, errors, available competency evidence and requested support.

Develop high-quality authored offline assistance throughout the curriculum.

Investigate optional grounded AI tutoring where it would offer substantial educational value.

If implemented, provide appropriate scientific grounding, privacy protections, provider-independent architecture and transparent limitations.

Do not require paid APIs for core instruction.

Do not represent unreliable automated reasoning assessment as verified mastery.

## 19. Build sophisticated mastery and assessment systems

Track demonstrated competence across recognition, recall, explanation, mechanistic understanding, mathematical application, computational implementation, independent problem-solving, evidence interpretation, critical evaluation and interdisciplinary synthesis.

Record assistance separately from independent performance.

Develop substantial independent problem sets, alternative assessment forms, cumulative examinations, delayed retrieval exercises, mathematical proofs, programming projects and research defenses.

Require unfamiliar applications rather than simply repeating previously encountered questions.

Develop comprehensive departmental examinations and interdisciplinary competency assessments.

Provide transparent scoring, reference solutions and academic rubrics.

Where written work cannot be reliably evaluated automatically, provide structured self-review and optional human-review mechanisms.

Academic progression should reflect demonstrated intellectual capabilities rather than accumulated points.

---

# PART V — BUILD INTERACTIVE SCIENTIFIC AND STRATEGIC WORLDS

## 20. Develop world-class academic laboratories

Expand the experimental infrastructure into a unified ecosystem of scientific, mathematical, economic and computational laboratories.

Develop meaningful environments for:

- Neural dynamics.
- Psychological experimentation.
- Memory and attention.
- Statistical inference.
- Mathematical modeling.
- Market equilibrium.
- Consumer choice.
- Firm behavior.
- Strategic interaction.
- Auctions.
- Negotiation.
- Cooperation.
- Cultural transmission.
- Behavioral economics.
- Artificial intelligence.
- Reinforcement learning.
- Language processing.
- Social networks.
- Collective intelligence.

Support hypotheses, experimental controls, parameter manipulation, repeated trials, seeded randomness, data collection, statistical analysis, model comparison and reproducible exports.

Use scientifically appropriate numerical implementations rather than predetermined animations.

Clearly communicate model equations, assumptions, parameter meanings and limitations.

## 21. Build an Economics Laboratory

Create an interactive environment in which learners can investigate economic systems.

Allow learners to manipulate supply, demand, production costs, consumer preferences, market structures, prices, taxes, externalities and information availability.

Support experiments involving competitive markets, monopoly behavior, oligopolistic competition, market failures, auctions and behavioral anomalies.

Visualize equilibrium, welfare, efficiency, costs, elasticities and strategic responses.

Require learners to predict outcomes, derive relevant relationships, compare model assumptions and critically evaluate conclusions.

Do not treat idealized economic models as universally accurate representations of human societies.

## 22. Build a Strategic Intelligence Laboratory

Develop reusable game theory and multi-agent environments.

Allow learners to construct games, define payoff structures, inspect best responses, calculate equilibria, compare strategies and explore repeated interactions.

Develop simulations involving cooperation, bargaining, signaling, coordination, competition, evolutionary dynamics and strategic communication.

Allow learners to implement computational agents and compare their behavior with established strategies.

Investigate Game-Anything, Gymnasium, Mesa and relevant open-source agent-based modeling frameworks.

Use these environments to develop strategic reasoning rather than merely provide entertainment.

## 23. Build a Communication and Argumentation Laboratory

Create interactive negotiation exercises, philosophical dialogues, communication simulations, argument maps and persuasion analysis activities.

Allow learners to construct claims, identify premises, present supporting evidence, examine counterarguments and revise positions.

Develop scenarios illustrating incentives, psychological influences, uncertainty, ethical considerations and communication failures.

Teach learners to recognize misleading arguments and resist manipulation.

Use Socratic questioning to challenge assumptions rather than reward agreement with predetermined viewpoints.

## 24. Expand the scientific computing environment

Build upon the existing offline CPython, NumPy, JavaScript and computational notebook infrastructure.

Investigate appropriate scientific packages and open-source computational environments.

Support substantial scientific programming, mathematical modeling, statistical analysis, economic simulation, game-theoretic computation, machine learning and research replication.

Develop notebooks integrating explanatory text, mathematical notation, executable code, visualizations and research interpretations.

Preserve appropriate execution isolation, resource management, interruption, privacy and recovery.

Enable learners to construct their own scientific and computational projects.

---

# PART VI — LEVERAGE THE WORLD'S EXISTING KNOWLEDGE

## 25. Continuously research credible academic web resources

Actively search the web throughout implementation.

Use official university curricula, academic textbooks, university lectures, reputable educational videos, primary research, scholarly reviews and established scientific reference works.

Investigate:

- MIT OpenCourseWare.
- UC Berkeley academic resources.
- Stanford academic resources.
- Carnegie Mellon academic resources.
- Princeton and Harvard course materials.
- CORE Econ.
- OpenStax.
- LibreTexts.
- Neuromatch Academy.
- Noba Psychology.
- Stanford Encyclopedia of Philosophy.
- Internet Encyclopedia of Philosophy.
- Open Logic Project.
- 3Blue1Brown.
- StatQuest.
- Khan Academy.
- Reputable educational YouTube channels.
- Peer-reviewed research databases and journals.

Do not limit research to this list.

Search for specific resources relevant to individual learning objectives.

Carefully integrate selected videos, readings, lectures and interactive resources into the curriculum.

Explain why each resource is relevant and what learners should understand before and after using it.

Verify links, authorship, scientific accuracy, accessibility, licensing and attribution.

Do not convert Mind Atlas into a superficial directory of external resources.

Essential instruction should remain available within the platform wherever reasonably possible.

Never fabricate citations, scientific findings or academic credentials.

## 26. Continuously research open-source GitHub repositories

Before building consequential technical systems, educational components, scientific models, computational environments, mathematical visualizations or experimental frameworks, investigate whether credible open-source implementations already exist.

Research relevant repositories including, but not limited to:

- Game-Anything: https://github.com/HKUDS/Game-Anything
- Neuromatch Academy: https://github.com/NeuromatchAcademy/course-content
- Brian2: https://github.com/brian-team/brian2
- jsPsych: https://github.com/jspsych/jsPsych
- PsychoPy: https://github.com/psychopy/psychopy
- Pyodide: https://github.com/pyodide/pyodide
- JupyterLite: https://github.com/jupyterlite/jupyterlite
- NumPy: https://github.com/numpy/numpy
- SciPy: https://github.com/scipy/scipy
- SymPy: https://github.com/sympy/sympy
- Matplotlib: https://github.com/matplotlib/matplotlib
- scikit-learn: https://github.com/scikit-learn/scikit-learn
- PyTorch: https://github.com/pytorch/pytorch
- TensorFlow.js: https://github.com/tensorflow/tfjs
- Gymnasium: https://github.com/Farama-Foundation/Gymnasium
- Mesa: https://github.com/mesa/mesa
- OpenSpiel: https://github.com/google-deepmind/open_spiel
- Nashpy: https://github.com/drvinceknight/Nashpy
- QuantEcon: https://github.com/QuantEcon/QuantEcon.py
- NetworkX: https://github.com/networkx/networkx
- Open Logic Project: https://github.com/OpenLogicProject/OpenLogic
- NLTK: https://github.com/nltk/nltk
- Manim: https://github.com/3b1b/manim
- PhET: https://github.com/phetsims
- D3: https://github.com/d3/d3
- Playwright: https://github.com/microsoft/playwright

Treat these as starting points for investigation rather than mandatory dependencies.

Verify repository locations, current documentation, exact licenses, maintenance, security, scientific credibility, architecture, performance and integration suitability.

Discover superior alternatives independently.

Use established projects as appropriate dependencies, compatible adaptations, educational references, scientific benchmarks or architectural inspiration.

Maintain a documented research and integration register.

Do not unnecessarily rebuild capabilities the open-source community has already created.

---

# PART VII — MAKE THE INSTITUTION EXCEPTIONALLY USABLE

## 27. Preserve and extend the academic design system

Preserve the editorial academic identity established in previous releases.

The expanded institution should feel like a sophisticated digital university, academic textbook, scientific museum and research laboratory.

Maintain exceptional typography, comfortable reading surfaces, clear scientific illustrations, intuitive academic navigation, restrained visual styling and accessible interactions.

Do not revert to neon-purple AI dashboards, glowing borders, unnecessary gradients, excessive rounded cards or decorative statistics.

Expand the Academy into an intuitive institutional catalog.

Make the learning material itself the primary visual experience.

Develop consistent visual and interaction patterns across every school while preserving the distinct requirements of mathematical instruction, scientific experimentation, programming, economic modeling and philosophical argumentation.

Inspect actual rendered interfaces, not merely design documentation.

## 28. Develop a personal academic operating system

Allow learners to construct individualized programs of study.

Support comprehensive education, specialized academic pathways and independent exploration.

Develop personalized programs based on interests, available study time, existing competence, academic goals, prerequisites and unfinished work.

Include a Berkeley preparation pathway while supporting other educational objectives.

Provide clear daily study recommendations, retrieval practice, ongoing assignments, research work and academic milestones.

Make the platform easy to use every day without overwhelming learners with administrative complexity.

Allow learners to immediately resume meaningful academic work.

## 29. Preserve accessibility and open education

Maintain offline-first functionality wherever technically feasible.

Preserve local data ownership, existing learner progress, research records and original Game-Anything investigations.

Support keyboard navigation, screen readers, reduced motion, accessible mathematical notation, mobile learning and alternatives to visual-only instruction.

Do not require premium subscriptions, external AI services or accounts for essential educational functionality.

Review all third-party materials and integrations for appropriate licensing.

---

# PART VIII — SET EXTRAORDINARILY AMBITIOUS COMPLETION OBJECTIVES

## 30. Establish a comprehensive academic scope

Architect Mind Atlas to support a mature academic institution containing potentially:

- Eight interconnected academic schools.
- Dozens of integrated programs and specializations.
- 100 or more substantial academic courses.
- More than 1,000 rigorous instructional lessons.
- Hundreds of scientific and strategic laboratories.
- Hundreds of computational projects.
- Hundreds of guided academic readings.
- Thousands of interconnected scientific and academic concepts.
- Extensive independent problem sets.
- Comprehensive examinations.
- Interdisciplinary research capstones.
- Thousands of hours of meaningful educational opportunities.

These figures represent institutional-scale ambitions, not permission to generate superficial material or misleading counts.

During this undertaking, prioritize completing the existing courses and establishing substantial, coherent foundational and progressively advanced curricula across every newly added discipline.

Exceed anticipated scope wherever the available development environment permits maintaining academic quality and scientific credibility.

## 31. Apply a strict academic completion contract

A course may only be classified as instructionally complete if:

1. Its academic scope and learning objectives are explicit.
2. Its prerequisites are present or appropriately supported.
3. It contains coherent and sufficiently substantive instructional units.
4. Important concepts receive adequate explanations.
5. Appropriate worked examples and independent exercises are available.
6. Relevant scientific or mathematical interactions function correctly.
7. Learners can practice the intended competencies.
8. Assessments meaningfully evaluate those competencies.
9. Academic sources are credible and verifiable.
10. The course concludes with appropriate cumulative assessment.
11. Consequential defects have been resolved.
12. Its limitations and verification status are documented.

Apply this contract to all original courses and all new courses.

Do not classify a discipline as comprehensively implemented merely because an introduction exists.

Maintain a clear distinction between foundational coverage, advanced coverage and independent academic validation.

Success means providing genuine education, not achieving arbitrary content counts.

---

# PART IX — EXECUTE AUTONOMOUSLY THROUGH SUCCESSIVE DEVELOPMENT CYCLES

## 32. Create a self-directed execution system

Do not stop after producing a plan, audit, architecture diagram, initial implementation or isolated proof of concept.

Treat this directive as authorization to continue through multiple coherent local development cycles.

Begin with a baseline audit and establish a prioritized implementation backlog.

Maintain a persistent execution document or appropriately integrated roadmap containing:

- Current implementation phase.
- Completed work.
- Outstanding work.
- Academic gaps.
- Acceptance criteria.
- Verification results.
- Known defects.
- Dependency relationships.
- Next actions.

After completing each phase, review remaining requirements, identify consequential deficiencies and continue with the next phase.

Do not require another user prompt merely to address already specified requirements.

If a new session or context becomes necessary, preserve sufficient implementation state and documentation for development to resume coherently.

Use parallel implementation and independent review processes where available and appropriate, while maintaining consistent architecture and preventing conflicts.

## 33. Follow a substantial execution sequence

Organize development around the following milestones:

### Milestone A — Audit and institutional architecture

Verify the existing implementation, audit original courses, research credible university benchmarks, establish the expanded competency graph and update the permanent institutional documentation.

### Milestone B — Original curriculum completion

Resolve existing instructional gaps, missing prerequisites, incomplete assessments and consequential scientific or technical defects.

Bring original cognitive science courses to the established instructional quality standard.

### Milestone C — Shared mathematical and computational foundations

Complete coherent mathematics, statistics, research methodology and programming pathways capable of supporting the institution's advanced disciplines.

### Milestone D — New academic schools

Develop substantial academic instruction in microeconomics, game theory, persuasion, communication, psychology, ethics, mathematics and computer science.

Complete coherent courses and their supporting assessments.

### Milestone E — Interdisciplinary integration

Connect the academic schools through shared prerequisites, interdisciplinary courses, scientific investigations and research projects.

### Milestone F — Interactive academic environments

Develop and integrate economic, strategic, scientific, communicative, mathematical and computational laboratories where educationally valuable.

### Milestone G — Instructional and academic quality review

Improve lessons, mentorship, worked examples, assessments, scientific accuracy and beginner-to-advanced progression.

### Milestone H — Reliability and user experience

Verify rendered interfaces, navigation, accessibility, responsiveness, scientific execution, persistence, offline behavior and application performance.

### Milestone I — Final completion audit

Reevaluate every consequential requirement in this directive.

Identify unfinished items, correct deficiencies and repeat relevant development and verification.

Continue iterating until the defined completion criteria are satisfied or a genuine execution, technical or academic blocker prevents further responsible progress.

Do not stop simply because an impressive partial release has been produced.

---

# PART X — EXTREME QUALITY ASSURANCE

## 34. Independently verify scientific, mathematical and academic correctness

Use analytical solutions, reputable academic sources, independent numerical implementations, established scientific libraries, published benchmarks and appropriately licensed datasets.

Verify mathematical derivations, economic models, game-theoretic equilibria, statistical calculations, neural simulations, programming exercises and assessment answers.

Test relevant boundary conditions, invalid inputs, numerical stability, reproducibility and model assumptions.

Do not rely solely on tests derived from the exact implementation being evaluated.

Audit consequential scientific claims against credible sources.

Clearly distinguish established findings, historical theories, active disagreements, simplified educational models and speculation.

## 35. Verify every consequential application workflow

Use real browser automation and rendered inspection.

Test courses, lessons, laboratories, notebooks, strategic simulations, economic models, mentor interactions, academic assessments, research projects and progress tracking.

Test complete beginner, intermediate and advanced learner journeys.

Verify prerequisite remediation, assisted practice, independent application, delayed reassessment and restoration of unfinished work.

Conduct regression testing across original cognitive science functionality and the original Field Station.

Investigate known intermittent defects rather than assuming successful reruns establish their resolution.

Test Chromium, WebKit and Firefox where supported.

Test desktop, tablet and mobile experiences.

Verify offline operation, computational execution, service worker behavior, backups, restoration and data migration.

Audit dependency safety, execution isolation, accessibility and performance.

Correct consequential defects and repeat verification.

Do not weaken tests simply to obtain passing results.

## 36. Conduct adversarial institutional review

Critically review Mind Atlas from the perspectives of demanding professors, research scientists, economists, mathematicians, computer scientists, philosophers, psychologists, educators, accessibility specialists, software engineers and first-time learners.

Challenge the adequacy of academic explanations, instructional sequencing, scientific accuracy, mathematical rigor, assessment validity, interface design and technical architecture.

Attempt to discover:

- Missing prerequisites.
- Superficial academic content.
- Incorrect explanations.
- Invalid mathematical models.
- Misleading economic assumptions.
- Unsupported psychological claims.
- Weak philosophical arguments.
- Inadequate instructional support.
- Broken interactions.
- Inaccessible interfaces.
- Misleading mastery indicators.
- Security vulnerabilities.
- Data loss.
- Unverified functionality.

Fix discovered problems.

Treat internal or AI-assisted review as quality assurance, not independent human academic peer review.

---

# PART XI — DELIVER A COMPLETE AND REPRODUCIBLE INSTITUTION

## 37. Update permanent documentation and release evidence

Provide the actual working application and complete updated source code.

Update the permanent institutional documentation, academic curricula, competency coverage, teaching philosophy, design system, academic sources, contribution guidelines, development roadmap and verification records.

Deliver:

- A functioning application.
- A live preview where supported.
- A reproducible source archive.
- Exact installation and verification commands.
- A clean-extraction build and test.
- A comprehensive academic curriculum crosswalk.
- A course-by-course completion audit.
- Completed and outstanding competencies.
- Academic source and GitHub research registers.
- Scientific and mathematical validation reports.
- Browser testing evidence.
- Representative desktop and mobile screenshots.
- Accessibility findings.
- Security and execution-safety findings.
- Offline and persistence verification.
- Known limitations.
- Remaining independent review requirements.

Report actual completed work.

Distinguish completed courses from partially implemented courses and planned academic material.

Do not fabricate academic review, learner outcomes, test results or successful deployment.

Preserve the stable repository state through appropriate version control.

Prepare reviewable release changes without publishing unrelated work, private information or credentials, or modifying production without appropriate authorization.

## 38. Final completion directive

Before concluding the undertaking, reconsider every major requirement.

Determine whether the original courses have genuinely been completed.

Determine whether every newly added academic discipline contains coherent, substantive, progressively advanced instruction.

Determine whether the platform supports complete beginners and meaningfully prepares them for difficult advanced material.

Determine whether integrated scientific, mathematical, economic and computational experiences actually function.

Determine whether the broader educational philosophy is implemented in the actual user experience rather than merely documented.

Determine whether the application remains reliable, accessible, scientifically credible, maintainable and visually appropriate.

Where deficiencies remain and can responsibly be resolved, continue development.

Where genuine constraints prevent completion, document the exact remaining work and evidence rather than claiming success prematurely.

---

# SUPREME FINAL DIRECTIVE

Imagine what human education could become if the academic rigor of leading universities, the teaching quality of exceptional educators, the scientific capabilities of research laboratories, the interactivity of advanced simulations, the computational power of scientific software and the openness of public education were designed together from first principles.

Build toward that vision.

Make Mind Atlas a place where a person can spend years developing profound understanding of minds, human behavior, economics, strategic interaction, ethics, mathematics and computation.

Teach learners to think scientifically, reason mathematically, evaluate evidence, understand incentives, construct arguments, communicate ethically, write software, investigate uncertainty and solve unfamiliar problems independently.

Make difficult ideas understandable without sacrificing their intellectual depth.

Complete the original courses.

Build the new academic disciplines.

Connect them into a coherent education.

Use the world's existing academic knowledge and open-source infrastructure intelligently.

Do not merely produce another impressive development report.

Develop a genuinely extraordinary educational institution.

Build it. Test it. Challenge it. Repair it. Verify it. Continue until the actual product reflects the ambition of this undertaking.