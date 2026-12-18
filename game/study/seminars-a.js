// Seminar form A1. All tables are constructed exercises unless credited inline.
Object.assign(globalThis.Seminars ||= {}, {
  signal: {
    title: 'When silence changes the verdict',
    question: 'Can a detector look better because its hardest trials vanished?',
    preparation: 'Read the six original Signal & Noise lessons in order. Check your denominators first. Among 12 target clips and 88 blanks, 9 correct detections give 9/12 = .75. If 9 blanks also trigger an alarm, only 9/18 alarms are genuine. Return to Rates if these fractions feel interchangeable. Use the Slope lesson before differentiating.',
    sections: [
      {
        unit:'rates', title:'A skipped response',
        teach:'A trial has two labels. A trusted reference says whether the signal occurred. The observer says yes, no or nothing by the deadline. Define a hit as yes on a target and a false alarm as yes on a blank. A miss here means an explicit no on a target. Count timeouts separately. A service promise about timely warnings includes every target in its denominator. A study of judgments among responders excludes timeouts. A question about what silent observers would have said without a deadline requires assumptions.',
        worked:'On 20 targets a listener says yes 12 times, no 3 times and times out 5 times. Timely hits cover 12/20 = .60. Among judgments the fraction is 12/15 = .80. If extending the window preserves all recorded judgments and resolves every omission, final hits range from 12 to 17. These limits are compatible with exactly the same observations.',
        predict:'Which fraction rises if the three explicit misses become timeouts? Explain why before recounting.',
        investigate:'Make a row for each of those two settings. Calculate both rates and the possible range of eventual hits. Then analyze 10 blanks with two alarms, six explicit rejections and two timeouts.',
        check:'The timely fraction stays .60 while the conditional fraction becomes 1. The new upper limit is 20. On blanks the corresponding alarm fractions are .20 and .25, with eventual alarm counts from two to four.',
        repair:'Circle every target first, even those without an answer. For a conditional question cross out only the trials the stated condition removes. If none remain, the fraction is undefined.',
        independent:'Of 40 defects, 28 are flagged and eight go unanswered. A second line tests the same 40, flags 30 and answers every time. Compare timely detections and detection among responders and design a check for selective silence.',
        solution:'The first line trails .70 to .75 on timely flags but leads .875 to .75 among responses. Randomly assign extra time to matched items of varying difficulty. Preserve every item and compare changes by difficulty. Altering the deadline may also change early behavior.',
        delayed:'A butterfly survey claims at least 90% eventual detection. Of 50 marked insects, 38 were found, four explicitly missed and eight records lost. Give sharp bounds, a way to meet the claim and a falsifying observation.',
        standard:'Require 38/50 to 46/50 under fixed observed outcomes. At least seven lost records must be hits. Two confirmed additional misses suffice to refute the claim. Distinguish lost records from negative sightings.'
      },
      {
        unit:'criterion', title:'Draw an observer without a bell curve',
        teach:'A density is probability per unit of evidence. Area gives probability. A flat distribution over an interval of width w needs height 1/w so the full area is one. A criterion k means “say yes above k.” For uniform evidence between a and b the yes area is the length above k divided by b − a, clipped to [0,1]. One exact point has zero area. Plot false alarms horizontally and hits vertically as k moves to trace an ROC curve.',
        worked:'Blank evidence spans 0 to 4 and target evidence spans 2 to 6. At k = 3 the areas are F = 1/4 and H = 3/4. Above 4, F stays zero even as H changes. The inverse-normal transform of zero is unbounded. In a finite sample one convention adds half a response to each cell, replacing y/n by (y + .5)/(n + 1). This stabilizes a score without making the uniform mechanism Gaussian.',
        predict:'Can two observers have identical false-alarm fractions and different hit fractions under these same distributions?',
        investigate:'Trace k = 2, 4 and 5. Then change just the target range to 2 through 8 and compare k = 4. Compute the finite correction for zero alarms in 9 and 99 blanks.',
        check:'The original (F,H) pairs are (.5,1), (0,.5), (0,.25). Widening the target distribution gives (0,2/3) at 4. Corrected alarm estimates are .05 and .005, although observed fractions match.',
        repair:'Draw both intervals on one axis. Shade only the part each interval shares with the region above k. Never extend a rectangle beyond its support.',
        independent:'Blank density is flat on [0,2]. Target density on [0,2] rises linearly from 0 to 1. Derive F and H at k = 1 and at 1.5. Find a relationship using F alone.',
        solution:'The target triangle has area one. The missing triangle below k has area k²/4. F = 1 − k/2 and H = 1 − k²/4 = 2F − F² for this range. Pairs are (.5,.75) and (.25,.4375).',
        delayed:'Blank evidence is uniform from 0 to 10 and target evidence uniform from 6 to 11. Can an observer achieve H ≥ .8 with F ≤ .2 using one fixed threshold? What does zero observed alarms among 19 blanks establish?',
        standard:'Show k ≤ 7 and k ≥ 8 conflict. A finite zero is compatible with a small positive rate. The half-cell convention gives .025. Require distinction between observed counts and the stipulated population law.'
      },
      {
        unit:'sampling', title:'A hundred trials from one ear',
        teach:'For a yes indicator X, X² = X. With chance p its variance is E[X²] − E[X]² = p(1 − p). A mean of n independent trials divides variance by n. For repeated observations the variance of a sum also includes twice every distinct pair covariance. If m recordings per person share correlation r, there are m(m − 1)/2 such pairs per person. With independent people, equal variances and equal group sizes, multiply the independent variance by 1 + (m − 1)r.',
        worked:'Ten people each contribute ten judgments. At p = .5 the independent standard error is √(.25/100) = .05. If r = 1/3, the multiplier is 4, so standard error doubles to .10. This describes a sampling model. The correlation needs evidence.',
        predict:'With 100 judgments and positive correlation, should you recruit people or repeat clips on the same people?',
        investigate:'Compare 20 groups of five with five groups of 20 at r = .25 and p = .5. Repeat at r = 0. Describe how common clips could violate independence across people.',
        check:'Multipliers are 2 and 5.75, giving about .071 and .120. At zero correlation both give .05. Shared difficult clips could make different people err together.',
        repair:'Take the square root only after multiplying variance. At perfect within-person correlation the number of independent responses reduces to the number of people.',
        independent:'A lab stores four copies of each of 16 independent binary answers. At p = .75 compare the naive and correct standard errors and propose an audit.',
        solution:'The naive value is √(.1875/64) ≈ .0541. Exact copies leave √(.1875/16) ≈ .1083. Check trial identifiers against acquisition logs before deduplicating. Identical values alone do not prove duplicate records.',
        delayed:'Thirty listeners made six judgments each. The mean has twice the independent-model variance. Infer the common pair correlation and the independent-equivalent count. Specify one reason the conversion could fail.',
        standard:'Solve 2 = 1 + 5r for .20 and 180/2 = 90 for this mean. Require a plausible objection such as unequal cluster size or correlated listener groups.'
      },
      {
        unit:'bayes', title:'Who pays for a mistake?',
        teach:'Let q be the probability of a target after seeing a clue. A false alarm costs A and an explicit miss costs M, with correct answers free. Saying yes risks A(1 − q). Saying no risks Mq. Rearranging the inequality gives a yes threshold q > A/(A + M), with indifference at equality for positive costs. Changing a cost does not change the observed clue.',
        worked:'Ten of 100 items are targets. A clue appears for eight targets and 18 blanks. Among clue cases q = 8/26. With A = 1 and M = 3 a yes on all clues costs 18 units versus 24 for an explicit no across those clues. On the other 74 items a no costs six versus 72 for yes. The complete rule costs 24 per hundred in this table. Future performance needs a stable population and costs.',
        predict:'Could the same clue cease to justify an alarm if targets became rarer?',
        investigate:'Keep the conditional clue fractions .8 and .2. Construct a cohort of 500 with ten targets. Compare the two actions among clue cases. Then multiply the miss cost by five.',
        check:'Eight targets and 98 blanks give clues. The yes cost stays 98. No costs 24 then 120, so the choice reverses. This requires stable clue behavior across cohorts.',
        repair:'Compute costs over exactly the same set of cases. With a separate timeout action, add its own expected loss before comparing policies.',
        independent:'A ranger can investigate every alert for a fixed cost of two, resolving the state perfectly. At posterior target probability q = .3, false alarm cost four and miss cost ten, compare acting, ignoring and checking. Find the open interval of q where checking strictly wins.',
        solution:'Costs are 2.8, 3 and 2. Checking needs 2 < 10q and 2 < 4(1 − q), so .2 < q < .5. Delays or imperfect verification would change this interval.',
        delayed:'A warning system sees five real and 15 false alerts. A false alert costs three. Infer the break-even miss cost, then advise when a new sample has half the original target odds among alerts and costs fixed at the tie.',
        standard:'Require 15 × 3 = 5M, hence M = 9. Odds go from 1/3 to 1/6 among alerts, so no wins at M = 9. The new tie is M = 18. Specify conditional odds or assume stable likelihood ratio if changing prior odds.'
      },
      {
        unit:'learning', title:'A gradient with a paper trail',
        teach:'In a one-feature detector, evidence z = wx combines weight w and cue x. Convert z to probability p = 1/(1 + exp(−z)). A binary label y incurs log loss −y ln p − (1 − y) ln(1 − p). The chain rule multiplies the rates of successive changes. The loss slope in p is (p − y)/[p(1 − p)], the probability slope in z is p(1 − p), and z changes by x per unit w. Multiplication leaves (p − y)x. Subtract a small positive learning rate times that slope.',
        worked:'At w = 0 every probability is .5. Example (x,y) = (2,1) has slope −1. Example (1,0) has slope .5. Average the two slopes at the same weight to get −.25. With rate .4 the updated weight is .10. The first probability becomes about .550 and the second .525. Improving the average can harm a single case.',
        predict:'If the feature changes sign but the positive label stays, which way should the weight move?',
        investigate:'Repeat the batch update after replacing 2 by −2. Compare both fitted probabilities to .5. Decide how to test generalization if all items were recorded twice.',
        check:'Slopes 1 and .5 average .75, giving w = −.30 and probabilities about .646 and .426. Keep both recordings of an item together when splitting for an unseen-item test.',
        repair:'The gradient points uphill. On a negative cue, decreasing w can increase wx. Use the old weight for every batch member.',
        independent:'For a one-weight logistic classifier starting at zero, a label-one cue and a label-zero cue both equal 3. Prove that a full-batch log-loss update stalls. Is a larger learning rate a repair? Propose an out-of-sample comparison.',
        solution:'Opposite slopes −1.5 and 1.5 cancel. Any finite rate leaves the weight unchanged. Compare a justified additional feature against the constant .5 forecast on a locked set of new items using mean log loss.',
        delayed:'A single log-loss update of a one-weight logistic classifier from zero with learning rate .2 and label zero produces w = .4. Recover x. Explain why normalizing x using a future test cohort can contaminate the evaluation.',
        standard:'Require .4 = −.2 × .5 × x, giving −4. Unseen feature values would influence the rule. Fit preprocessing on training data only and specify the population held back.'
      },
      {
        unit:'inquiry', title:'Agreement without new information',
        teach:'Let each observer replace fraction a of an estimate by the current group mean m. The new estimate is (1 − a)x + am. Average this expression and both terms sum to m. Each deviation from m shrinks by 1 − a, so variance scales by its square. Agreement can increase while group error against a known target stays fixed. This proof requires a shared weight and simultaneous updates.',
        worked:'Estimates 2, 5, 8 have mean 5 and population variance 6. At a = .5 they become 3.5, 5, 6.5, variance 1.5. For truth 9, absolute error of the mean remains 4.',
        predict:'Will the mean stay fixed if only the lowest estimate moves?',
        investigate:'Move just the 2 halfway toward 5. Compare group error against truths 9 and 1. Now imagine observing the final mean without knowing the weights.',
        check:'The new mean is 5.5. Error falls from 4 to 3.5 for truth 9 and rises from 4 to 4.5 for truth 1. Selective updating breaks conservation.',
        repair:'Check whether all observers saw the same old mean. Updating one at a time changes later inputs. Lower spread and a better mean answer different questions.',
        independent:'Two observers report .2 and .8, then both .6. Can moving a common fraction toward the old mean explain this? Construct a private-learning rival and propose a control.',
        solution:'The mean changed from .5 to .6. A shared new cue interpreted privately could pull both to .6. Randomize access to peer estimates separately from access to the cue and compare changes by group.',
        delayed:'In the simultaneous averaging model, each observer moves fraction a toward the old mean. Across two rounds variance falls to 1/16 of its initial positive variance and the mean stays fixed. Infer constant a in [0,1]. Give a counterexample to the claim that this proves copying.',
        standard:'Use (1 − a)⁴ = 1/16 to get .5. Private shrinkage toward a fixed reference coinciding with the old mean gives the same observations. Manipulate the reference separately.'
      }
    ],
    project:'Reconstruct confidence and accuracy in Peirce & Jastrow’s forced judgments about changing weights (1885, note 4, 15/30/60 g differences). Observers chose a direction even at confidence zero, when they noticed no preference. For ratings 0 through 3 the trial/error counts were Peirce 706/270, 282/51, 102/10, 35/1 and Jastrow 1123/340, 594/97, 196/12, 62/2. A second sentence gives 504 instead of 594. The reported total is 1,975 for Jastrow. Commit an inclusion rule before calculating. Predict whether paying one per error or .15 per referral favors referring rating zero only or ratings zero and one. Compare both observers, recompute using the disputed denominator and give one independent-trial uncertainty benchmark. Explain why rating zero still records a judgment. Design a matched replication separating stimulus difficulty, criterion, fatigue and shared practice. No human recruitment is needed.',
    rubric:'Submit reproducible counts, costs, uncertainty, rival predictions and a revision after checking the transcription. Audit both denominators against the total. Compare added referral cost with prevented errors assuming perfect review. Require a justification for any pooling, a within-sitting dependence caveat and limits on generalization from two observers. Accuracy by rating cannot identify hit and false-alarm rates without truth-by-response counts.',
    sources:[
      ['Peirce & Jastrow · On Small Differences in Sensation','https://psychclassics.yorku.ca/Peirce/small-diffs.htm','Read the confidence scale and note 4. Reconcile the two rating-one counts before interpreting confidence.'],
      ['Heeger · Signal Detection Theory','https://www.cns.nyu.edu/~david/handouts/sdt/sdt.html','Read Information and Criterion. Explain how changing a penalty can move a response without improving information.']
    ]
  },
  estimation: {
    title:'Which comparison could travel?',
    question:'A new method wins inside each school. Could its graduates still score lower overall?',
    preparation:'Use the original four design lessons alongside this investigation. Start with a weighted mean. If one class of ten averages 80 and another of thirty averages 60, the pooled mean is (10 × 80 + 30 × 60)/40 = 65. If you obtained 70, ask whether the target is a randomly chosen class or student. Use Sampling in Signal & Noise for variance and dependence.',
    sections:[
      {
        unit:'mixture',title:'A reversal with unequal gains',
        teach:'A difference between the means of two schools mixes differences inside each subgroup with differences in who attends. Let group g have shares t and c in trained and comparison samples and mean scores T and C. Inside the sum, add and subtract tC. The term t(T − C) compares scores at the trained mix. The remaining (t − c)C shifts the mix while holding comparison scores fixed. Summing these terms over groups exactly recovers the raw difference.',
        worked:'Novices and veterans score 50 and 90 without training, 62 and 94 with training. The trained sample is one quarter veterans and the comparison sample three quarters. Means are 70 and 80. Within-group gains at the trained mix are .75 × 12 + .25 × 4 = 10. Changing the mix contributes .5 × 50 − .5 × 90 = −20. The sum is −10 points.',
        predict:'If you use the comparison group as the target instead, which part of the decomposition changes?',
        investigate:'Now add and subtract cT instead of tC. Compute both terms. Try setting both veteran fractions to .25.',
        check:'The new gain is 6 and composition term −16. Their sum is still −10. With identical mixes at .25 both decompositions give a gain of 10 with no composition term.',
        repair:'If the parts fail to add, label each intermediate mean by two indices. One names the source of scores, the other names the source of proportions.',
        independent:'A clinic reports successes of 40% and 80% in low and high preparation strata without coaching, 60% and 85% with coaching. The coached group is 20% high, controls 70% high. Resolve the apparent contradiction and defend a target.',
        solution:'Coached success is 65%, controls 68%. At the coached mix, differences contribute 17 points and composition −20. This target describes the current coached intake. Motivation could still differ within strata.',
        delayed:'At baseline, two groups have scores 30 and 70. Training raises both by eight points. Its raw contrast is zero. Recover the difference between the two high-group shares. Could the result hold if controls are only 10% high?',
        standard:'Set 8 + 40(t − c) = 0. Trained minus control share must be −.20. At c = .10 this forces an impossible negative share. Require the common-gain assumption.'
      },
      {
        unit:'standardize',title:'Where the data run out',
        teach:'An estimand is the quantity you want to learn. For a policy reaching a target population, weight each subgroup contrast by its share there. This is standardization. To identify the policy effect you need valid contrasts in each subgroup and reason to carry them into the target. Positivity requires both options to be possible where comparison is needed. If an option never occurs there, no amount of reweighting creates its outcome.',
        worked:'A target is 80% adults and 20% adolescents. Adult success rises from .50 to .60. Only the untrained adolescent rate .40 is known. An unknown probability lies between zero and one. Thus the target difference lies between .8 × .10 + .2 × (0 − .40) = 0 and .8 × .10 + .2 × (1 − .40) = .20, taking measured conditional risks as fixed and transferable.',
        predict:'What happens to uncertainty about this missing cell as the adolescent share grows?',
        investigate:'Compute endpoints when adolescents make up half the target. Try adding a substantive assumption that training cannot harm them. State which assumption can be checked in these observations.',
        check:'The range becomes −.15 to .35, or .05 to .35 under no harm. The missing arm prevents testing no harm directly. Sampling uncertainty would be an additional issue.',
        repair:'Do not substitute zero for a blank. Calculate twice, once with the smallest logically possible missing rate and once with the largest.',
        independent:'At remote sites, participation under a program is .6 and participation without it is unknown. City sites have a contrast of −.05. Remote sites comprise 30% of the target. Bound the contrast and advise a funder.',
        solution:'The missing control is subtracted. Bounds are .70(−.05) + .30(−.40) = −.155 and .70(−.05) + .30(.60) = .145. Both signs remain possible. Seek a credible remote comparison.',
        delayed:'A new group has no comparison data, but you know its treated success is .75. All other strata have a combined contrast .12. How large can the new group be before a strictly positive worst-case effect is lost?',
        standard:'The worst contrast is −.25. Solve .12(1 − w) − .25w > 0 for w < 12/37 ≈ .3243. Equality allows zero. Require the same scale, stable subgroup effects and a stated target.'
      },
      {
        unit:'assignment',title:'What randomization buys',
        teach:'In a fixed group of N people each has two potential outcomes Y(1) and Y(0). We observe only the one matching the assigned condition. Under complete randomization exactly m people receive treatment, with every subset equally likely. Each person enters the treated sum with chance m/N. Dividing its expected value by m gives the population mean of Y(1). Applying the same reasoning to N − m controls proves the mean contrast is unbiased for the average effect. This needs well-defined treatments, no spillovers and complete measurement.',
        worked:'Three people have potential pairs (4,1), (8,8), (6,3), treated first. Assign one to treatment. The possible contrasts against the remaining two are −1.5, 6 and 1.5. This list, with probability 1/3 each, is the sampling distribution over assignments. Its mean 2 agrees with (3 + 0 + 3)/3.',
        predict:'If only successful participants return, does the random assignment proof still apply to returnees?',
        investigate:'Take two arms of 20. Four treated records and one control record are missing. Among observed people there are 12 and 10 successes respectively. Compute the complete-case difference and both extreme differences for all assigned people.',
        check:'Observed rates give .75 − 10/19 ≈ .224. The full assigned difference ranges from (12 − 11)/20 = .05 to (16 − 10)/20 = .30. These bounds address missing outcomes in these arms. Random variation between assignments remains.',
        repair:'Use the denominator fixed at assignment for bounds. For a lower bound, give missing treated records the least favorable outcome and missing controls the most favorable.',
        independent:'Two people have potential outcome pairs (treated, control) (9,3) and (4,4). The first is assigned treatment with probability .8, otherwise the second is. Show the ordinary contrast is biased. Repair the treated and control sums by dividing each contribution by its inclusion probability and then by two.',
        solution:'Contrasts 5 and 1 average 4.2 under this design, versus a true effect of 3. Weighted contrasts are (9/.8 − 4/.8)/2 = 3.125 and (4/.2 − 3/.2)/2 = 2.5. Their expected value is 3. Rare assignments can produce unstable weights.',
        delayed:'A workshop assigns a uniformly random pair out of five learners to immediate help. Prove unbiasedness for the five-person average, then explain what breaks if each helped learner teaches a friend before measurement.',
        standard:'Each learner contributes with probabilities 2/5 and 3/5, canceling denominators two and three to leave 1/5 per potential outcome. Spillovers require outcomes indexed by others’ assignments too. Accept a well-defined cluster design with a revised estimand.'
      },
      {
        unit:'paired',title:'A narrow interval for the wrong unit',
        teach:'Subtract paired measurements person by person. For n independent, identically distributed normal differences, the sample mean minus the true mean divided by s/√n follows a Student t distribution with n − 1 degrees of freedom. Here s is the sample standard deviation of differences. Estimating the spread from a few people makes a fixed normal cutoff too optimistic. The t interval has exact coverage under this model, which repeated items, selection and extreme skew may violate.',
        worked:'Differences 1, 2, 3, 4 have mean 2.5 and squared deviations summing to 5. The standard error is √(5/12) ≈ .6455. With three degrees of freedom the two-sided 95% multiplier is about 3.182. The interval is approximately [.446,4.554]. Coverage describes the procedure over repeated samples.',
        predict:'Would copying each person four times tighten a valid interval for a population mean?',
        investigate:'For a separate exact experiment suppose four independent normal observations have known standard deviation 2. A 95% rule uses 1.96 times 2/√4. Compare treating four copies each as 16 people. In standard errors of the true mean the two half-widths are 1.96 and .98. Use P(Z ≤ .98) ≈ .8365 for a standard normal Z and symmetry to find actual coverage.',
        check:'The valid half-width is 1.96. The duplicated analysis gives .98 and covers in about 2 × .8365 − 1 = .673 of samples. The copies carry no new information.',
        repair:'Write the identifiers of the people, then count independent draws. Dependence also matters when whole classrooms share the same assignment.',
        independent:'Use differences −2, 0, 2, 4 to compare the paired 95% t interval (multiplier 3.182) to an interval using 1.96. Give a design in which neither would have its claimed coverage.',
        solution:'Mean 1, squared deviations 20 and standard error √(20/12) ≈ 1.291. Half-widths are about 4.108 and 2.530 respectively. A common teacher shock can correlate differences. Both intervals include zero.',
        delayed:'Six matched pairs all favor treatment with no ties. Under a sharp no-effect null and independent fair assignment within each pair, count both tails of a sign test. Reconsider if one coin assigned all pairs the same way.',
        standard:'Require two extreme patterns among 64, giving .03125 with no ties. One shared coin allows only the observed pattern and its reversal, both extreme here, giving 1. State the assignment unit.'
      }
    ],
    project:'Design an audit of the Many Smiles main registration (2020) and the Coles et al. Registered Report (2022). Participants tried happy and neutral poses in randomized order. Movement task and stimulus presence varied between participants. The plan modeled happiness with lab and participant effects and allowed the pose effect to vary by lab. It prioritized participants without awareness of the hypothesis and omitted missing emotion reports. Before opening the report, define a within-person contrast and two rival explanations. In a constructed audit example, labs A and B have 20 and 80 complete pairs with mean differences .6 and .1 on a scale from one through seven, plus 10 and zero missing pairs. Compare equal-lab and complete-person estimates. Bound the all-person contrast. Then explain why a study of 3,878 people across 19 countries need not estimate your local effect. Distinguish an analysis of the teaching example from a replication.',
    rubric:'Supply a prespecified estimand, design diagram, weighted calculations, extreme missingness scenarios and a sensitivity check for awareness exclusions. Distinguish post-assignment selection, order effects and cluster dependence. Identify one interaction that separates explanations, contrast it with the report’s less conclusive pen-in-mouth evidence, and propose an ethically reviewable follow-up without collecting data.',
    sources:[
      ['Many Smiles Collaboration · Main registration','https://osf.io/registries/osf.io/nwkm2','In the attached protocol compare Study design, Analysis Plan, Data Exclusion and Missing data. Mark the unit randomized at each stage.'],
      ['Coles et al. · A multi-lab test of the facial feedback hypothesis','https://www.nature.com/articles/s41562-022-01458-9','Compare the abstract across three movement tasks with the protocol. Full text may require access.'],
      ['Many Smiles · Main study files','https://osf.io/ac3t2/','Read the FrequentistAnalyses R Markdown file under Main study, Primary analyses. Identify participant and lab terms before comparing models. No execution required.'],
      ['NIST · Confidence Limits for the Mean','https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm','Use the interval definition on differences. Explain why the multiplier depends on the independent sample size.']
    ]
  },
  informationlab: {
    title:'A language of unexpected clues',
    question:'Can a perfectly predictable mistake carry more information than mostly correct guessing?',
    preparation:'Review Rates for fractions restricted to a group and Inverse for reversing a conditional. Make a two-by-two table and total both margins. To read a base-two logarithm ask which power of two makes the argument. For instance, 2³ = 8 so log₂ 8 = 3. Use a calculator for non-integer values.',
    sections:[
      {
        unit:'partition',title:'When two clues only look independent',
        teach:'P(A | B) means the fraction of B cases that also have A, defined when P(B) is positive. Thus P(A and B) = P(B)P(A | B). Under independence replace P(A | B) with P(A). Conditional independence given a third variable requires that product within each of its supported strata. Pooling can conceal a common influence.',
        worked:'In a constructed language study, half the recordings are clear. Two listeners independently transcribe a token correctly with chance .9 on clear recordings and .5 on noisy ones. Each has overall accuracy .7, but both succeed with probability .5(.81) + .5(.25) = .53. The product .49 ignores shared clarity.',
        predict:'Will learning that listener A was correct help predict B when recording quality is already known?',
        investigate:'Draw an expected table for 100 clear and 100 noisy trials. Find B’s success conditional on A’s success in each and in the combined sample.',
        check:'Both succeed on 81 and 25 expected trials. A succeeds on 90 and 50. Ratios are .9 and .5 within groups, yet 106/140 ≈ .757 overall. A’s success gives a clue to otherwise hidden clarity.',
        repair:'Multiply probabilities only after writing what is held fixed. If you mix strata, add their weighted joint probabilities before dividing by the combined marginal.',
        independent:'Two independent fair bits X and Y generate an accent flag Z that is one when they agree. Are the bits independent among flagged cases? Construct both tables and explain.',
        solution:'The four pairs each have mass .25. Given Z = 1, only 00 and 11 remain with mass .5 each. The marginals stay fair, but P(11 | Z = 1) = .5 differs from .25. Selecting a common consequence creates an association.',
        delayed:'Two equally frequent dialects give independent listeners conditional success rates .8 and .4 respectively for both listeners. A pooled analyst predicts .36 joint success. Reconstruct the correct probability and say what would disprove within-dialect independence.',
        standard:'Require .5(.64 + .16) = .40 and explanation of mixture. Evidence against the product must come from conditional tables, with enough independent recordings to address sampling error.'
      },
      {
        unit:'inverse',title:'A diagnostic ending',
        teach:'Let X indicate a plural word and Y an audible ending. The posterior odds of plural after hearing an ending are P(X,Y)/P(nonplural,Y). Factor each joint probability into its prior and the chance of hearing the ending in that class. The prior odds multiply by the likelihood ratio. Hearing a diagnostic suffix in a new corpus need not give the same posterior.',
        worked:'Suppose plurals occur once in five. An ending occurs on 3/4 of plurals and 1/4 of other words. Prior odds 1 to 4 become 3 to 4. The probability of plural given an ending is 3/7, below half even though endings favor plurals.',
        predict:'At what prior fraction would hearing this ending leave equal odds?',
        investigate:'Use 400 words with 100 plurals, then 200 plurals. Hold conditional ending rates fixed. Compare a rule that always guesses singular with a rule that says plural on the ending.',
        check:'At 100 plurals, 75 words in each class have the ending. Both rules get 300 correct. At 200 plurals, the ending cue gets 300 correct versus 200. The prior break-even probability is .25 under equal error costs.',
        repair:'Odds of 3 to 4 correspond to a probability of 3 out of seven. Write out counts if the conversion is unfamiliar.',
        independent:'A bilingual lexicon has one noun per three verbs. A tag raises posterior noun probability to .6. Recover the tag likelihood ratio and give two different pairs of compatible tag rates.',
        solution:'Odds move from 1/3 to 3/2, so the ratio is 4.5. Rates (.9,.2) and (.45,.1) both fit. Their tag frequencies differ, making them empirically distinguishable.',
        delayed:'A cue occurs in 40% of contexts of type A and 10% of type B. Each context has exactly one type. What prior on A makes the posterior after hearing the cue exactly .8? Would an absent cue be equally diagnostic in reverse?',
        standard:'Posterior odds 4 and likelihood ratio 4 imply even prior odds, or .5 probability. Absence has likelihood ratio .6/.9 = 2/3, giving posterior .4. Distinguish 2/3 from 1/4.'
      },
      {
        unit:'surprise',title:'Why code lengths add',
        teach:'A bit distinguishes two equally likely possibilities. The surprise of outcome x under a forecast p is −log₂ p(x). If a = 2ᵘ and b = 2ᵛ, then ab = 2 raised to u + v. Thus the log of a product adds logs. Apply this to p(x,y) = p(x)p(y | x) to get additive surprise even for dependent draws. Entropy H is the average surprise. Averaging gives the chain rule H(X,Y) = H(X) + H(Y | X), where the last term averages the entropy within each X group by its group probability.',
        worked:'A fair speaker choice X is followed by a fixed greeting for speaker A and a fair choice of two greetings for B. The three possible speaker/greeting pairs have probabilities .5,.25,.25. Direct entropy is .5 × 1 + .25 × 2 + .25 × 2 = 1.5 bits. The chain rule gives one bit for the speaker plus half a bit for the greeting given speaker.',
        predict:'Could one particular context make the next word more surprising on average, even if context helps overall?',
        investigate:'Let A always say hello, and B choose hello or welcome equally. Calculate the pooled greeting entropy using log₂(.75) ≈ −.415. Then restrict to B.',
        check:'Overall entropy is .811 bits. Inside B it rises to one bit. Averaging both speakers reduces it to .5. The information inequality about conditioning concerns the average.',
        repair:'For an impossible pair the average contribution is the limiting value zero. A realized event assigned probability zero instead exposes a failed forecast with infinite surprise.',
        independent:'A source emits tokens R, S, T with probabilities .5, .25, .25. Design a binary code in which no codeword starts with a different complete codeword, with mean length below two bits. Compare its mean length with always using two bits. Decode 01011.',
        solution:'One choice is R = 0, S = 10, T = 11. This gives 1.5 bits on average and 01011 reads RST. Require an unambiguous decoding under the submitted code or a correct explanation of an incomplete final word under a different valid code.',
        delayed:'A speaker chooses one of four equally likely roots and then a suffix. Two roots allow one fixed suffix each. Each other root allows four equally likely suffixes. Find joint entropy by two routes and explain why counting pairs alone fails.',
        standard:'Two bits for the root plus .5 × 2 = 1 for suffix uncertainty. Two pairs of mass .25 and eight of mass 1/16 give three bits directly. Ten pairs do not all have the same probability.'
      },
      {
        unit:'mutual',title:'A code invented by the sample',
        teach:'Mutual information I(X;Y) is the average log₂ ratio p(x,y)/[p(x)p(y)]. The ratio is one under independence. Splitting the logarithm and averaging gives H(X) + H(Y) − H(X,Y), hence also H(Y) − H(Y | X). Substituting sample proportions can invent structure. Rare observed cells can appear to enforce a rule even when the underlying signals are independent.',
        worked:'Observe two pairs of independent fair bits. If the X values differ and the Y values differ, the sample shows a perfect copy or inversion and empirical information is one bit. Otherwise some variable is constant and the information is zero. Each coordinate changes with probability .5 independently. So the average estimate is .25 bit although true information is zero.',
        predict:'Would filtering out inversions make empirical information a better test of all dependence?',
        investigate:'Fix the first pair at 00 and enumerate the four possible second pairs. Repeat with first pair 01. Record information and fraction of matching coordinates separately.',
        check:'Only 11 following 00 and 10 following 01 give one bit in these lists. The former agrees perfectly and the latter never agrees. Filtering inversions would discard an informative code.',
        repair:'Do not read one bit from a single observed pair. With either variable constant its empirical entropy is zero. Test the entire fitting process on new independent groups.',
        independent:'Of eight syllables, four start softly and four loudly. All soft syllables end low. The loud syllables split evenly between low and high. Compute information in bits and compare majority prediction of the ending with and without the start.',
        solution:'Ending entropy H(.25) ≈ .811, conditional entropy .5, information .311. Always low gives 6/8. With the start, loud cases tie, so optimal accuracy stays 6/8. Probability forecasts can improve without changing the winning label.',
        delayed:'In a held-out set of 20 equally weighted messages a decoder reverses every symbol. The input has five ones. Compare empirical information and accuracy before and after flipping the output. Explain the risk of choosing the flip on this test.',
        standard:'Binary inversion is deterministic and invertible, giving H(.25) ≈ .811 bits in both cases. Accuracy moves from zero to one. Tuning on the test converts it into development evidence and requires a new independent evaluation.'
      }
    ],
    project:'Test a miniature linguistic code. In a constructed training corpus, groups of 20 animate and 20 inanimate nouns take endings U,V,W in counts (12,6,2) and (2,6,12). Draw a joint table, derive both entropy identities for mutual information and design a decoder. Before using the second corpus, commit to a tie rule, an accuracy forecast and a rival explanation involving speaker identity. New speakers give counts (3,5,12) and (12,5,3). Evaluate your frozen decoder, the majority baseline and the information in each corpus. Report how you would separate a reversed convention from speaker memorization and estimate sampling bias by permuting endings within defensible blocks.',
    rubric:'Require both conditional directions, units of bits per noun, a fixed tie rule, all denominators, held-out errors and limits on causal language. Check whether the second corpus carries information even when the original decoder fails. Explain which labels are exchangeable under the proposed null and how clustered speakers would change the design. The tables describe invented languages.',
    sources:[
      ['Chris Piech · Conditional Probability','https://chrispiech.github.io/probabilityForComputerScientists/en/part1/cond_prob/','Rebuild the definition and movie example with a noun class and ending. State which margin changes on inversion.'],
      ['MIT 6.441 · Information Theory lecture notes','https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/pages/lecture-notes/','Consult §1.1 on entropy and §2.3 on mutual information. Check Corollary 2.4 against the two-speaker counterexample. Translate the logarithm convention into bits.']
    ]
  },
  decisions: {
    title:'The choices a timer hides',
    question:'If a subject is faster on correct trials, what else could have changed besides the quality of evidence?',
    preparation:'Start with the Drift and Sampling lessons. For independent zero-mean errors of variance four, the variance of their sum is eight, so its standard deviation is √8. If you added the standard deviations, expand the squared sum and check why the cross term averages to zero. For the last investigation use log products from Surprise and slopes from Change, Rates & Accumulation.',
    sections:[
      {
        unit:'drift',title:'Change the clock, preserve the process',
        teach:'In a short interval h seconds write the evidence increment as vh + σ√h Z. Here v is average evidence per second, σ is a spread per square root second, and Z is a fresh draw with mean zero and variance one. A Gaussian diffusion uses normal draws. A fair ±1 draw gives the same first two moments for a classroom walk but a different distribution. Over n independent increments the unrestricted variance is nσ²h. This proportionality to elapsed time motivates the square root.',
        worked:'Take v = 2 and σ = 3. With h = .25, one step has mean .5 and noise amplitude 1.5. Four steps have mean 2 and variance 9, as does one full second under the same rule. If we multiplied noise by h instead, the four-step variance would shrink to 2.25.',
        predict:'What happens to the variance if neighboring steps share the same random error?',
        investigate:'Use v = 0 and σ = 1 for two half-second steps. Enumerate all four equally likely sign pairs, then repeat using one shared sign. Compare the mean of the squared totals.',
        check:'Independent totals are √2, 0, 0 and −√2. Their mean square is 1. With perfect persistence the totals are ±√2 only and the mean square is 2. Elapsed time alone does not settle noise scale.',
        repair:'List the units. Squaring σ gives evidence squared per second. Multiplying this variance rate by seconds gives evidence squared. Only then take a square root.',
        independent:'Unrestricted simulated sums after two seconds have mean 6 and variance 8. Under stationary independent steps, recover drift and nonnegative noise scale. Predict mean and variance per .02-second step and give a failure check.',
        solution:'v = 6/2 = 3 and σ = √(8/2) = 2. Each step has mean .06 and variance .08. Compare disjoint increment correlations and variance across durations. Early stopping would select the remaining trajectories.',
        delayed:'A walk advances every 100 ms. Independent increments have mean .08 and standard deviation .3 evidence units. Redesign it for 25 ms while preserving one-second unrestricted moments. What does this fail to preserve automatically?',
        standard:'Mean .02 and standard deviation .15 per new step. Both designs give mean .8 and variance .9 per second. First-crossing times may change because observations become more frequent, even if endpoint moments agree.'
      },
      {
        unit:'bounds',title:'Passing a line between observations',
        teach:'A first passage counts the first threshold touched, even if the path immediately reverses. Drawing only at sparse times can miss a crossing. Consider a walk on integers starting at zero with steps +1 of probability p or −1 otherwise. With absorbing boundaries at ±2, the first two draws either decide on ++ or −−, or return to zero. A fresh pair then faces exactly the same problem.',
        worked:'Write U for the eventual chance of reaching +2 first. Then U = p² + 2p(1 − p)U. At p = .75, U = .5625/.625 = .9. Expected step count E satisfies E = 2 + .375E so E = 3.2. With boundaries at ±1, one draw suffices and the upper chance is .75. Caution changes speed and accuracy even though the cues stay fixed.',
        predict:'Will increasing the boundary to ±2 always improve upper-choice probability?',
        investigate:'Compute both probabilities at p = .5 and .25. Then take the sample steps +,+,−,−,−,−. Compare stopping at every step with inspecting only after steps three and six.',
        check:'At .5 both give .5. At .25 the wider bound gives .1, exaggerating misleading evidence. The fine record stops at +2 on step two. A hypothetical unrestricted record inspected only at steps three and six shows +1 then −2.',
        repair:'Sum signed steps to get positions first. In the recurrence, a return to zero incurs a new expected wait. Dropping this branch loses probability mass.',
        independent:'Starting at zero with independent ±1 steps, upward probability .6 and boundaries ±2, how many paths per hundred are expected to be undecided after four steps? Find the chance of a timely upper response and reconcile it with the eventual chance.',
        solution:'A pair returns with probability .48. About 23.04 per hundred survive two pairs. Upper by four is .36(1 + .48) = .5328. Eventual upper is .36/.52 ≈ .6923 because later opportunities remain.',
        delayed:'A walk starts at zero and moves independently by ±1 until ±2. Eventual upper to lower odds are 9 to 1. Recover the chance of a positive step, the expected number of steps, and the effect of adding a fixed 200 ms motor delay.',
        standard:'Each return resets the walk, so upper to lower odds equal [p/(1 − p)]². Require p = .75 and 3.2 steps. A delay adds .2 seconds to observed time and leaves choice unchanged absent a response deadline.'
      },
      {
        unit:'censoring',title:'Keep the timeouts in the fit',
        teach:'Use a simpler discrete model before fitting a diffusion. At each tick an undecided trial ends with probability q, called its hazard. Given a response, probability p chooses upper. Assume both numbers constant across ticks. A tick ending upper has probability qp. Ending lower has q(1 − p). Surviving has 1 − q. A timeout after two ticks contributes (1 − q)². Multiply the factors for independent trials to get a likelihood, a score for parameters given the observed paths.',
        worked:'A trial ending upper at tick two contributes (1 − q)qp. One ending lower at tick one contributes q(1 − p). One timeout contributes (1 − q)². At q = .5 and p = .8 the product is .2 × .1 × .25 = .005. No final guess is imputed to the censored trial.',
        predict:'Does lowering q necessarily lower the fraction of upper choices among those who respond?',
        investigate:'Use p = .8, two ticks, and q = .5 then .25. For 100 trials compute expected upper responses, total responses and timeouts at each setting. Compare conditional and unconditional fractions.',
        check:'At .5 expect 60 upper among 75 responses and 25 timeouts. At .25 expect 35 upper among 43.75 responses and 56.25 timeouts. The conditional fraction stays .8 by construction. Dependence of p on time would change this.',
        repair:'Each trial contributes one factor per tick it was at risk. A response on tick one cannot also contribute a survival on tick two.',
        independent:'Assume a constant response hazard q per tick and a constant upper fraction p given a decision. Six decisions occur at tick one, three at tick two, with one timeout after two. Across responders five choose upper. Determine the number of survival ticks and write the likelihood for the exact labeled records. How can the timing of errors challenge the model?',
        solution:'Four survive the first tick and one survives the second. Up to a parameter-independent ordering factor the likelihood is q⁹(1 − q)⁵p⁵(1 − p)⁴. A systematic change in the upper fraction by tick across new samples contradicts constant p.',
        delayed:'All ten independent trials are unresolved after three ticks. Under a constant hazard q and upper fraction p among responses, what likelihood remains? Which parameter cannot be learned? Contrast a missing log file.',
        standard:'The likelihood is (1 − q)³⁰, greatest at q = 0 if allowed. It is flat in p. A missing file gives no evidence that the paths survived. Require a recording model before including those trials.'
      },
      {
        unit:'identify',title:'Recover a rule and then try to break it',
        teach:'Count responses R, upper choices U and all ticks at risk T. Taking logs turns the hazard score into R ln q + (T − R) ln(1 − q), plus the choice score U ln p + (R − U) ln(1 − p). The slope in q is R/q − (T − R)/(1 − q). It vanishes at R/T and falls as q grows. Likewise p = U/R where R is positive. All-success or all-failure optima can lie at the endpoints. These fitted fractions describe the discrete model only. In a diffusion starting at zero, multiplying drift, noise and bounds together by the same positive constant preserves all decisions path by path.',
        worked:'Twenty trials give eight upper and four lower on tick one, then two upper and two lower on tick two. Four time out. The first tick has 20 at risk and the second eight. Thus q = 16/28 and p = 10/16. Yet upper fractions 8/12 and 2/4 differ. Repeated evidence for a decline might favor lapses or easier trials finishing first.',
        predict:'Can two mechanisms agree on all pooled choices and still differ in a way your data can expose?',
        investigate:'On 100 trials compare two rules with q = .5 for two ticks. Rule A has p = .6 throughout. Rule B has p = .8 then .2. Compute the expected joint counts. Decide what recording would distinguish them.',
        check:'Both produce 45 upper, 30 lower and 25 timeouts. A has 30 then 15 upper. B has 40 then five. Pooled accuracy and the time histogram together cannot recover this association. Preserve time paired with choice.',
        repair:'Do not estimate q by dividing responses by entrants if several ticks were possible. For scale ambiguity in a diffusion, fix a unit convention before discussing recovery.',
        independent:'Under a constant response hazard q per tick and constant upper fraction p given a response, a two-tick record has 30 entrants, ten tick-one responses, eight tick-two responses and 12 timeouts. Of the 18 responses, 12 are upper. Fit q and p. State a prediction for the next 100 entrants and one diagnostic for model failure.',
        solution:'T = 30 + 20 = 50. q = .36, p = 2/3. Expect 40.96 timeouts, 39.36 upper and 19.68 lower. Compare the conditional hazard between ticks on new trials or the upper fraction by tick.',
        delayed:'At a one-tick deadline 80 entrants give 24 upper, 16 lower and 40 timeouts. Fit a constant response hazard and constant upper fraction, predict upper choices by tick three with the deadline extended, then construct a rival with the same observed data law and a different prediction.',
        standard:'Require q = .5 and p = .6. The model predicts 80 × .6 × (1 − .5³) = 42 upper. A rival with zero later hazard predicts 24. State why extrapolation needs an untested stability assumption.'
      }
    ],
    project:'Fit a joint choice and latency model. Constructed counts for 40 trials are upper/lower at the first 200 ms tick (12,4), at the second (9,3), then 12 timeouts. Derive p and q, simulate or enumerate an expected sample twice as large, and lock predictions before scoring a second block of 40 with counts (16,4), (4,6) and 10 timeouts. Compare against a rival with q = .5 throughout and p = .8 then .4. Did the rival benefit from seeing the test? Require a new block for an honest comparison if so. Separately, Ratcliff & McKoon (2008), experiment 2, report median response-time changes of 120–200 ms and fit boundary separation .109 for speed and .152 for accuracy. Contrast that account with attentional lapses. Specify a follow-up manipulating stimulus quality and instruction independently.',
    rubric:'Submit trial-level likelihood logic and either code with a fixed seed or an exact enumeration. Show boundary cases and compare log scores including timeouts. Distinguish fitted parameters from measured times and a teaching hazard from continuous accumulation. Report the scale ambiguity, one directional forecast for each rival, and how nondecision time or undetected crossings would affect interpretation.',
    sources:[
      ['Ratcliff & McKoon · The Diffusion Decision Model','https://pmc.ncbi.nlm.nih.gov/articles/PMC2474742/','Use §4.2, Tables 1–2 and Figure 9. Separate observed quantiles from estimated bounds and list parameters held common across instructions.'],
      ['Ratcliff & Childers · Individual Differences and Fitting Methods','https://pmc.ncbi.nlm.nih.gov/articles/PMC4517692/','Inspect Table 5. Compare association with generating parameters against exact recovery, particularly with few observations.']
    ]
  },
  inferences: {
    title:'From a prediction to a defensible claim',
    question:'If an early grade predicts a later grade, what would happen if a school changed the grade it reported?',
    preparation:'Work through Design & Causal Contrasts and the memory forecasting lab first. Check that you can average a difference and describe an intervention. If three differences are 0, 1, 5, the mean is 2. Reweighing the observations changes the target. Write out what would change in the world under each intervention before drawing any arrows.',
    sections:[
      {
        unit:'reconstruct',title:'Prediction after a long delay',
        teach:'Reanalysis uses earlier observations. Replication requires new observations. To evaluate a forecast, isolate every step that can use the hidden outcome, including model selection. Removing a delay surrounded by earlier and later points tests interpolation. Hiding every point after a cutoff tests forward prediction. The target may be the same individual at a later time, another individual at the same time or a new population. Separate those claims.',
        worked:'Table 3 of Murre & Dros (2015, CC BY 4.0) reports Dros savings .317 at one day and .230 at two days. Savings is the fractional reduction in study time on relearning. A forecast that carries the one-day value forward overpredicts by .087. The corresponding Ebbinghaus values .337 and .278 give error .059. Two individual histories cannot estimate general population variation.',
        predict:'Would a straight line extrapolated from days one and two necessarily beat carrying the last observation forward?',
        investigate:'For Dros, forecast day six by both rules before comparing with the reported .168. Calculate the error with and without flooring the line at zero. State whether this restriction belongs to the definition of savings.',
        check:'A daily slope of −.087 gives .230 − .348 = −.118. Absolute errors are .286 for the line, .168 for the floored line and .062 for persistence. Negative savings is possible if relearning takes longer. A floor adds a modeling assumption.',
        repair:'Convert times to a single unit before extrapolating. Leave four days between day two and day six. A new loss chosen after seeing the test result also counts as tuning.',
        independent:'A fictional learner shows .50, .40, .28 savings on days one, three and seven. Compare a line through the first two values with persistence for the third. Explain what breaks if the seventh day was also used to select the two rules.',
        solution:'Slope −.05 per day gives .20 with absolute error .08. Persistence gives .40 with error .12. Choosing rules after seeing day seven invalidates its use as an untouched assessment. Keep a later delay or a new series.',
        delayed:'A team fits a model on delays 1, 3 and 9 hours from one person and reports small test error at 6 hours. It claims reliable month-ahead performance on new people. Specify two distinct blocked evaluations and the uncertainty unit for each.',
        standard:'Require holding out late times from all training choices, then holding out whole participants including preprocessing. An honest combined claim needs both restrictions. Report variation across independent people for population claims and across justified independent histories or blocks for temporal claims. A lone trajectory is limited.'
      },
      {
        unit:'resampling',title:'When more resamples cannot help',
        teach:'An estimator is consistent for a target if the chance of missing it by more than any fixed positive tolerance tends to zero as independent sample size grows. For independent, identically distributed measurements of mean μ and variance σ², the mean squared deviation of their mean from μ is σ²/n. On the event that the error magnitude reaches ε, the squared deviation is at least ε². Therefore that event has probability at most σ²/(nε²). The bound proves consistency for a finite variance. It does not fix selection bias.',
        worked:'For a binary outcome the variance is at most .25. A mean from 1,000 independent draws misses its population probability by at least .10 with probability at most .025. Duplicating each of 100 draws ten times still gives the original mean of 100. The same proof gives a bound of .25 instead.',
        predict:'If the only two people sampled each answered twice, can resampling four separate answers reproduce person-to-person variation?',
        investigate:'Let person A give (0,0) and B (1,1). Draw two people with replacement, retaining their responses, and enumerate AA, AB, BA, BB. Compare the variance of their means with four independent fair answer draws.',
        check:'Person resampling gives means 0, .5, .5, 1 with variance .125. Individual answer resampling gives .25/4 = .0625. The bootstrap approximates resampling a population by resampling observed units. With two people the approximation is precarious.',
        repair:'Distinguish n, the number of independent sampled units, from B, the number of simulated resamples. Increasing B stabilizes the simulated distribution conditional on these observations.',
        independent:'A school samples 25 classes of exactly ten students. Within each class every response is identical. Assume independent fair binary responses across classes. Compare standard errors from the valid and naive analyses and choose a resampling algorithm.',
        solution:'The valid error is √(.25/25) = .10, versus √(.25/250) ≈ .0316. Draw 25 whole classes with replacement per replicate and preserve all members. This targets equally sized classes sampled under the stated scheme.',
        delayed:'An opt-in study grows to a million independent volunteers but never samples nonvolunteers. Volunteer success is .8, nonvolunteer success .4 and volunteers make up one quarter of the target. Find the limiting bias and explain what a bootstrap would miss.',
        standard:'Target .25 × .8 + .75 × .4 = .5. The volunteer mean tends to .8, giving bias +.3. A bootstrap from volunteers alone cannot identify the missing population. Require either a sampling remedy or a defensible sensitivity assumption.'
      },
      {
        unit:'backdoor',title:'An adjustment proof with a missing arm',
        teach:'A causal diagram lists assumed direct causes as arrows without directed loops. A backdoor path starts with an arrow into treatment A. In A ← C → Y, measuring and conditioning on C can block this common cause. Suppose outcomes under each treatment a, denoted Y(a), are independent of treatment given C. Average subgroup means E[Y(a) | C] using the population shares of C. By that independence these equal E[Y(a) | A = a, C]. Consistency replaces Y(a) with observed Y in that group. Positivity ensures the required treated and untreated groups exist. These are substantive assumptions.',
        worked:'Let two neighborhoods have shares .6 and .4. For a well-defined tutoring policy the observed success rates under tutoring are .7 and .8, and without it .5 and .5. If residence suffices to remove confounding and the interventions are comparable, the adjusted contrast is .6 × .2 + .4 × .3 = .24.',
        predict:'What if every student in the second neighborhood receives tutoring?',
        investigate:'Keep the first pair of rates and the second treated rate fixed. Move the unobserved second control rate from zero to one. Find the range of contrasts, then explain whether sampling more students under this policy fills the gap.',
        check:'The contrast is .44 minus .4 times the unknown risk. Values range from .04 to .44 under the stated exchangeability assumptions. The sign survives, but the exact size needs evidence where the policy supplies none.',
        repair:'A smooth regression can return a number for an empty cell. Label the extrapolation and identify the assumption responsible for it. Do not cite fit in supported cells as proof.',
        independent:'Let P(C = 1) = .3. Risks under treatment for C = 0,1 are .4,.9. Untreated risks are .5,.7. Compute the adjusted difference. Draw a rival diagram in which C is a mediator and explain the estimand change.',
        solution:'Weights .7 and .3 give −.07 + .06 = −.01. In A → C → Y, forcing both arms to share a distribution of C can remove the mediated path. The simple backdoor justification for a total effect fails.',
        delayed:'Analysts restrict a study to sites with both arms after discovering 40% of the target lacks controls. The retained contrast is .10 and the excluded treated mean is .60 on a binary outcome. Derive bounds for the original target and state the required assumptions.',
        standard:'Under valid conditional contrasts and known shares, .6 × .10 + .4 × (.60 − u) gives −.10 to .30 for u between zero and one. State that restriction changes the population. Overlap elsewhere cannot identify u.'
      },
      {
        unit:'collide',title:'A path opened by a descendant',
        teach:'To test graphical separation, trace each path ignoring arrow direction for travel but retaining arrowheads. An interior node with both arrows pointing into it is a collider on that path. A path is open when no other interior node is conditioned on and every collider is conditioned on or has a conditioned descendant. If every path is closed, a distribution obeying the graph’s independence rules implies conditional independence. An open path permits dependence without guaranteeing it.',
        worked:'A and B are independent fair binary skills. Either earns a shortlist place S. A badge D is awarded with probability .8 when shortlisted and .2 otherwise. In A → S ← B and S → D, restricting to badge holders opens the path. Among those with A = 0 and a badge, P(B = 1) = .8/(.8 + .2) = .8. With A = 1 it is .8/(.8 + .8) = .5.',
        predict:'Could the graph allow dependence while a particular badge mechanism produces none?',
        investigate:'Replace both badge probabilities by .6. Then swap the original .8 and .2. Compute the association in the selected group in both cases.',
        check:'Equal selection weights give .5 in both groups. Swapping gives .2 for A = 0 and .5 for A = 1. Selection can even reverse the direction of the contrast.',
        repair:'The collider is defined on one path. Check every path afresh, including routes through common ancestors. Conditioning can close one path while opening another.',
        independent:'A campaign is chosen based on prior interest C, which also predicts response Y. Assume no direct campaign effect on Y for this exercise. Both campaign A and Y influence a survey return R. Draw the two paths connecting A and Y. When would conditioning on C alone suffice? What if you have only returns?',
        solution:'C blocks A ← C → Y, leaving A → R ← Y closed when R and descendants are unselected. If this describes all confounding and overlap holds, C can suffice. Return-only data select R and open a second path requiring additional selection assumptions.',
        delayed:'Independent fair bits X and Y feed Z, which is one exactly when they differ. Only records with Z = 0 are retained. Compute the selected risk difference for Y across X. Would a random half of all records have this problem?',
        standard:'Retained pairs 00 and 11 produce a difference of 1 despite marginal independence. Random selection independent of both preserves the population difference of zero in the selected distribution, with finite sampling variation. Require a collider or selection explanation.'
      },
      {
        unit:'preempt',title:'A backup that never fired',
        teach:'A but-for claim asks whether removing a candidate cause would remove the effect. Preemption challenges its necessity. Specify which variables respond normally to an intervention and which are held fixed. An actual-process account traces an unbroken route to the effect. A contingency account asks whether dependence appears under an admissible change such as disabling a backup. Neither the choice of contingency nor the right description of the effect follows from the final outcome alone.',
        worked:'A first and a backup signal are both available. The first is accepted immediately. The backup is accepted only if the first fails. Eventual success survives removing either. Now disable backup availability. Removing the first changes success. Disable the first instead and the backup also passes this simple contingency test. A symmetric test risks crediting a route that never completed.',
        predict:'Would observing only eventual success distinguish preemption from redundant simultaneous causes?',
        investigate:'Make a four-row table for availability 00, 01, 10, 11. Record which paths complete under first-arrival priority and under two independent parallel paths. Then compare the eventual outcomes.',
        check:'Both rules give eventual outcomes 0,1,1,1. At 11 only the first path completes under priority, while both complete under parallel operation. A log of accepted signals could distinguish the models.',
        repair:'Holding backup availability fixed still allows its acceptance to respond to a failed first signal. Freezing acceptance instead is a different intervention. Name it explicitly.',
        independent:'An early reminder arrives at noon. A scheduled 1 pm reminder is canceled if an answer is filed. An immediate answer follows either reminder when delivered. Evaluate “the noon reminder caused the answer” under two deadlines and defend a choice of effect.',
        solution:'With a 12:30 deadline, removing noon prevents timely success. By 2 pm the backup succeeds. An actual-process argument favors noon in both descriptions. A decision about lateness can justify the earlier deadline independently of the causal verdict.',
        delayed:'A switch routes power through cable A when available, otherwise B. Both work. An analyst credits both because either would be necessary if the other were disconnected. Challenge that test, offer its strongest defense and specify an observation that distinguishes standby from parallel supply.',
        standard:'Require the two counterfactuals, the actual current path, and the difference between capacity for supply and participation in this event. A current meter on B could separate the models. Accept competing judgments with explicit criteria and a response to the symmetry objection.'
      }
    ],
    project:'Audit a predictive result before recommending a policy. Cortez & Silva (2008), Table 3, report 92.6% binary accuracy for a random forest with prior grades and 85.0% without them on the Portuguese subject. Before analyzing the counts, draw rival diagrams for earlier achievement as a cause versus a marker of preparation. Define an intervention on the reported mark separately from tutoring. In our regrouping of Cortez’s UCI Student Performance data (CC BY 4.0), 69 of 157 with first marks below ten eventually scored at least ten, compared with 480 of 492 at or above ten. Compare the first-mark rule with always predicting success. Add 20 hypothetical unlinked records below ten and bound the risk difference. A school identifier is absent in this grouped teaching extract. Design a school-level holdout and defend an ethically permissible next study without assigning anyone a grade.',
    rubric:'Require the predictive table, subgroup denominators, a stated target, consequences of false negatives, two diagrams with a justified adjustment set or an explanation of nonidentification, and a missingness analysis. Match the high versus low first-mark contrast to the correct sign. Keep the published evaluation separate from your in-sample rule. Critique selection at record linkage and explain why a population contrast alone cannot decide an individual cause.',
    sources:[
      ['Cortez & Silva · Using Data Mining to Predict Secondary School Student Performance','https://repositorium.uminho.pt/handle/1822/8024','Compare input setups A, B and C before Table 3. Identify the consequence of missing identifiers for the population analyzed.'],
      ['Cortez · UCI Student Performance','https://archive.ics.uci.edu/dataset/320/student+performance','Use the Portuguese subject, G1 and G3 only. The supplied counts group scores at ten and discard all other variables. Data license CC BY 4.0.'],
      ['Creative Commons · Attribution 4.0','https://creativecommons.org/licenses/by/4.0/','Review attribution and notice of changes for the grouped UCI counts and the Murre & Dros values.'],
      ['Murre & Dros · Replication and Analysis of Ebbinghaus’ Forgetting Curve','https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0120644','Check Table 3 and its timing note. Compare the same nominal delay across histories.'],
      ['Adhikari, DeNero & Wagner · The Bootstrap','https://inferentialthinking.com/chapters/13/2/bootstrap/index.html','Read §§13.2.4–5. Identify the unit sampled with replacement and decide what must change in a classroom sample.'],
      ['Causal Inference in R · Potential outcomes','https://www.r-causal.org/chapters/03-po-counterfactuals.html','Use §3.2 to state exchangeability, positivity and consistency for your intervention.'],
      ['Causal Inference in R · Causal diagrams','https://www.r-causal.org/chapters/04-dags','Draw the common cause and collider in §4.3 before choosing controls.'],
      ['Menzies & Beebee · Counterfactual Theories of Causation','https://plato.stanford.edu/entries/causation-counterfactual/','Read §1.3. Defend one response to preemption, then steelman an objection.']
    ]
  }
});
