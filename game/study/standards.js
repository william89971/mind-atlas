// Baseline 0.10.0 audit. A resource link is an entry point, not a claim of mastery.
// Each row gives observable performance | existing support | missing evidence | integrative task.
(() => {
  const groups=[
    ['Mathematical reasoning','MIT 18.01SC and 18.06SC, Stanford CS109, Berkeley lower division',[
      ['Manipulate units, ratios and inequalities','functions rates','Signed quantities, scientific notation, inverse functions and unit conversions need independent practice.','Convert ms to seconds before comparing spike frequencies.'],
      ['Read exponents and logarithms','decay surprise','Derivations assume log rules and an intuitive grasp of limits.','Solve the same decay using natural and base-two logs.'],
      ['Differentiate a composition','slope tangent gradient','No systematic product, quotient, chain or multivariable rules.','Backpropagate a loss through two nonlinear transformations.'],
      ['Integrate a rate or density','integral','Only a quadratic and simple bounds. Missing probability densities, substitution and improper integrals.','Normalize a latency density and derive its median.'],
      ['Use vectors and matrices','dotread nullspace','Missing elimination, basis, rank, norms, orthogonality, covariance, eigenvectors and SVD.','Identify a redundant neural channel and show how noise affects rank.'],
      ['Analyze a dynamical system','relax euler stability stepbound','Missing phase portraits, coupled equations, nonlinear equilibria, stiffness and error control.','Separate oscillation caused by a step size from alternating social influence.'],
      ['Prove a discrete claim','logicform chartwork treecount','Missing induction, set functions, proof by contradiction and asymptotic bounds.','Prove a parser recurrence and justify its memory bound.'],
      ['Condition and marginalize','partition inverse bayes','Little multivariate probability, density estimation or treatment of prior sensitivity.','Invert an ambiguous word likelihood under two priors.'],
      ['Reason about random variables','sampling drift','Missing expectation laws, covariance derivation, binomial, Gaussian, CLT and sampling distribution sequence.','Derive sampling drift and simulate its variance.'],
      ['Quantify information','surprise mutual','Missing coding theorem, cross entropy, KL divergence and noisy-channel limits.','Compare decoding loss and information for reversed labels.']
    ]],
    ['Research methods & statistics','UCSD 14A/B, CMU 85-310, MIT 9.07, Oxford practical work',[
      ['Operationalize latent constructs','crossroads categories','No sustained measurement theory, reliability, construct validity or invariance analysis.','Test whether speed indexes learning equally across languages.'],
      ['Design a controlled experiment','assignment transfer','Little blocking, carryover, Latin squares, factorial design or explicit blinding.','Design a within-person attention interaction and a protocol for order effects.'],
      ['Audit research ethics','','Consent, withdrawal, accessibility, privacy, data governance and community authority lack a case-based module.','Redraft a sensitive study as a synthetic-data exercise.'],
      ['Describe a sample','sampling paired','Missing raw data cleaning, distributions, robust estimators, outliers and missingness analysis.','Compare means and medians after adding one long trial.'],
      ['Estimate uncertainty','paired sampling','Missing general interval construction, bootstrap, model assumptions and small-sample coverage.','Check how often simulated intervals contain a known difference.'],
      ['Test a hypothesis','transfer','A randomization example does not teach power, multiplicity, effect-size selection or equivalence tests.','Enumerate paired swaps and defend exchangeability.'],
      ['Fit explanatory statistics','fit','Missing linear and logistic regression diagnostics, interactions, repeated measures and hierarchical models.','Separate item variance from participant variance in reading times.'],
      ['Assess causal identification','assignment mixture standardize','Missing DAGs, colliders, mediation, selection, sensitivity analysis and interference designs.','Contrast peer influence with homophily and shared exposure.'],
      ['Compare scientific models','fit identify','No systematic likelihood, regularization, parameter recovery, posterior predictive checks or cross-validation.','Make two observationally equivalent models disagree on a new stimulus.'],
      ['Conduct reproducible research','inquiry transfer','No verified preregistration, independent replication, systematic review or supervised empirical project.','Hand a frozen analysis and data dictionary to a second analyst.']
    ]],
    ['Neuroscience','MIT 9.40, UCSD 107A–C, Neuronal Dynamics §§1–2,19',[
      ['Trace membrane transport','ions','Nernst coverage is narrow. Missing pumps, diffusion, glia, electrochemical gradients and conductance derivation.','Show which change affects equilibrium versus charging time.'],
      ['Explain a spike','impulses relax euler','Passive dynamics and resets do not explain voltage gates, refractory mechanisms or propagation.','Predict rate from threshold dynamics and contrast with sodium inactivation.'],
      ['Model synaptic integration','vesicles circuits','Missing receptor kinetics, dendritic location, shunting, neuromodulators and short-term plasticity.','Compare additive inhibition and reduced input resistance.'],
      ['Derive plasticity predictions','hebb plasticity','No STDP analysis, long-term potentiation experiments or synaptic consolidation mechanisms.','Compare firing correlations and task errors as learning signals.'],
      ['Localize pathways','localize','No sustained orientation in cortex, subcortex, spinal cord, connectivity or lesion syndromes.','Draw a lesion dissociation and specify a compensating circuit.'],
      ['Explain sensory and motor coding','','Missing receptive fields, transduction, population tuning, decoding, basal ganglia, cerebellum and feedback control.','Derive a direction decoder and compare to a linear classifier.'],
      ['Model network dynamics','circuits','Missing recurrent attractors, excitation–inhibition balance and working-memory persistence.','Predict the effect of removing recurrent feedback.'],
      ['Evaluate human neuroscience evidence','localize awareness','Missing EEG/fMRI signal formation, artifacts, temporal resolution, multiple comparisons and intervention limits.','Contrast reverse inference with causal necessity.'],
      ['Connect development, sleep and memory','savings','No cellular development, consolidation systems, sleep staging or neuropsychology sequence.','Predict retrieval effects under matched retention intervals.']
    ]],
    ['Cognitive psychology','UCSD 101A–C, Noba, NYU signal detection, Stroop',[
      ['Measure perception','rates criterion','Missing psychophysics, psychometric functions, thresholds, adaptation and perceptual organization.','Separate detection sensitivity from a payoff-induced shift.'],
      ['Test selective attention','selection control','A search slope cannot settle automaticity. Missing interference, cueing, divided attention and feature binding.','Decompose conflict in two attention contexts.'],
      ['Compare memory systems','savings decay fit','Missing working and long-term memory architectures, retrieval cues, source monitoring and false memory.','Design a recognition–recall dissociation with a criterion control.'],
      ['Model associative learning','plasticity','Missing blocking, extinction, conditioning controls and competing cue predictions.','Predict how a redundant cue acquires little associative strength.'],
      ['Explain executive control','control','Little inhibition, task switching, dual-task bottlenecks, strategies and speed–accuracy tradeoffs.','Compare policy and capacity accounts with joint accuracy and time.'],
      ['Model judgment and reasoning','monitor drift bounds','Missing base-rate neglect designs, heuristics, analogies, problem solving and framing effects.','Distinguish a norm violation from a misread problem.'],
      ['Study change over the lifespan','','Missing developmental designs, cohort effects, aging, theory of mind and conceptual change.','Separate maturation from repeated testing.'],
      ['Evaluate emotion and individual differences','','Missing affect, motivation, intelligence, individual reliability and psychometric bias.','Test a difference score for reliability before correlating it with ability.']
    ]],
    ['Computation & AI','Berkeley programming and discrete math, Stanford Symbolic Systems, MIT 9.40, Deep Learning ch. 6',[
      ['Write and debug programs','functions optimize','Starter functions do not systematically teach loops, indexing, exceptions, tests, modules and data input.','Implement an analysis twice and find an off-by-one error.'],
      ['Reason about algorithms','treecount chartwork','Missing recursion, stacks, queues, hash maps, graph traversal and complexity proofs.','Implement BFS and compare frontier memory with depth-first search.'],
      ['Explain formal computation','symbols','Missing automata, computability, symbolic search and knowledge representation.','Characterize strings recognized by a finite state machine.'],
      ['Train a statistical learner','learning gradient stepbound','Missing train/validation/test splits, regularization, leakage, baseline selection and imbalanced metrics.','Hold out lexical types rather than random rows.'],
      ['Train nonlinear networks','features gradient','No full chain rule, gradient checking, hidden-unit symmetry or generalization study.','Audit an analytic multilayer gradient numerically.'],
      ['Model sequential decisions','explore','Missing MDPs, Bellman equations, temporal differences, delayed credit and policy evaluation.','Separate reward learning from changes in choice temperature.'],
      ['Model sequences and representations','structure','Missing embeddings, recurrence, convolution, attention, transformers and architecture ablations.','Find a sentence pair requiring word order.'],
      ['Compare cognitive architectures','rolesmind levels','No implemented production system, planning architecture, comparative benchmark or bias audit.','Match errors across two implementations before claiming common mechanisms.']
    ]],
    ['Philosophy','Oxford PPL, Stanford Symbolic Systems, forall x, Stanford Encyclopedia of Philosophy',[
      ['Prove or refute an inference','logicform','Truth tables alone leave predicate logic, scope, natural deduction, soundness and completeness open.','Translate a neural claim and construct a finite countermodel.'],
      ['Distinguish evidence from explanation','inquiry','Missing epistemic justification, induction, underdetermination and inference to the best explanation.','State a bridge premise from decoding to representation.'],
      ['Argue about physical realization','rolesmind','No sustained comparison of dualism, physicalism, identity, supervenience and multiple realization.','Formalize type and token claims and give the strongest reply.'],
      ['Analyze conscious experience','awareness','Missing detailed arguments from knowledge, conceivability, access and report.','Identify a premise that a new discrimination experiment cannot settle.'],
      ['Explain representation','symbols meaning','Missing intentionality, externalism, mental content, embodiment and extended cognition.','Separate causal dependence on tools from constitution.'],
      ['Defend rational choice','valuation independence','Missing formal epistemology, decision under ignorance and causal versus evidential choice.','Defend a counterexample under a rival outcome description.'],
      ['Evaluate agency and AI','','Missing free will, identity over time, responsibility, personhood and AI ethics.','Distinguish functional ability from moral standing.']
    ]],
    ['Linguistics','UCSD 101C, Essentials of Linguistics 2e, NLTK chs. 3, 6 and 8',[
      ['Describe sound and sign','phonology','Missing acoustic cues, articulatory features, transcription, signed modalities, stress and tone.','Classify a contrast by gesture and voicing.'],
      ['Infer a sound system','phonology','Limited minimal pairs, complementary distribution, natural classes and ordering of rules.','Compare phonetic similarity with a learned category boundary.'],
      ['Infer morphological structure','','Missing morphemes, allomorphy, productivity, compounding and typological variation.','Predict plural realizations for unseen forms and audit exceptions.'],
      ['Analyze syntax','structure constituent treecount','Toy grammar lacks category diagnostics, agreement, dependencies, movement and competing analyses.','Test an ambiguity with a constituency probe.'],
      ['Reason about meaning and use','meaning','Missing compositional semantics, entailment, quantifier scope, presupposition and discourse.','Distinguish scope ambiguity from implicature.'],
      ['Study acquisition and processing','','Missing child learning, bilingualism, reading, sentence processing and neurolinguistic evidence.','Design a novel-word test with an age-appropriate response.'],
      ['Work across communities','categories','Missing variation, endangered languages, signed language diversity, reclamation and corpus consent.','Negotiate locally appropriate labels and document missing contexts.'],
      ['Implement language models','chartwork','Missing tokenization, n-grams, tagging, smoothing and corpus evaluation.','Compare memorization and a rule on held-out types.']
    ]],
    ['Anthropology & culture','UCSD 102A–C, Henrich et al., Mesoudi, Networks Crowds and Markets',[
      ['Interpret ethnographic evidence','categories artifacts','Missing field notes, interviewing, reflexivity, emic and etic categories, reciprocity and governance.','Compare an observer code with a locally meaningful distinction.'],
      ['Explain human evolution','','Missing comparative cognition, phylogeny, adaptation, ecology and gene–culture interaction.','Contrast a learning explanation with a proposed adaptation.'],
      ['Analyze cultural learning','conventions','Little imitation versus emulation, teaching, prestige, drift and cumulative transmission.','Construct a neutral transmission null and estimate its variability.'],
      ['Reason about cooperation','','Missing kinship, reciprocity, punishment, public goods, signaling and institution-level explanations.','Predict how repeated interaction changes a coordination problem.'],
      ['Measure social cognition','witnesses','Missing shared intentions, perspective taking, attribution and culturally variable task demands.','Audit whether witnesses interpret the task identically.'],
      ['Model distributed cognition','artifacts edges conserve','Missing tool-use observation, network identification and collective intelligence evaluation.','Change information routing while holding individual evidence fixed.'],
      ['Test generalizability','categories standardize','Missing translation equivalence, recruitment coverage, multi-site inference and participatory interpretation.','Set a defensible target population before aggregating group estimates.']
    ]]
  ];
  globalThis.AcademicStandards=groups;
})();
