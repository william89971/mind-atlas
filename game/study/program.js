// Each task has independent practice, delayed-transfer and exam forms.
// Numeric answers are proportions unless the question asks for another unit.
(() => {
  const papers={
    mit:['Neural computation · lecture notes','MIT 9.40 · Spring 2018','https://ocw.mit.edu/courses/9-40-introduction-to-neural-computation-spring-2018/pages/lecture-notes/','Course materials',
      'Can one straight boundary express exclusive OR?',
      'The course moves from neuronal integration to perceptrons, linear separability and two-layer networks. In exclusive OR, opposite corners share a label. Any line separating the two positive corners from both negatives would need to separate the intersecting diagonals.',
      'Sketch the four inputs and show how hidden OR and NAND features give a separable representation.'],
    wolfe:['Rare items often missed in visual searches','Wolfe, Horowitz & Kenner · Nature 435, 439–440 (2005)','https://doi.org/10.1038/435439a','Empirical · abstract and figure description',
      'If targets become rarer, must perception itself deteriorate? Predict a change in misses and false alarms.',
      'In a visual search task, observers missed targets more often under low prevalence. A miss rate describes trials where a target was present. It cannot alone distinguish a stricter criterion from worse discriminability.',
      'Compare prevalence blocks with matched target quality, record false alarms and response times, and counterbalance block order. Would shortening search time mimic your prediction?'],
    methods:['Calculation of signal detection theory measures','Stanislaw & Todorov · Behavior Research Methods, Instruments, & Computers 31, 137–149 (1999)','https://doi.org/10.3758/BF03207704','Methods paper',
      'What happens to inverse normal scores for an observed proportion of zero?',
      'The paper surveys how to calculate sensitivity and response bias. An inverse normal transform diverges at zero and one. This studio states its finite-sample correction explicitly so estimates can be reproduced.',
      'Compare two sample sizes with zero false alarms. Why should sample size matter?'],
    heeger:['Signal Detection Theory','David Heeger · NYU perception lecture','https://www.cns.nyu.edu/~david/courses/perception/lecturenotes/sdt/sdt.html','Mathematical model',
      'Can two people detect equally well while saying yes at different rates?',
      'A threshold partitions two distributions of internal response. The ROC traces hits against false alarms for different thresholds. Its shape depends on the assumed distributions.',
      'Construct two operating points for the same separation. Which observations would challenge the equal-variance assumption?'],
    wilson:['Confidence intervals for proportions','NIST/SEMATECH · e-Handbook §7.2.4.1','https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm','Statistical reference',
      'Would ten successes out of ten establish certainty?',
      'The Wilson interval comes from inverting a score test. Its lower endpoint can fall below one even after a perfect sample. Coverage concerns repetitions under a sampling model.',
      'Which independence assumption would fail if trials were nested within observers?'],
    neuron:['Integrate-and-fire models','Gerstner, Kistler, Naud & Paninski · Neuronal Dynamics §1.3','https://neuronaldynamics.epfl.ch/online/Ch1.S3.html','Mechanistic model',
      'What happens when a second input arrives before the first decays?',
      'Subthreshold integration and a discrete threshold event can be modeled separately. A reset replaces the spike waveform. A fit to a firing rate need not identify a specific circuit.',
      'Contrast injecting more current with changing the membrane time constant. Which experiment distinguishes them?'],
    iris:['Iris','R. Fisher · UCI Machine Learning Repository (1936)','https://doi.org/10.24432/C56C76','Empirical dataset · CC BY 4.0',
      'Which species might overlap in petal length? Choose a cutoff before looking at the test fold.',
      'The original file has 150 observations and four features. This adaptation uses petal length in cm for rows 51–150 of iris.data, versicolor and virginica. We excluded setosa. Order is retained. License at creativecommons.org/licenses/by/4.0/.',
      'Compare training and held-out errors. Explain why selecting the best cutoff on the test set makes that test optimistic.'],
    tan:['Integration of Visual and Linguistic Information in Spoken Language Comprehension','Tanenhaus et al. · Science (1995)','https://doi.org/10.1126/science.7777863','Empirical · abstract',
      'How early might a visible scene change what a listener expects?',
      'The authors tracked eye movements during spoken instructions involving real objects. They report early effects of visual context on recognition and syntactic processing. A gaze is an indirect measurement.',
      'Hold the recording fixed and vary the scene. What nonlinguistic visual preference could change gaze?'],
    sep:['Underdetermination of Scientific Theory','Stanford Encyclopedia of Philosophy','https://plato.stanford.edu/entries/scientific-underdetermination/','Philosophical analysis',
      'If a model predicts every observation so far, what follows about its truth?',
      'Different hypotheses can fit available evidence. An apparent refutation can depend on assumptions about measurement or background conditions. Local ambiguity need not imply that no future test can discriminate.',
      'Name one auxiliary assumption in the two-door-rule thought experiment. Can you change it to rescue a failed account?'],
    crowd:['How social influence can undermine the wisdom of crowd effect','Lorenz et al. · PNAS (2011)','https://doi.org/10.1073/pnas.1008636108','Empirical · abstract',
      'Would a narrower distribution of estimates guarantee a more accurate group?',
      'Across repeated estimation rounds with 144 participants, access to others’ estimates reduced diversity without improving collective error in the reported setting. This does not establish a universal effect of social learning.',
      'Contrast public agreement and private belief. Propose a field observation and a private elicitation method that could separate them.'],
    turing:['Computing Machinery and Intelligence','A. M. Turing · Mind 59, 433–460 (1950)','https://doi.org/10.1093/mind/LIX.236.433','Historical proposal · conceptual guide',
      'If two systems produce the same conversation, what can an observer infer about their internal organization?',
      'Turing reframed a broad question about machine thought through an imitation game. A behavioral criterion makes performance discussable, while leaving philosophical questions about understanding open. This is a historical proposal, not a validated consciousness test.',
      'Write an argument for behavioral evidence, then name an alternative mechanism consistent with exactly the same replies.'],
    roles:['Role play with large language models','Shanahan, McDonell & Reynolds · Nature (2023)','https://doi.org/10.1038/s41586-023-06647-8','Emerging debate · perspective',
      'Does using the first person establish a stable self-model?',
      'The authors propose role play as a way to describe dialogue without automatically attributing human mental states. This is an interpretive proposal about behavior. It does not settle the question of subjective experience.',
      'Compare the role-play account with a persistent-belief account. Specify a change in context and the predictions that would make your comparison informative.'],
    rl:['Reinforcement Learning: An Introduction','Sutton & Barto · 2nd edition, chapter 2','http://incompleteideas.net/book/the-book-2nd.html','Computational reference',
      'How should a surprising reward change the value of an action?',
      'A fixed step size gives greater weight to recent rewards. In a bandit the learner estimates action values without modeling a sequence of future states.',
      'What changes when rewards drift over time? Compare a running average with a constant learning rate.']
  };
  const units=[
    {
      id:'rates',title:'What counts as a hit?',stage:'Foundations',requires:[],lab:'detect',refs:['wolfe','heeger'],code:'rate',
      objective:'Turn a yes/no judgment into four counts and compute two conditional rates.',
      hook:'A bird recorder flags 9 calls in a night. Is it good at hearing birds? You need to know when a bird actually called, including the calls the recorder missed.',
      predict:'Keep the sound quality fixed. If the recorder says yes more readily, what happens to hits and false alarms?',
      challenge:'Run the baseline. Lower the decision threshold from 1 to 0. Keep separation, sample size and seed fixed. Run again and compare both rates.',
      ideas:[
        ['Define the event','A trial is one observation. Label the truth independently of the response. A yes on a signal trial is a hit. A no is a miss. A yes on a blank trial is a false alarm. A no on a blank is a correct rejection. Without a trusted reference, agreement alone cannot establish accuracy.'],
        ['Divide by opportunities','P(yes | signal) reads “probability of yes given signal.” Restrict attention to signal trials and divide hits by all such trials. For false alarms, change the denominator to blanks. A proportion of 0.25 means one in four or 25%.'],
        ['Work it out','If 8 calls are caught and 2 missed, H = 8/(8+2) = 0.8. With 3 false alarms and 12 correct rejections, F = 3/(3+12) = 0.2. The fraction of yes responses that were real calls is 8/11, a third quantity.']
      ],formula:'H = hits / (hits + misses)     F = false alarms / (false alarms + correct rejections)',
      takeaway:'Lowering the threshold can admit observations from both groups. A rise in hits alone is ambiguous. A small finite sample can show no change even when model probabilities change.',
      status:'Definitions are exact. Target rarity effects are empirical and task dependent. The simulation does not reproduce the visual search protocol.',
      write:'A second recorder flags every trial. Explain its hit and false alarm rates, then explain how it could look accurate during a busy chorus.',
      rubric:'Both rates are 1. Accuracy then equals prevalence. State why blank trials are necessary and why prevalence changes overall accuracy.',
      tasks:[['A listener reports 12 hits, 3 misses and 5 false alarms. Find H.',.8,'There were 15 signal trials. Divide 12 by 15.'],['A fraud filter makes 6 false alarms and 34 correct rejections. Find F.',.15,'Only the 40 legitimate items form the denominator.'],['A reader misses 7 of 28 present words. Find H.',.75,'Subtract the 7 misses before dividing by 28.']]
    },
    {
      id:'criterion',title:'Separate sensitivity from bias',stage:'Mechanism',requires:['rates'],lab:'detect',refs:['heeger','methods','neuron'],code:'accumulate',
      objective:'Derive d′ under the equal-variance Gaussian model and interpret an ROC curve.',
      hook:'One observer waits for a strong impression. Another responds to a faint trace. Distinct choices can arise from the same sensory evidence.',
      predict:'Will lowering the criterion move the operating point along one curve or onto a different curve?',
      challenge:'Hold separation at 1.5 and compare thresholds 0 and 2. Then hold the threshold at 2 and raise separation. Compare the model point and sampled counts.',
      ideas:[
        ['Two ways to get more hits','A faint knock can sound like a pipe cooling. You hear some degree of evidence, then decide whether to answer. Expecting a visitor might lower the amount you require without changing what you hear. Louder knocks could change the evidence itself. Hold the sound fixed and vary the cost of missing a visitor. Which explanation predicts a change in false alarms?'],
      ['Build a scale for hidden evidence','Across repeated blank trials suppose evidence forms a symmetric bell curve. Set the blank mean to zero and measure distance in blank standard deviations, a typical spread around that mean. This choice fixes the units. Assume signal trials follow the same normal shape shifted right by d′ units, with the same spread. Say yes for evidence at or above k. Only responses and trial labels are observed.'],
      ['Read the shaded area','Φ(a) is the proportion of the standard normal curve to the left of a. A false alarm occupies the right tail beyond k, so F = 1 − Φ(k) = Φ(−k) by symmetry. For a signal, recenter by subtracting d′ from every position, including the cutoff. The same argument gives H = Φ(d′ − k). Sweep k and plot H vertically against F horizontally to trace a receiver operating characteristic, or ROC.'],
      ['Recover separation from two rates','The inverse function z answers a backwards question. At what position is the specified fraction below us? Now z(H) = d′ − k and z(F) = −k. Subtracting cancels the cutoff. For H ≈ .8413 and F ≈ .1587, positions +1 and −1 imply d′ ≈ 2 and k ≈ 1. The midpoint lies at d′/2. Relative bias c = k − d′/2 is therefore zero, even with a positive cutoff.'],
      ['Try to break the inference','If a sample has no false alarms, z(0) has no finite value. Ten correct rejections do not establish perfect population performance. Report counts, justify any correction and test sensitivity to it. If the two spreads differ, subtraction no longer generally removes k. Compare several response policies before treating d′ as invariant.']
      ],formula:'d′ = z(H) − z(F)     c = −[z(H) + z(F)] / 2',
      takeaway:'A more conservative criterion moves down and left on a fixed ROC. Increasing separation changes the curve. The sample estimate can move by chance.',
      status:'Classical model, conditional on Gaussian evidence and equal variance. A single operating point cannot establish those assumptions. A neuron threshold and a decision criterion play different explanatory roles.',
      write:'Derive the cancellation of k. Give an alternative explanation for fewer hits and sketch what should happen to false alarms.',
      rubric:'Use both inverse transforms. Distinguish a stricter threshold from reduced separation at fixed k. State that unequal variance can make the usual estimate criterion dependent.',
      tasks:[['z(H) = 1.2 and z(F) = −0.4. Find d′.',1.6,'Subtract the negative value.'],['Two z scores are 0.3 and −1.1 for hits and false alarms. Find d′.',1.4,'Compute 0.3 − (−1.1).'],['An observer has d′ = 2.4 and k = 1.5. Find the midpoint bias c.',.3,'The midpoint is 1.2. Subtract it from k.']]
    },
    {
      id:'sampling',title:'How much evidence is enough?',stage:'Statistics',requires:['rates'],lab:'detect',refs:['wilson','methods'],code:'rate',
      objective:'Quantify sampling variability and identify an invalid unit of analysis.',
      hook:'A perfect ten trials can be compatible with an imperfect detector. Repeating a measurement increases precision only under defensible sampling assumptions.',
      predict:'If you quadruple independent trials, by what factor should a typical standard error change?',
      challenge:'Compare 20 and 80 trials per group. Then change only the seed. Separate the fixed population rate from observed rates and Wilson bounds.',
      ideas:[
        ['Build a sampling model','Code a hit as 1 and a miss as 0. For independent trials with constant success probability p the mean is p and variance is p(1−p). The variance of the sum is n times this. Dividing the sum by n divides variance by n².'],
        ['Measure precision','Standard error is the standard deviation of an estimator over repetitions. At p = .5 and n = 25, SE = √(.25/25) = .10. Quadrupling n halves this quantity. Substituting a sample rate of 0 produces a misleading zero estimated error.'],
        ['Invert a test','Wilson limits collect candidate probabilities p satisfying (observed − p)² ≤ 1.96² p(1−p)/n. Solve the resulting quadratic for its endpoints. Over repeated independent samples a nominal 95% procedure aims to include the true value about 95% of the time. Actual coverage varies.']
      ],formula:'SE = √[p(1−p)/n]     Var(sum/n) = n p(1−p) / n²',
      takeaway:'Increasing n usually tightens intervals. The two intervals describe separate rates, not their difference. Shared random draws pair settings. They cannot be analyzed as independent groups.',
      status:'The sampling result assumes independent Bernoulli trials. Hundreds of responses by one person do not give hundreds of independent people. Use participant-level replication or a multilevel model for population inference.',
      write:'Design a comparison of alert and tired listeners. State the sampling unit, order control and what a 95% interval would mean.',
      rubric:'Name people as units for generalization, address repeated measures, counterbalance where feasible and distinguish a long-run property from a probability assigned to a fixed parameter.',
      tasks:[['At p = .5 with 100 independent trials, find SE.',.05,'√(.25/100) = .05.'],['SE is .12. With the same p and nine times as many trials, find the new SE.',.04,'Divide by √9.'],['At p = .2 and n = 100, what is SE?',.04,'√(.16/100) = .04.']]
    },
    {
      id:'bayes',title:'When should you say yes?',stage:'Decision theory',requires:['criterion','sampling'],lab:'detect',refs:['heeger','wolfe','tan'],code:'bayes',
      objective:'Derive posterior odds, compare expected costs and explain a prevalence shift.',
      hook:'Even a sensitive detector can flood a rare-event survey with false positives. Is the observation strong enough to act on?',
      predict:'If targets become rarer while both conditional rates stay fixed, what fraction of alarms will be genuine?',
      challenge:'Compare 50% and 5% prevalence at fixed k. Raise the miss cost. Inspect the posterior, expected loss and optimal threshold. Transfer this calculation to the word lab.',
      ideas:[
        ['Count before using a formula','Of 1,000 sites, 100 have the target. With H = .8 we expect 80 hits. With F = .1 we expect 90 false alarms on the 900 blanks. Of the 170 alerts, 80/170 ≈ .471 are real. Prevalence π is the fraction with a target before observing evidence.'],
        ['Choose by consequences','Assign a false alarm cost of 1 and a miss cost of C. Correct decisions cost zero. Saying yes costs P(blank | x) in expectation, saying no costs C × P(signal | x). Choose yes when posterior odds exceed 1/C. Costs are value judgments that require justification.'],
        ['Derive the threshold','Odds are p/(1−p). Multiply prior odds by the signal-to-noise density ratio. For equal unit variance the log ratio is −(x−d′)²/2 + x²/2 = d′x − d′²/2. Taking the natural log converts products to sums and preserves order. Solve for x with d′ positive.']
      ],formula:'P(signal | yes) = πH / [πH + (1−π)F]     k* = d′/2 + ln[(1−π)/(Cπ)] / d′',
      takeaway:'Prevalence changes the posterior even when the detector does not change. A high cost of misses lowers the optimal threshold. The model observer only changes policy when you move k.',
      status:'Bayes’ rule is an identity. Optimality depends on correct distributions, costs and priors. Whether people approximate this policy is an empirical question.',
      write:'Derive the decision rule from expected costs. Identify who bears each error in a wildlife survey and defend a cost ratio.',
      rubric:'Compare both actions, show the odds inequality and log transformation, name the positive d′ assumption and discuss whose interests are represented.',
      tasks:[['100 signals and 900 blanks. H = .9 and F = .1. What fraction of alarms are real?',.5,'90 hits and 90 false alarms.'],['A word sense has prior .2. Its cue likelihood is .6 versus .1 otherwise. Compute the posterior.',.6,'Divide .12 by .12 + .08.'],['π = .25, H = .8, F = .2, C = 4. Compute expected loss per trial.',.35,'Miss loss is .25 × .2 × 4. Add .75 × .2.']]
    },
    {
      id:'learning',title:'Build a learning observer',stage:'Computation',requires:['bayes'],lab:'iris',refs:['iris','mit','rl'],code:'network',
      objective:'Update a classifier with a gradient, test it on held-out observations and identify leakage.',
      hook:'A fixed threshold is one possible rule. A learning system adjusts its rule using errors. How can we tell whether it learned something transferable?',
      predict:'Will a threshold chosen for the training rows have the same false alarm rate on unseen rows?',
      challenge:'Commit to a petal length cutoff. Compare training and test counts on one fold. Change the fold while leaving the cutoff fixed. Then implement a neuron update in Code.',
      ideas:[
        ['Represent the input','For several features the dot product w·x multiplies each feature by its weight and adds the results. Add an intercept b. A sigmoid σ(s)=1/(1+exp(−s)) squashes a score into (0,1). A layer is a collection of these units.'],
        ['Follow the slope','A derivative is local change in output per small change in input. For binary label y use loss −y ln p − (1−y) ln(1−p). The chain rule multiplies the loss slope in p by p(1−p) and x. This simplifies to (p−y)x. Step opposite that slope by learning rate η.'],
        ['Check a step','With w = b = 0, x = 2, y = 1, p = .5 and η = .1, the new weight is .1. With a trainable bias its new value is .05. This changes the prediction for the next observation. A two-layer network can transform the features first.']
      ],formula:'p = σ(w·x + b)     w ← w + η(y−p)x     b ← b + η(y−p)',
      takeaway:'A fixed rule can have different error rates on different samples. Choosing the best test result turns that test into development data. Freeze a new evaluation set before claiming generalization.',
      status:'The Iris measurements are empirical. The cutoff and split are teaching choices. A classifier succeeding on flowers is not a claim about human neural computation.',
      write:'Show the chain-rule cancellation, paste a test case for your update and explain what would contaminate the test fold.',
      rubric:'Compute dL/dp = (p−y)/(p(1−p)), cancel with the sigmoid derivative, include the feature and step size, and describe a split kept out of tuning.',
      tasks:[['w = 0, x = 3, y = 1, p = .5, η = .2. Find the updated w.',.3,'Add .2 × .5 × 3.'],['w = .7, x = 2, y = 0, p = .8, η = .25. Find the updated w.',.3,'Subtract .25 × .8 × 2.'],['b = −.2, p = .3, y = 1, η = .1. Find the new bias.',-.13,'Add .07 to −.2.']]
    },
    {
      id:'inquiry',title:'Challenge a shared conclusion',stage:'Independent research',requires:['learning'],lab:'crowd',refs:['crowd','sep','wolfe','turing','roles'],code:'reward',
      objective:'Construct a rival mechanism, derive an invariant, and design a falsifiable investigation.',
      hook:'A room of observers comes to agree. Did they learn the truth, share a convention, or merely copy one another?',
      predict:'If everyone moves halfway toward the same group mean, what changes about spread and absolute group error?',
      challenge:'Compare weights 0 and 50 at fixed seed and offset. Next vary the offset. Use the philosophy lab to construct two rules that once agreed and now disagree.',
      ideas:[
        ['Specify the process','Let m be the mean of independent initial estimates xᵢ. A social update replaces each estimate with (1−a)xᵢ + a m. Averaging both sides gives (1−a)m + a m = m. This algebra even holds for correlated initial estimates.'],
        ['Distinguish predictions','Subtract m from both sides. Deviations shrink by 1−a, so variance shrinks by (1−a)². With a = .5 the spread halves but collective mean error is unchanged. Copying a particular leader instead would generally move the mean.'],
        ['Design a discriminating study','Compare independent judgments, exposure to a mean and exposure to one speaker. Predefine absolute group error and dispersion. If feedback is assigned to a group, groups are the independent units. Ask what a public answer means locally before interpreting conformity.']
      ],formula:'xᵢ′ − m = (1−a)(xᵢ − m)     Var(x′) = (1−a)² Var(x)',
      takeaway:'Consensus is compatible with persistent error. Write your own analysis in the project workspace. Distinguish predictions forced by algebra from claims requiring field evidence.',
      status:'The invariant is exact in this toy model. The cited experiment used human participants. Cultural interpretation requires contextual evidence. Generality across communities is open.',
      write:'Write the strongest case for informational learning and the strongest rival based on public agreement. Propose a test and an ethical limitation.',
      rubric:'Name both accounts, a measurement on which they diverge, assignment and sampling units, plausible demand effects, consent and limits of generalization.',
      tasks:[['Initial standard deviation 8. Everyone moves .25 of the way to the mean. Find the new standard deviation.',6,'Multiply 8 by .75.'],['Variance starts at 16. Weight on the mean is .5. Find the new variance.',4,'Multiply by .5 squared.'],['Mean 43, truth 50. Everyone moves .8 toward the mean. Find the absolute error of the new mean.',7,'The mean is invariant.']]
    }
  ];
  globalThis.StudyProgram={schema:1,version:'1.8.0',locale:'en',papers,units,
    courses:[{id:'signal',title:'Signal & noise',subtitle:'How do we decide what is real when evidence is uncertain?',units:units.map(u=>u.id)}]};
})();
