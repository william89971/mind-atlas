# Mind Atlas 0.12 · Competency review

This is an internal curriculum comparison. See the [benchmark and study plan](CURRICULUM.md), [source review](REFERENCES-012.md) and [previous audit](COMPETENCIES-011.md). Each row is a partial or planned competency. Links indicate places to practice relevant skills. A dash means this register identifies no direct activity for that column. Transfer prompts are review targets, including tasks still to build. No row implies independent certification.

Generate with `node agents/academic-map.mjs --write` after reviewing the task order. The application exports the same baseline coordinates and lesson links from Skills & gaps.

## Mathematical reasoning

MIT 18.01SC and 18.06SC, Stanford CS109, Berkeley lower division

| Exit task | Prior entry points | Added application | Transfer prompt | Evidence still needed |
| --- | --- | --- | --- | --- |
| Manipulate units, ratios and inequalities | [functions](../game/study/index.html#unit/functions), [rates](../game/study/index.html#unit/rates), [neuro workshop](../game/study/index.html#work/neuro) | — | Convert ms to seconds before comparing spike frequencies. | Propagate unit conversions and inequalities through noisy measurements. |
| Read exponents and logarithms | [decay](../game/study/index.html#unit/decay), [surprise](../game/study/index.html#unit/surprise), [neuro workshop](../game/study/index.html#work/neuro) | — | Solve the same decay using natural and base-two logs. | Solve logarithmic and exponential inverse problems across unit systems. |
| Differentiate a composition | [slope](../game/study/index.html#unit/slope), [tangent](../game/study/index.html#unit/tangent), [gradient](../game/study/index.html#unit/gradient), [computation workshop](../game/study/index.html#work/computation) | [slices](../game/study/index.html#unit/slices), [pathslope](../game/study/index.html#unit/pathslope) | Backpropagate a loss through two nonlinear transformations. | Prove product and chain rules with domain conditions. Extend to Jacobians. |
| Integrate a rate or density | [integral](../game/study/index.html#unit/integral) | — | Normalize a latency density and derive its median. | Normalize a continuous density and bound quadrature error. |
| Use vectors and matrices | [dotread](../game/study/index.html#unit/dotread), [nullspace](../game/study/index.html#unit/nullspace), [computation workshop](../game/study/index.html#work/computation) | [columns](../game/study/index.html#unit/columns), [readout](../game/study/index.html#unit/readout) | Identify a redundant neural channel and show how noise affects rank. | Prove rank results, solve general systems, analyze conditioning and eigenvectors. |
| Analyze a dynamical system | [relax](../game/study/index.html#unit/relax), [euler](../game/study/index.html#unit/euler), [stability](../game/study/index.html#unit/stability), [stepbound](../game/study/index.html#unit/stepbound), [neuro workshop](../game/study/index.html#work/neuro) | — | Separate oscillation caused by a step size from alternating social influence. | Classify equilibria and stability in coupled nonlinear systems. |
| Prove a discrete claim | [logicform](../game/study/index.html#unit/logicform), [chartwork](../game/study/index.html#unit/chartwork), [treecount](../game/study/index.html#unit/treecount), [mind workshop](../game/study/index.html#work/mind) | — | Prove a parser recurrence and justify its memory bound. | Develop induction, invariants and proofs of termination. |
| Condition and marginalize | [partition](../game/study/index.html#unit/partition), [inverse](../game/study/index.html#unit/inverse), [bayes](../game/study/index.html#unit/bayes) | [backdoor](../game/study/index.html#unit/backdoor), [collide](../game/study/index.html#unit/collide), [boundaries](../game/study/index.html#unit/boundaries) | Invert an ambiguous word likelihood under two priors. | Derive conditional densities and compare hierarchical probability models. |
| Reason about random variables | [sampling](../game/study/index.html#unit/sampling), [drift](../game/study/index.html#unit/drift), [psych workshop](../game/study/index.html#work/psych), [culture workshop](../game/study/index.html#work/culture) | [resampling](../game/study/index.html#unit/resampling), [copyroutes](../game/study/index.html#unit/copyroutes) | Derive sampling drift and simulate its variance. | Derive covariance for dependent samples and distinguish sampling distributions. |
| Quantify information | [surprise](../game/study/index.html#unit/surprise), [mutual](../game/study/index.html#unit/mutual) | — | Compare decoding loss and information for reversed labels. | Estimate entropy under sparse observations and quantify bias. |

## Research methods & statistics

UCSD 14A/B, CMU 85-310, MIT 9.07, Oxford practical work

| Exit task | Prior entry points | Added application | Transfer prompt | Evidence still needed |
| --- | --- | --- | --- | --- |
| Operationalize latent constructs | [crossroads](../game/study/index.html#unit/crossroads), [categories](../game/study/index.html#unit/categories), [psych workshop](../game/study/index.html#work/psych), [culture workshop](../game/study/index.html#work/culture), [ethics case](../game/study/index.html#work/ethics) | [habituate](../game/study/index.html#unit/habituate) | Test whether speed indexes learning equally across languages. | Establish test reliability and measurement invariance. |
| Design a controlled experiment | [assignment](../game/study/index.html#unit/assignment), [transfer](../game/study/index.html#unit/transfer), [psych workshop](../game/study/index.html#work/psych) | [backdoor](../game/study/index.html#unit/backdoor), [habituate](../game/study/index.html#unit/habituate) | Design a within-person attention interaction and a protocol for order effects. | Design blocked and factorial assignments with attrition and carryover. |
| Audit research ethics | [ethics case](../game/study/index.html#work/ethics) | — | Redraft a sensitive study as a synthetic-data exercise. | Practice consent, data stewardship and community consultation under supervision. |
| Describe a sample | [sampling](../game/study/index.html#unit/sampling), [paired](../game/study/index.html#unit/paired) | [resampling](../game/study/index.html#unit/resampling) | Compare means and medians after adding one long trial. | Diagnose skew, missing observations and outliers in raw records. |
| Estimate uncertainty | [paired](../game/study/index.html#unit/paired), [sampling](../game/study/index.html#unit/sampling) | [resampling](../game/study/index.html#unit/resampling) | Check how often simulated intervals contain a known difference. | Compare bootstrap coverage with analytical alternatives in clustered samples. |
| Test a hypothesis | [transfer](../game/study/index.html#unit/transfer), [psych workshop](../game/study/index.html#work/psych) | — | Enumerate paired swaps and defend exchangeability. | Plan power and error control for multiple comparisons. |
| Fit explanatory statistics | [fit](../game/study/index.html#unit/fit) | [shrink](../game/study/index.html#unit/shrink), [reconstruct](../game/study/index.html#unit/reconstruct) | Separate item variance from participant variance in reading times. | Diagnose residuals and fit generalized and multilevel models. |
| Assess causal identification | [assignment](../game/study/index.html#unit/assignment), [mixture](../game/study/index.html#unit/mixture), [standardize](../game/study/index.html#unit/standardize), [ethics case](../game/study/index.html#work/ethics) | [backdoor](../game/study/index.html#unit/backdoor), [collide](../game/study/index.html#unit/collide) | Contrast peer influence with homophily and shared exposure. | Apply d-separation, defend adjustment sets and analyze sensitivity to hidden causes. |
| Compare scientific models | [fit](../game/study/index.html#unit/fit), [identify](../game/study/index.html#unit/identify), [neuro workshop](../game/study/index.html#work/neuro), [language workshop](../game/study/index.html#work/language) | [shrink](../game/study/index.html#unit/shrink), [reconstruct](../game/study/index.html#unit/reconstruct) | Make two observationally equivalent models disagree on a new stimulus. | Implement nested validation and parameter recovery on unfamiliar data. |
| Conduct reproducible research | [inquiry](../game/study/index.html#unit/inquiry), [transfer](../game/study/index.html#unit/transfer), [computation workshop](../game/study/index.html#work/computation), [culture workshop](../game/study/index.html#work/culture) | [reconstruct](../game/study/index.html#unit/reconstruct) | Hand a frozen analysis and data dictionary to a second analyst. | Reproduce a complete pipeline from raw data with independent provenance review. |

## Neuroscience

MIT 9.40, UCSD 107A–C, Neuronal Dynamics §§1–2,19

| Exit task | Prior entry points | Added application | Transfer prompt | Evidence still needed |
| --- | --- | --- | --- | --- |
| Trace membrane transport | [ions](../game/study/index.html#unit/ions) | — | Show which change affects equilibrium versus charging time. | Derive equilibrium potentials and compare transport, channels and glial regulation. |
| Explain a spike | [impulses](../game/study/index.html#unit/impulses), [relax](../game/study/index.html#unit/relax), [euler](../game/study/index.html#unit/euler), [neuro workshop](../game/study/index.html#work/neuro) | — | Predict rate from threshold dynamics and contrast with sodium inactivation. | Implement conductance dynamics against published spike traces. |
| Model synaptic integration | [vesicles](../game/study/index.html#unit/vesicles), [circuits](../game/study/index.html#unit/circuits) | — | Compare additive inhibition and reduced input resistance. | Fit synaptic kernels and model spatial integration. |
| Derive plasticity predictions | [hebb](../game/study/index.html#unit/hebb), [plasticity](../game/study/index.html#unit/plasticity) | — | Compare firing correlations and task errors as learning signals. | Contrast timing-dependent and rate-based learning on recordings. |
| Localize pathways | [localize](../game/study/index.html#unit/localize), [mind workshop](../game/study/index.html#work/mind) | — | Draw a lesion dissociation and specify a compensating circuit. | Identify anatomy on new images and reason about lesions and connectivity. |
| Explain sensory and motor coding | — | [readout](../game/study/index.html#unit/readout) | Derive a direction decoder and compare to a linear classifier. | Compare decoders on held-out population recordings and estimate uncertainty. |
| Model network dynamics | [circuits](../game/study/index.html#unit/circuits) | — | Predict the effect of removing recurrent feedback. | Analyze attractors and perturb a recurrent circuit. |
| Evaluate human neuroscience evidence | [localize](../game/study/index.html#unit/localize), [awareness](../game/study/index.html#unit/awareness), [mind workshop](../game/study/index.html#work/mind) | [readout](../game/study/index.html#unit/readout) | Contrast reverse inference with causal necessity. | Handle imaging artifacts and distinguish measurement modalities. |
| Connect development, sleep and memory | [savings](../game/study/index.html#unit/savings) | — | Predict retrieval effects under matched retention intervals. | Connect maturation and sleep to competing consolidation accounts. |

## Cognitive psychology

UCSD 101A–C, Noba, NYU signal detection, Stroop

| Exit task | Prior entry points | Added application | Transfer prompt | Evidence still needed |
| --- | --- | --- | --- | --- |
| Measure perception | [rates](../game/study/index.html#unit/rates), [criterion](../game/study/index.html#unit/criterion) | — | Separate detection sensitivity from a payoff-induced shift. | Estimate psychometric functions with lapse and response biases. |
| Test selective attention | [selection](../game/study/index.html#unit/selection), [control](../game/study/index.html#unit/control), [psych workshop](../game/study/index.html#work/psych) | — | Decompose conflict in two attention contexts. | Model feature and conjunction costs with trial-level variation. |
| Compare memory systems | [savings](../game/study/index.html#unit/savings), [decay](../game/study/index.html#unit/decay), [fit](../game/study/index.html#unit/fit) | [reconstruct](../game/study/index.html#unit/reconstruct) | Design a recognition–recall dissociation with a criterion control. | Dissociate retrieval, storage and interference across people. |
| Model associative learning | [plasticity](../game/study/index.html#unit/plasticity) | — | Predict how a redundant cue acquires little associative strength. | Fit rival learning models to behavioral trajectories with recovery tests. |
| Explain executive control | [control](../game/study/index.html#unit/control), [psych workshop](../game/study/index.html#work/psych) | — | Compare policy and capacity accounts with joint accuracy and time. | Separate executive control from speed and task familiarity. |
| Model judgment and reasoning | [monitor](../game/study/index.html#unit/monitor), [drift](../game/study/index.html#unit/drift), [bounds](../game/study/index.html#unit/bounds) | — | Distinguish a norm violation from a misread problem. | Test reasoning accounts on unfamiliar distributions and framing. |
| Study change over the lifespan | — | [habituate](../game/study/index.html#unit/habituate) | Separate maturation from repeated testing. | Analyze longitudinal growth with attrition and cohort effects. |
| Evaluate emotion and individual differences | — | — | Test a difference score for reliability before correlating it with ability. | Evaluate scale construction, latent factors and emotion measurement. |

## Computation & AI

Berkeley programming and discrete math, Stanford Symbolic Systems, MIT 9.40, Deep Learning ch. 6

| Exit task | Prior entry points | Added application | Transfer prompt | Evidence still needed |
| --- | --- | --- | --- | --- |
| Write and debug programs | [functions](../game/study/index.html#unit/functions), [optimize](../game/study/index.html#unit/optimize), [computation workshop](../game/study/index.html#work/computation) | — | Implement an analysis twice and find an off-by-one error. | Build and debug a data pipeline with functions, tests and multiple data structures. |
| Reason about algorithms | [treecount](../game/study/index.html#unit/treecount), [chartwork](../game/study/index.html#unit/chartwork) | — | Implement BFS and compare frontier memory with depth-first search. | Prove complexity bounds and implement graph search and recursion. |
| Explain formal computation | [symbols](../game/study/index.html#unit/symbols) | — | Characterize strings recognized by a finite state machine. | Construct automata and reason about computability. |
| Train a statistical learner | [learning](../game/study/index.html#unit/learning), [gradient](../game/study/index.html#unit/gradient), [stepbound](../game/study/index.html#unit/stepbound), [computation workshop](../game/study/index.html#work/computation), [language workshop](../game/study/index.html#work/language) | [slices](../game/study/index.html#unit/slices), [shrink](../game/study/index.html#unit/shrink) | Hold out lexical types rather than random rows. | Audit data leakage, discrimination and calibration on external data. |
| Train nonlinear networks | [features](../game/study/index.html#unit/features), [gradient](../game/study/index.html#unit/gradient), [computation workshop](../game/study/index.html#work/computation) | [pathslope](../game/study/index.html#unit/pathslope) | Audit an analytic multilayer gradient numerically. | Derive batched gradients and train a multilayer network on an independent split. |
| Model sequential decisions | [explore](../game/study/index.html#unit/explore) | — | Separate reward learning from changes in choice temperature. | Compare model-based control with learned action values under exploration. |
| Model sequences and representations | [structure](../game/study/index.html#unit/structure) | [boundaries](../game/study/index.html#unit/boundaries) | Find a sentence pair requiring word order. | Implement contextual sequence models and compare attention mechanisms. |
| Compare cognitive architectures | [rolesmind](../game/study/index.html#unit/rolesmind), [levels](../game/study/index.html#unit/levels) | — | Match errors across two implementations before claiming common mechanisms. | Fit competing symbolic and distributed architectures to error and timing data. |

## Philosophy

Oxford PPL, Stanford Symbolic Systems, forall x, Stanford Encyclopedia of Philosophy

| Exit task | Prior entry points | Added application | Transfer prompt | Evidence still needed |
| --- | --- | --- | --- | --- |
| Prove or refute an inference | [logicform](../game/study/index.html#unit/logicform), [mind workshop](../game/study/index.html#work/mind) | [preempt](../game/study/index.html#unit/preempt), [collide](../game/study/index.html#unit/collide) | Translate a neural claim and construct a finite countermodel. | Construct formal derivations with quantified premises and variable binding. |
| Distinguish evidence from explanation | [inquiry](../game/study/index.html#unit/inquiry) | [backdoor](../game/study/index.html#unit/backdoor), [preempt](../game/study/index.html#unit/preempt), [collide](../game/study/index.html#unit/collide), [inheritance](../game/study/index.html#unit/inheritance) | State a bridge premise from decoding to representation. | Defend causal judgments under alternative structural assumptions and omissions. |
| Argue about physical realization | [rolesmind](../game/study/index.html#unit/rolesmind), [mind workshop](../game/study/index.html#work/mind) | — | Formalize type and token claims and give the strongest reply. | Sustain an argument about realization against multiple objections. |
| Analyze conscious experience | [awareness](../game/study/index.html#unit/awareness) | — | Identify a premise that a new discrimination experiment cannot settle. | Contrast phenomenal and access accounts under conflicting evidence. |
| Explain representation | [symbols](../game/study/index.html#unit/symbols), [meaning](../game/study/index.html#unit/meaning) | — | Separate causal dependence on tools from constitution. | Analyze content, reference and misrepresentation across theories. |
| Defend rational choice | [valuation](../game/study/index.html#unit/valuation), [independence](../game/study/index.html#unit/independence) | — | Defend a counterexample under a rival outcome description. | Connect preference axioms to representation results and empirical violations. |
| Evaluate agency and AI | — | — | Distinguish functional ability from moral standing. | Evaluate agency, responsibility and evidence for machine understanding. |

## Linguistics

UCSD 101C, Essentials of Linguistics 2e, NLTK chs. 3, 6 and 8

| Exit task | Prior entry points | Added application | Transfer prompt | Evidence still needed |
| --- | --- | --- | --- | --- |
| Describe sound and sign | [phonology](../game/study/index.html#unit/phonology) | — | Classify a contrast by gesture and voicing. | Transcribe acoustic and signed language data with independent checks. |
| Infer a sound system | [phonology](../game/study/index.html#unit/phonology), [language workshop](../game/study/index.html#work/language) | — | Compare phonetic similarity with a learned category boundary. | Infer phonemic contrasts and alternations in an unfamiliar corpus. |
| Infer morphological structure | [language workshop](../game/study/index.html#work/language) | — | Predict plural realizations for unseen forms and audit exceptions. | Analyze productivity and allomorphy in multilingual corpora. |
| Analyze syntax | [structure](../game/study/index.html#unit/structure), [constituent](../game/study/index.html#unit/constituent), [treecount](../game/study/index.html#unit/treecount) | — | Test an ambiguity with a constituency probe. | Test syntactic constraints and incremental predictions on novel structures. |
| Reason about meaning and use | [meaning](../game/study/index.html#unit/meaning), [mind workshop](../game/study/index.html#work/mind) | — | Distinguish scope ambiguity from implicature. | Derive semantic composition and pragmatic inferences across contexts. |
| Study acquisition and processing | [language workshop](../game/study/index.html#work/language) | [boundaries](../game/study/index.html#unit/boundaries) | Design a novel-word test with an age-appropriate response. | Evaluate developmental acquisition mechanisms with real listener data. |
| Work across communities | [categories](../game/study/index.html#unit/categories), [ethics case](../game/study/index.html#work/ethics) | — | Negotiate locally appropriate labels and document missing contexts. | Develop community-governed documentation and language comparison. |
| Implement language models | [chartwork](../game/study/index.html#unit/chartwork) | [boundaries](../game/study/index.html#unit/boundaries) | Compare memorization and a rule on held-out types. | Evaluate corpus models on a held-out distribution with principled baselines. |

## Anthropology & culture

UCSD 102A–C, Henrich et al., Mesoudi, Networks Crowds and Markets

| Exit task | Prior entry points | Added application | Transfer prompt | Evidence still needed |
| --- | --- | --- | --- | --- |
| Interpret ethnographic evidence | [categories](../game/study/index.html#unit/categories), [artifacts](../game/study/index.html#unit/artifacts), [culture workshop](../game/study/index.html#work/culture) | — | Compare an observer code with a locally meaningful distinction. | Practice field notes, reflexivity and qualitative coding with oversight. |
| Explain human evolution | — | [inheritance](../game/study/index.html#unit/inheritance) | Contrast a learning explanation with a proposed adaptation. | Compare primate, archaeological and developmental evidence for evolutionary claims. |
| Analyze cultural learning | [conventions](../game/study/index.html#unit/conventions), [culture workshop](../game/study/index.html#work/culture) | [copyroutes](../game/study/index.html#unit/copyroutes), [inheritance](../game/study/index.html#unit/inheritance) | Construct a neutral transmission null and estimate its variability. | Infer transmission networks from observed adoption and exposure. |
| Reason about cooperation | — | — | Predict how repeated interaction changes a coordination problem. | Distinguish repeated interaction, kinship and institutional accounts. |
| Measure social cognition | [witnesses](../game/study/index.html#unit/witnesses) | — | Audit whether witnesses interpret the task identically. | Validate social cognition measures across populations. |
| Model distributed cognition | [artifacts](../game/study/index.html#unit/artifacts), [edges](../game/study/index.html#unit/edges), [conserve](../game/study/index.html#unit/conserve) | [copyroutes](../game/study/index.html#unit/copyroutes) | Change information routing while holding individual evidence fixed. | Trace information through people, artifacts and institutions in a field case. |
| Test generalizability | [categories](../game/study/index.html#unit/categories), [standardize](../game/study/index.html#unit/standardize), [culture workshop](../game/study/index.html#work/culture), [ethics case](../game/study/index.html#work/ethics) | [inheritance](../game/study/index.html#unit/inheritance) | Set a defensible target population before aggregating group estimates. | Defend transport using measurement equivalence and community-specific evidence. |
