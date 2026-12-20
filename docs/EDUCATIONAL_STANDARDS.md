# Educational standards

## University review boundaries

For each of the eight schools apply all twelve course gates to each required course. Then trace the full set of subject strands in [the inventory](subjects.json) from a taught beginner entry through intermediate synthesis and advanced mathematical, experimental or interpretive work. Require a defended independent investigation, ethical constraints, a new delayed problem, cumulative cross-course assessment, accessibility and reproducibility checks. A single strong example cannot establish disciplinary breadth.

| School | Required culminating evidence in addition to the shared gates |
| --- | --- |
| Cognitive science | Contrast neural, behavioral, computational, philosophical, linguistic and cultural explanations of one phenomenon with a falsifiable disagreement. |
| Psychology | Defend validity, variation, sampling, consent, assignment, missingness and an independent replication. |
| Microeconomics | Derive and estimate choice, production, equilibrium and welfare under a changed institution. Test the proposed remedy. |
| Game theory | Solve, simulate and challenge simultaneous, sequential and private-information strategies. Handle ties and alternative solution concepts. |
| Communication | Give an accurate argument, revise for contrasting audiences and test comprehension while protecting refusal. |
| Ethics and philosophy | Defend an original argument using primary texts, competing readings, a strong counterexample and a serious reply. |
| Mathematics and statistics | Prove a result, demonstrate its failure outside the hypotheses and validate numerical and inferential consequences. |
| Computing and AI | Design, implement and test a system, justify complexity and safety and evaluate on unseen groups with a defensible baseline. |

Every school currently has open gates. Record content implementation, automatic checks, internal review, independent review and learner outcomes separately. The [current audit](COMPLETION-015.md) preserves the original scopes.

## Mission

Mind Atlas exists to democratize access to a comprehensive cognitive science education. A learner with no prior exposure should have a path from a first observation to advanced undergraduate work, then to specialized and graduate-level inquiry. UC Berkeley, Stanford, Carnegie Mellon and MIT provide benchmarks for breadth, reasoning and research practice. These are ambitions for independent study. [Project status](PROJECT_STATUS.md) records what learners can do today.

The [teaching philosophy](TEACHING_PHILOSOPHY.md) guides how we develop intellectual independence. Judge design decisions by the questions learners can formulate, the evidence they can challenge and the conclusions they can defend or revise when support is withdrawn.

## Make the reasoning challenging

Remove avoidable obstacles. Define technical language on first use. Explain what each axis, symbol, unit, data type and control means. State what is held constant. Show how a representation connects to the phenomenon. Keep the assumptions, uncertainty and competing accounts intact. If a difficult idea matters, supply the tools to reason through it.

For example, a learner may compute a hit rate correctly while using the wrong population as a denominator. Show the four counts, identify which trials contained a signal and ask the learner to reconstruct the denominator. Then change prevalence and ask whether a positive decision is equally trustworthy. The challenge is deciding which conditional probability answers the question.

### No unexplained academic leaps

For each substantial lesson, describe the entry competencies as actions. Provide a brief readiness task, a worked route for each missing step, and a way back to the original question. Link directly to the relevant explanation and practice. If local instruction is missing, mark the gap, provide an accessible interim explanation or a carefully scoped bridge with an offline alternative, and schedule the local foundation. A search suggestion is inadequate. Experienced learners may demonstrate readiness or go directly to advanced material.

**Example sequence for backpropagation**

1. Evaluate and compose functions. Trace an input through two transformations.
2. Interpret a derivative as local change. Check a slope by perturbing an input.
3. Derive the chain rule for a composition and add contributions from two paths.
4. Compute a dot product and a matrix–vector product. Predict the shape of each result and identify a dimension error.
5. Trace a small neural network from inputs through pre-activations and nonlinearities to a loss. Distinguish outputs from targets.
6. Use gradient descent on a simple loss. Explain the sign and step size, then update two weights from the same starting point.
7. Work backward through the network. Check each gradient numerically, diagnose a disagreement and test a new example.

A scalar illustration can introduce the derivative of a composition. State what is still needed for a vectorized implementation. The [curriculum](CURRICULUM.md#prerequisite-pathways) identifies current entry points and missing bridges.

## Progressive mastery

Use these levels to choose an appropriate intellectual demand. They describe kinds of evidence, with different routes through them across disciplines. Record the assistance used. Do not convert the sequence into a single score.

| Level | What a learner can demonstrate |
| --- | --- |
| 1. Intuition | Predict the direction of an effect and give a reason in everyday language. |
| 2. Theoretical foundations | Define the relevant constructs, state the claim precisely and identify an assumption. |
| 3. Mechanism | Trace the steps that produce a result and predict the effect of intervening on one step. |
| 4. Mathematical reasoning | Derive a relation, explain notation and units, and check a limiting case or counterexample. |
| 5. Computation | Implement a procedure independently, test it against a known case and debug a discrepancy. |
| 6. Experimental interpretation | Identify the unit of observation, quantify uncertainty and distinguish descriptive from causal evidence. |
| 7. Critical evaluation | Reconstruct a rival account fairly, identify a confound and specify an observation that separates the accounts. |
| 8. Independent synthesis and research | Commit a question and method, connect disciplines, produce inspectable evidence, defend a conclusion and revise it after critique. |

## Designing a lesson

Start with a question worth answering. Write the objective as a performance, specify the conditions and decide what evidence would count. Identify what the instructor must teach directly and which inference the learner can discover. Place a guiding question at that decision in the reading, exercise or investigation itself.

- **Teach the idea.** Connect an intuitive account to precise terminology, a substantive mechanism or argument, a worked example and a likely misconception. Include derivations when the objective depends on them. Explain why each transformation is permitted.
- **Build an exploration.** Give the learner a choice that affects an observable result or interpretation. For [scientific inquiry](TEACHING_PHILOSOPHY.md#scientific-inquiry-through-experience), elicit a prediction and its rationale before revealing observations. Ask what the results support, what a rival account explains and how the learner would revise the claim. Provide a keyboard-accessible, interpretable equivalent to any spatial or time-dependent action. A diagram may need a table, a video a transcript, and a drag task a way to select and place by keyboard.
- **Test independence.** Move from a full example through a partially supplied solution to a fresh problem without the worked steps. Vary the context or assumptions. Ask what would falsify the answer and what transfers to another discipline.
- **Connect to scholarship.** Show which observation supports which claim. State where inference begins, include credible disagreement and give a precise citation. Follow the [source policy](ACADEMIC_SOURCES.md) for readings, recordings and datasets.

Choose methods by the task. A philosophy lesson can ask learners to change a premise, construct a countermodel and defend the strongest objection. A neuroscience lesson can connect an anatomical diagram to a current equation and a trace. A programming assignment can require a working implementation and a failing edge case. An ethnographic case can ask learners to compare two coding schemes and identify whose interpretation is absent. These are examples of meaningful interaction, with no universal requirement to use a particular widget or every method.

Use academic readings, papers, lectures, captioned scientific videos, interactive explanations, diagrams, mathematical visualizations, simulations, programming assignments, experiments, problem sets, argumentation and independent projects where they help. Introduce each medium with a question and follow it with a learner action. Keep essential reasoning and a usable practice route inside Mind Atlas. Offer a small number of targeted alternatives.

## Help, practice and feedback

Every page should offer an accessible way to ask for help. Explain the current task, terms and prerequisites and how to return without losing work. [Quality standards](QUALITY_STANDARDS.md#help-and-accessibility) define the behavior for assessment settings.

Use [adaptive instructional assistance](TEACHING_PHILOSOPHY.md#adaptive-instructional-assistance) during practice. For a likely error, plan both a question the learner can answer with their current knowledge and a direct explanation for someone missing the prerequisite. Let learners request the explanation immediately. Follow substantial help with a fresh task that returns the key decision to the learner. Keep human or AI assistance visible and optional. A generated answer needs the same scrutiny as any other explanation.

Feedback should identify the specific reasoning error, why it changes the answer and a next action. Distinguish an incorrect model from arithmetic, language or interface difficulty. Invite revision. Record confidence separately from correctness. A repeated answer can support practice, while a delayed unfamiliar problem provides stronger evidence of transfer. Recognition alone cannot support a claim of independent explanation or research ability.

## Course depth

A course needs a coherent sequence from prerequisites to a cumulative performance. Include substantial instruction, connected investigations, independent assignments, cumulative assessment, opportunities for delayed retrieval and an inquiry that can produce a defensible original conclusion. Specify what a successful learner can do, what help was available and which parts require a reader's judgment. Keep less glamorous foundational work whenever later reasoning depends on it. A short survey or a collection of summaries and quizzes should be described at its actual scope.

## Evidence-informed decisions

Use the following research to inform choices. Check population, material, delay and outcome before transferring a finding. The [evaluation protocol](EVALUATION.md) separates these design hypotheses from evidence about Mind Atlas itself.

| Evidence | Design implication and boundary |
| --- | --- |
| [Roediger and Karpicke on retrieval](https://doi.org/10.1111/j.1467-9280.2006.01693.x) and [Cepeda et al. on distributed verbal practice](https://doi.org/10.1037/0033-2909.132.3.354) | Ask for unaided reconstruction after a delay. Log timing and form familiarity. Findings from prose or verbal recall cannot determine the best interval for a mathematical proof. |
| [Pashler et al., IES practice guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) and [Sweller on cognitive load](https://doi.org/10.1207/s15516709cog1202_4) | Alternate worked solutions with problems, pair figures with explanations and avoid forcing novices to infer several new conventions at once. Check whether the learner can later select the method independently. |
| [Van de Pol, Volman and Beishuizen on scaffolding](https://doi.org/10.1007/s10648-010-9127-6) and [Wisniewski, Zierer and Hattie on feedback](https://doi.org/10.3389/fpsyg.2019.03087) | Adapt support to the observed error and transfer responsibility back to the learner. Research on teacher interaction does not establish that a fixed hint sequence has the same effect. Examine the information a message supplies. |
| [Dunlosky et al. on learning techniques](https://doi.org/10.1177/1529100612453266) and [Brunmair and Richter on interleaving](https://doi.org/10.1037/bul0000209) | After basic practice, contrast confusable cases and ask which method fits. Check delayed judgments of learning against performance. Mixing unrelated activities is a poor test of discrimination. |
| [Pan and Rickard on transfer](https://doi.org/10.1037/bul0000151) | Vary the surface problem and then the required reasoning. Report near and far transfer separately and identify previous exposure. |

**Access and evidence limits.** External readings require internet. During the 0.11 documentation review, the publisher destinations for Roediger and Karpicke, Cepeda et al., Dunlosky et al., Sweller, Brunmair and Richter, and Pan and Rickard denied automated access. Crossref confirmed their bibliographic identities. The review used available abstracts, the IES recommendations and accessible review articles. It did not establish full-text access to those six papers. Check the underlying methods and populations before making a stronger claim.

Do not claim independent validation from these citations. For a new method, name the improvement expected, a plausible harm and a measure that would reveal either. Record contrary evidence and revise the method when warranted.

## Acceptance criteria for academic completeness

Record a scoped decision, reviewer, date, evidence links and exceptions at each level. An unmet or unchecked condition keeps that level partial. These gates judge the instructional design. Report independent review and learning outcomes separately.

| Scope | Evidence required for acceptance |
| --- | --- |
| Competency | State an observable performance, conditions, error tolerance or rubric and limits. Trace each prerequisite to actual teaching. Demonstrate the operation with a worked case, diagnose a likely error, remediate it and require an unaided change of context. Specify how to sample retention and what would defeat the inference of understanding. |
| Unit | Map every objective to an accepted competency. Show a novice route from intuition through explicit terms, mechanisms and appropriate derivation to a prediction, investigation or argument. Include evidence provenance, credible references, rival explanations, uncertainty, feedback and a new integrated problem. Walk both a successful and a mistaken route through the interface. |
| Course | Accept every required unit and validate the dependency graph. Require coherent substantive teaching, worked examples with fading support, appropriate scientific interactions, independent assignments and an integrative project. Map cumulative assessment to outcomes, verify keys independently, provide criteria and exemplars for human judgment, test delayed transfer and audit accessible offline completion. |

Record the precise boundary of an accepted course, including whether linked workshops and programming extensions are required. Trace each unit to both an initial and a delayed prompt, evidence that would overturn a positive judgment and a person responsible for any evaluation software cannot make. Reopen the decision when objectives, conditions or assessment meaning change. See the [worked acceptance record](COMPLETION-014.md).

A course inventory can establish scope. It cannot establish any of these judgments. For a learner, record assistance, attempts, conditions and dates separately from correctness. Reserve independent competence for convergent evidence on changed tasks, including delayed performance and review of any required explanation.

