// Item contract: problem, target, diagnostic distractor, interpretation, worked reasoning.
// Changes to the generators require a new bank identifier to preserve historical scores.
(() => {
  const original={
    rates:(x,b)=>['A '+(b?'bird census':'transcription service')+' flags '+x+' of 20 real targets and 4 of 80 distractors. Find the hit rate.',x/20,x/(x+4),'You may have conditioned on flags instead of targets.','Keep the 20 true targets, including misses. Divide '+x+' by 20.'],
    criterion:(x,b)=>['A '+(b?'taster':'listener')+' has z(hit) = '+x/10+' and z(false alarm) = −0.4. Find d′.',(x+4)/10,(x-4)/10,'Subtracting a negative moves right on the number line.','The separation is '+x/10+' minus negative .4. Criterion would use a sum.'],
    sampling:(x,b)=>['An independent '+(b?'survey':'trial')+' mean has standard error '+x+'. Quadruple the sample size at fixed variance. Find the new SE.',x/2,x/4,'Variance and standard error scale differently.','Use the square root of the size multiplier. Divide '+x+' by √4.'],
    bayes:(x,b)=>['A '+(b?'spam filter':'scanner')+' detects '+x+' of 20 targets and falsely flags 5 other cases. What fraction of flags are true targets?',x/(x+5),x/20,'A hit rate conditions on the actual targets. Reverse the condition here.','Group all flags. Divide '+x+' by '+(x+5)+'.'],
    learning:(x,b)=>['A logistic '+(b?'sound':'image')+' classifier predicts .5 for a positive example. Feature '+x+', rate .1 and weight 0. Find the updated weight.',x/20,.05,'Did you update the bias instead of the weight?','Multiply the error .5 by the rate .1 and feature '+x+'. Add to zero.'],
    inquiry:(x,b)=>['A group of '+(b?'judges':'forecasters')+' has variance '+x+'. Each moves halfway toward the mean. Find the new variance.',x/4,x/2,'Variance squares the deviations.','The mean stays put. Deviations halve, so multiply '+x+' by .25.'],
    savings:(x,b)=>['A '+(b?'dancer relearns steps':'learner relearns a route')+' in '+x+' minutes after an initial 20. Find the savings fraction.',1-x/20,x/20,'That is the fraction of time still needed.','Subtract '+x+' from 20 before dividing by 20.'],
    decay:(x,b)=>['A '+(b?'chemical tracer':'memory trace')+' starts at '+x+' units with a half-life of 3 hours. Find the amount after 9 hours.',x/8,x/2,'One half-life is only three hours.','Nine divided by three is three. Halve '+x+' three times.'],
    fit:(x,b)=>['Two '+(b?'forecast':'model')+' residuals are +'+x+' and −'+x+'. Compute the root mean squared error.',x,0,'A mean signed error can hide symmetric misses.','Square both, average, then take the positive square root.'],
    plasticity:(x,b)=>['A '+(b?'robot':'learner')+' predicts '+x/20+'. Target zero, rate .2. What is the new prediction?',x/25,x/100,'Distinguish the amount removed from the amount remaining.','A fifth of the old prediction is removed. Keep four fifths of '+x/20+'.'],
    transfer:(x,b)=>['A randomized '+(b?'translation':'retrieval')+' exercise has '+x+' correct out of 20 in treatment and 3 out of 10 in control. Find treatment proportion minus control proportion.',x/20-.3,(x-3)/20,'The groups have different denominators.','Divide within each group first. Subtract .3 from '+x/20+'.']
  };
  // Version 2. Each pair changes the inference or an assumption. Varying x within
  // one member is numerical practice on that method, never proof of transfer.
  const contrasts={
    rates:x=>[
      [`A radar logs ${x} hits, 5 misses and 22 false alarms. What fraction of real events was missed?`,5/(x+5),5/(x+27),'False alarms occurred without a target.','Divide five misses by hits plus misses.'],
      [`A wildlife camera catches ${x} animals. Its hit fraction is exactly one quarter. How many animals did it miss?`,3*x,4*x,'Total visits include detections.','Recover four times the hits, then remove the hits.']],
    criterion:x=>[
      [`A detector has d′ = 1 and z(hit) = ${x/20}. Recover z(false alarm).`,x/20-1,x/20+1,'Check which term is subtracted.','Rearrange d′ = z(H) − z(F).'],
      [`At a new threshold both z scores fall by ${x/10}. Find the change in c = −(z(H)+z(F))/2.`,x/10,0,'Separation stays fixed, but the midpoint shifts.','Negating the mean of two equal negative shifts gives a positive change.']],
    sampling:x=>[
      [`The population SD is ${2*x}. With independent draws how many give a mean SE of 2?`,x*x,x,'SD divided by SE gives the square root of n.','Square the ratio to recover n.'],
      [`A sample mean has SE ${x}. The mean is recomputed using nine identical copies of every row, nine occurrences per original. What is its actual SE?`,x,x/3,'Are the new rows independent?','Copying every row equally leaves the estimator unchanged in every sample.']],
    bayes:x=>[
      [`Of 100 alerts, ${x} are false. Among the 200 actual targets, what fraction triggered an alert? Each target has one trial.`,(100-x)/200,(100-x)/100,'Condition on targets rather than alerts.','Subtract false alerts from 100 before dividing by 200 targets.'],
      [`A binary signal has posterior odds ${x} to 1 in favor of a target. What is the probability of no target?`,1/(x+1),1/x,'Odds compare two parts.','One part of the total belongs to no target.']],
    learning:x=>[
      [`A binary logistic model predicts .5 on a negative example with feature ${x}. Rate .2. Find the change in weight for cross-entropy descent.`,-x/10,x/10,'The prediction is too high.','Multiply (0 − .5) by the feature and rate.'],
      [`The cross-entropy gradient of a logistic bias is −.25. Descent raises the bias by ${x/100}. Recover the learning rate.`,x/25,x/400,'A small slope produces only part of the step size.','Divide the observed increase by .25.']],
    inquiry:x=>[
      [`After opinions moved halfway to a fixed mean, variance became ${x}. What was the initial variance?`,4*x,2*x,'Variance uses squared distance.','Undo the factor of one quarter by multiplying by four.'],
      [`A common offset of ${x} points is added to every judgment. Initial variance was ${x+2}. Find the resulting variance.`,x+2,2*x+2,'Does an offset change the spread?','The mean shifts too, so every deviation is unchanged.']],
    savings:x=>[
      [`A pilot retains a savings fraction of .25. Initial training took ${4*x} hours. Find relearning time in hours.`,3*x,x,'The saved hours have been removed.','Three quarters of the original time remain.'],
      [`A maze takes ${x+20} seconds on relearning after 20 seconds initially. Compute signed savings as a fraction.`,-x/20,x/20,'A longer second attempt can yield negative savings.','Subtract relearning from initial time, then divide by initial time.']],
    decay:x=>[
      [`A sample fell to ${x} mg after two half-lives. Find its initial mass in mg.`,4*x,x/4,'Reverse the decay to look back in time.','Double the remaining mass twice.'],
      [`A trace starts at ${8*x} units and falls exponentially to ${x} after ${3*x} minutes. Find the half-life in minutes.`,x,3*x,'The elapsed interval includes several halvings.','One eighth requires three halvings. Divide elapsed time by three.']],
    fit:x=>[
      [`The RMSE on four predictions is ${x}. Three have zero error. Find the absolute fourth residual.`,2*x,4*x,'The averaging precedes the square root.','One squared residual equals four times the squared RMSE. Take its positive root.'],
      [`An intercept correction subtracts ${x} from every prediction. The two residuals, prediction minus observation, were ${x} and ${3*x}. Find the new RMSE.`,Math.SQRT2*x,x,'The result of averaging absolute errors is different.','New residuals are zero and twice the correction. Average their squares and take the root.']],
    plasticity:x=>[
      [`A trace learns toward 1 from zero. Its first prediction after updating is ${x/40}. Recover its constant delta-rule rate.`,x/40,1-x/40,'The initial error is positive one.','Divide the change by target minus old estimate.'],
      [`A learner predicts ${x/20}. Two successive targets are zero, with update rate .5 each time. Find the final prediction.`,x/80,0,'The second error is smaller than the first.','Keep half of the current estimate twice.']],
    transfer:x=>[
      [`Treatment success was ${(x+10)*2}% and the treatment-minus-control difference was ten percentage points. Recover the control proportion.`,(2*x+10)/100,(2*x+30)/100,'Treatment was higher.','Subtract ten percentage points and divide by 100.'],
      [`Two equal groups have ${x} and 20 successes among 50 participants each. What fraction succeeded across both groups?`,(x+20)/100,(x+20)/50,'Count participants in both groups.','Divide the combined successes by 100.']],
    crossroads:x=>[
      [`Two theories disagree on ${x} of 30 probes. How many further distinguishing probes must be added to reach 20 disagreements?`,20-x,30-x,'Existing agreements are irrelevant to the target count.','Subtract the current disagreements from twenty.'],
      [`On ${x} cases two binary classifiers make opposite predictions. The first is correct twice. How many answers does the second get right if there is one correct label per case?`,x-2,x,'Disagreement does not always favor one model.','Opposite binary predictions partition the correct answers. Remove the first model’s two.']],
    symbols:x=>[
      [`A symbol permits ${x} interpretations in one context and 2 in another. Exactly one overlaps. Count distinct interpretations in their union.`,x+1,x+2,'A shared reading appears on both lists.','Add the counts and remove the overlap once.'],
      [`Each of ${x} readings of A gets weight 2. Each of 5 readings of B gets weight 1. Find the normalized probability of A.`,2*x/(2*x+5),x/(x+5),'Equal weights would count readings directly.','Double the A count, then divide by total weight.']],
    levels:x=>[
      [`A model moves halfway toward a target starting at zero. It reaches ${x}. Infer the target.`,2*x,x/2,'The observation is already halfway along.','Divide the observed change by one half.'],
      [`Two learning steps each close half the remaining gap to ${4*x}. Starting at zero, what is the final estimate?`,3*x,4*x,'The second step uses the remaining gap.','One quarter of the initial gap remains. Subtract that from the target.']],
    ions:x=>[
      [`A passive membrane with only two channels balances at −${x} mV. Reversals are 0 and −80 mV. Find the fraction of total conductance at −80 mV.`,x/80,1-x/80,'Check which reversal pulls voltage downward.','Divide the balance voltage by the only nonzero reversal.'],
      [`The only passive conductances are ${x} nS at +20 mV and ${3*x} nS at −60 mV. Find the balance voltage in mV.`,-40,-20,'The two channels have unequal weights.','One quarter of +20 plus three quarters of −60.']],
    impulses:x=>[
      [`After half of a pulse remains, a new +2 mV pulse brings voltage above rest to ${x+2} mV. Find the first pulse size in mV.`,2*x,x,'The residual is only half the original.','Remove two and double the remainder.'],
      [`An initial ${4*x} mV displacement above rest halves in each interval. After two intervals apply −2 mV. Find final displacement in mV.`,x-2,2*x-2,'Count both intervals.','Divide by four, then subtract two.']],
    vesicles:x=>[
      [`Among ${4*x} release sites, ${x} releases are expected on average. Sites have equal marginal probability. Find that probability.`,.25,.75,'The expected count describes releases.','Divide expected releases by sites.'],
      [`Two independent release sites each fail with probability ${x/20}. Find the probability of at least one release.`,1-(x/20)**2,1-x/20,'One site failing leaves another chance.','Remove the joint failure probability from one.']],
    circuits:x=>[
      [`A shunt brings total conductance to ${x+20} nS. Removing it leaves 20 nS. Find shunt conductance in nS.`,x,x+40,'Removing the shunt reverses addition.','Subtract the remaining conductance from the total.'],
      [`Capacitance is ${2*x} pF. Two parallel conductances are ${x} and ${3*x} nS. Find the passive time constant in ms.`,.5,2,'Both paths contribute.','Divide capacitance by total conductance. A pF per nS is one ms.']],
    localize:x=>[
      [`A region responded on ${x} of 40 language trials and 20 other trials. Find the response rate given language.`,x/40,x/(x+20),'Start with all language trials.','Divide language responses by forty.'],
      [`A scan pattern is twice as likely under task A as B. Prior odds A to B are 1 to ${x}. Only these tasks are possible. Find P(A | pattern).`,2/(x+2),2/x,'Posterior odds still need normalization.','Updated odds are 2 to the prior B weight. Divide two by the updated total.']],
    phonology:x=>[
      [`Voicing begins ${x} ms before release at 80 ms. Find signed voice onset time, voicing minus release, in ms.`,-x,x,'Preserve the order of landmarks.','Voicing comes first, so the difference is negative.'],
      [`A 1000 Hz recording has a lag of ${x} samples. At 4000 Hz, how many samples represent the same duration?`,4*x,x/4,'Higher sampling rates need more samples.','Multiply the count by the ratio of rates.']],
    structure:x=>[
      [`A grammar allows ${x} readings for each of three structures but two pairs fail agreement. Count licensed pairs.`,3*x-2,3*x,'Check the agreement constraint.','Count all pairs and remove two.'],
      [`Three mutually exclusive attachments allow ${x}, 2 and 4 distinct completions respectively. Count complete parses.`,x+6,8*x,'Only one attachment is selected.','Add the disjoint completion counts.']],
    meaning:x=>[
      [`A survey has ${x} rooms. How many possible integer counts satisfy “at least two”, including all rooms?`,x-1,x-2,'Count the endpoint.','Counts run from two to the total inclusive.'],
      [`For ${x} independent binary switches, how many configurations satisfy “exactly one is on”?`,x,2**x,'The total includes states with several on.','Choose the single active switch.']],
    logicform:x=>[
      [`Of ${x} binary variables one must copy another. Count legal truth assignments with all others free.`,2**(x-1),2**x,'A constrained variable contributes no independent bit.','Remove one free choice before exponentiating.'],
      [`A disjunction of ${x} different Boolean variables is true. Count satisfying assignments.`,2**x-1,2**x,'One row makes every term false.','Subtract the all-false row from the full truth table.']],
    rolesmind:x=>[
      [`Each of ${x} signs admits two correct actions out of five. Count mismatched sign–action pairs.`,3*x,2*x,'Two are accepted per sign.','Three incorrect actions remain per sign.'],
      [`A lookup table assigns a single action to each of ${x} states. Two actions are available independently per state. How many tables are possible?`,2**x,2*x,'Count whole tables, not individual entries.','Multiply two choices for each state.']],
    awareness:x=>[
      [`Of ${x+5} trials, 3 contradict a rule and 2 lack reports. What fraction of reported trials contradict it?`,3/(x+3),3/(x+5),'Only observed reports enter this denominator.','Remove two missing trials before dividing three by the remaining total.'],
      [`A universal claim survives ${x} tests. One reliable counterexample is then observed. How many of these observations individually falsify the claim?`,1,x,'Consistent examples do not falsify it.','Count the one incompatible case.']],
    categories:x=>[
      [`Two coders agree on ${x} episodes, disagree on 4 and leave 2 unrated. Find agreement among jointly rated episodes.`,x/(x+4),x/(x+6),'Unrated episodes do not enter this comparison.','Divide agreement by agreement plus disagreement.'],
      [`A field team agrees on half of ${4*x} observations. Recoding resolves 2 disputes in favor of agreement. Find the revised agreement count.`,2*x+2,2*x-2,'Resolved disputes add agreements.','Halve the original total and add two.']],
    conventions:x=>[
      [`A class has ${x} A demonstrators among 20. Draw two without replacement. Find P(both A).`,x*(x-1)/380,(x/20)**2,'The first draw changes the pool.','Multiply the initial A probability by the remaining A share out of nineteen.'],
      [`Independent exposures show custom A with probability ${x/20}. Find the probability of seeing A at least once in two exposures.`,1-(1-x/20)**2,(x/20)**2,'Seeing A twice is a narrower event.','Subtract two consecutive non-A outcomes from certainty.']],
    artifacts:x=>[
      [`A dashboard shrinks deviations by 25%. Final deviation is ${3*x}. Find the original deviation.`,4*x,2.25*x,'The display has already shrunk the value.','Divide by the retained fraction .75.'],
      [`A map shifts all estimates up by ${x} and their mean by the same amount. Initial deviation from mean was −2. New signed deviation?`,-2,x-2,'Update the mean as well.','The common offset cancels in the difference.']],
    selection:x=>[
      [`A search scans all ${2*x} locations on half the trials and stops at location 2 on the rest. Find expected checks.`,x+1,x+.5,'Locations are not uniformly selected.','Average the two equally likely stopping positions.'],
      [`Sequential search without replacement stops on a uniformly placed target. Mean checks are ${x}. Recover the number of locations.`,2*x-1,2*x,'Search starts at position one.','Solve mean = (1 + last position)/2.']],
    control:x=>[
      [`Rules disagree on ${x} out of 40 trials. Only half the 40 permit a switch, including every disagreement. Find disagreement among switch-eligible trials.`,x/20,x/40,'The eligible set is smaller.','Divide disagreements by twenty.'],
      [`On ${x} conflicting trials an observer follows the old rule twice and the new rule otherwise. Find the signed difference, new-rule count minus old-rule count.`,x-4,x-2,'Compute a difference of counts.','Remove two from the total, then subtract the old-rule count.']],
    monitor:x=>[
      [`A forecast of ${x}% is followed by success. Find squared probability error.`,(1-x/100)**2,(x/100)**2,'Success is coded one.','Subtract the probability from one and square.'],
      [`The event failed (y = 0). A forecast p of its success earned squared loss (p − y)² of ${x*x/10000}. What probability of success was predicted?`,x/100,x*x/10000,'Recover probability from its square.','Take the nonnegative square root because the outcome was zero.']],
    features:x=>[
      [`A linear score with inputs (2, −1), weights (${x}, 3) and bias b equals zero. Find b.`,3-2*x,2*x-3,'The bias must cancel the weighted sum.','Negate twice the first weight minus three.'],
      [`A detector with fixed bias and input weight −2 sees its input rise by ${x}. Find the score change.`,-2*x,2*x,'A negative weight reverses direction.','Multiply input change by the fixed weight. Bias cancels.']],
    optimize:x=>[
      [`Gradient descent with rate .5 increased a parameter by ${x}. Find the signed gradient.`,-2*x,2*x,'Descent moves against the gradient.','Divide the increase by negative one half.'],
      [`For loss w²/2, start w at ${4*x} and use two descent steps of size .5. Find final w.`,x,0,'Recompute the derivative after the first step.','Each gradient equals the current weight, halving it twice.']],
    explore:x=>[
      [`A greedy policy has one preferred action. Uniform exploration among four actions occurs on ${x}% of trials. Find total probability of choosing the preferred action.`,1-3*x/400,1-x/100,'Exploration may also pick the preferred action.','Remove only three quarters of the exploration probability.'],
      [`There is one greedy action. The other action is chosen with probability ${x/100}. Exploration picks uniformly among two actions. Find the exploration probability.`,x/50,x/100,'Exploration does not always change the choice.','Double the probability of a nonpreferred choice.']],
    functions:x=>[
      [`For f(t) = a + 2t², f(3) = ${x+18}. Recover a.`,x,x+12,'Square the input before scaling.','Remove twice the square of three.'],
      [`For f(t) = 5 + ${x}t², compute f(3) − f(1).`,8*x,4*x,'A difference of squares differs from a squared difference.','Multiply the coefficient by nine minus one.']],
    slope:x=>[
      [`At t = 2, the slope of a + bt² is ${4*x}. Infer b.`,x,2*x,'The derivative includes a factor of two.','Divide the observed slope by twice the time.'],
      [`For f(t) = ${x}t² find the average slope from t = 1 to 3.`,4*x,6*x,'The right tangent uses only the endpoint.','Divide the change from one to nine times the coefficient by two.']],
    tangent:x=>[
      [`For f(t) = a + bt² the actual value exceeds its tangent by ${4*x} at offset 2. Find b.`,x,2*x,'The residual grows quadratically.','Divide the excess by the squared offset.'],
      [`A tangent underestimates a quadratic by ${x} at offset +1. Find actual minus tangent at offset −3.`,9*x,-3*x,'The sign of the offset disappears when squared.','Triple the distance and multiply the residual by nine.']],
    integral:x=>[
      [`A linearly increasing rate starts at 2 and reaches ${2*x} events per hour after 4 hours. Find expected events over this period.`,4*(x+1),8*x,'The endpoint rate did not apply throughout.','Multiply duration by the mean of the two endpoint rates.'],
      [`A constant rate plus 3t² accumulates ${2*x+8} expected events from t = 0 to 2. Find the constant rate.`,x,x+4,'Separate the time-varying contribution.','Subtract the integral of 3t², which is eight, then divide by two.']],
    partition:x=>[
      [`A channel sends 100 As and 100 Bs. A flips to B on ${x}% and B flips to A on 20%. Expected B outputs?`,80+x,100+x,'Some Bs are lost.','Keep eighty Bs and add incoming flips.'],
      [`A channel flips labels with probability ${x/100}. Of 200 balanced binary inputs, how many outputs are expected to change label?`,2*x,x,'Both directions count as changes.','Multiply two hundred by the flip probability.']],
    inverse:x=>[
      [`After a noisy message, odds of true A to B are ${x} to 2. Find posterior probability of B for these two alternatives.`,2/(x+2),2/x,'An odds denominator omits one category.','Normalize both weights by their sum.'],
      [`Of 60 messages recorded as A, ${x} originated as B. Among 40 actual Bs, find the fraction recorded as A.`,x/40,x/60,'Condition on the original label.','Divide the crossed cases by forty.']],
    surprise:x=>[
      [`Two independent symbols have surprisal ${x} bits and 2 bits. Find joint surprisal in bits.`,x+2,2*x,'Probabilities multiply, but logs add.','Add the separate bit costs.'],
      [`A codeword has surprisal ${x} bits. Its probability doubles. Find the new surprisal in bits.`,x-1,x+1,'A more likely word is less surprising.','Log base two of two is one. Subtract one bit.']],
    mutual:x=>[
      [`Over ${x} independent uses a channel conveys ${x/2} shared bits. Output entropy per use is 2 bits. Find conditional output entropy per use.`,1.5,.5,'Shared information is the reduction in entropy.','Subtract shared bits per use from two.'],
      [`A single fair bit is copied ${x} times with no noise. Find mutual information between the original and the entire copy vector, in bits.`,1,x,'Repeated copies are dependent.','The original has one bit of uncertainty and the vector resolves all of it.']],
    dotread:x=>[
      [`A zero-bias linear readout with weights (2, −1) returns ${x} on (0, b). Recover b.`,-x,x,'Keep the second weight’s sign.','The output equals negative b.'],
      [`Both inputs rise by ${x}. Weights are (3, −1) and bias 4 is fixed. Find the output change.`,2*x,2*x+4,'The bias is common to both outputs.','Multiply the sum of weights by the common change.']],
    nullspace:x=>[
      [`Which b makes (${x}, b) invisible to a row (2, −1)?`,2*x,-2*x,'The second component is already subtracted.','Set twice the first coordinate minus b to zero.'],
      [`Two rows are (1, 2) and (${x}, ${2*x}). Find the dimension of their shared null space in two dimensions.`,1,0,'Check whether the rows are independent.','The second row is a multiple of the first. One direction remains free.']],
    gradient:x=>[
      [`For a scalar linear model with half squared error the gradient with respect to one weight is −${2*x}, with input −2. Find predicted minus true output.`,x,-x,'Two negative factors cancel on division.','Divide the gradient by the input.'],
      [`For gradient (${x}, 2) find the directional derivative along the unit vector (−1, 0).`,-x,x,'The direction decreases the first coordinate.','Dot the gradient with the direction.']],
    stepbound:x=>[
      [`A one-row half squared loss has stability boundary 2/‖x‖². Its value is 1/${x}. Recover squared input length.`,2*x,x,'Keep the factor two.','Divide two by the boundary.'],
      [`A step of 1/${x} is the upper stability boundary for a one-row linear model with half squared error and no intercept. Double every input. Find the new boundary.`,1/(4*x),1/(2*x),'Input length is squared.','Quadrupling squared length divides the boundary by four.']],
    relax:x=>[
      [`A passive membrane moves at −2 mV/ms with τ = ${x} ms. Recover S − V in mV.`,-2*x,2*x,'The membrane is moving downward.','Multiply the derivative by the time constant.'],
      [`After one time constant of passive relaxation the initial gap of ${x} mV has what size in mV? Use the exact exponential.`,x/Math.E,0,'One Euler step of size τ would erase the gap.','Exact decay multiplies the gap by exp(−1).']],
    euler:x=>[
      [`Euler advances a voltage by ${x} mV at h/τ = .25. What was the starting gap S − V in mV?`,4*x,x/4,'The update was only one quarter of the gap.','Divide the observed increase by .25.'],
      [`Start with gap ${4*x} mV to a fixed target. Use two Euler steps at h/τ = .5. Final gap in mV?`,x,0,'Update the gap after the first step.','Halving twice leaves one quarter.']],
    stability:x=>[
      [`A passive Euler step of ${3*x} ms gives signed gap multiplier −.5. Recover τ in ms.`,2*x,6*x,'The gap reversed sign.','Solve 1 − h/τ = −.5, so divide h by 1.5.'],
      [`A stable oscillating Euler scheme multiplies each gap by −.5. Starting at +${4*x}, find the gap after two steps.`,x,-x,'There are two sign reversals.','Square the multiplier before applying it.']],
    hebb:x=>[
      [`One scalar Hebbian update uses input 2, output ${x} and rate .1. With no decay or normalization, find the weight change.`,x/5,x/10,'Include presynaptic input.','Multiply input, output and learning rate.'],
      [`An Oja update is η(yx − y²w). With x = ${x}, w = 1, y = wx and η = .1, find the change.`,0,x*x/10,'The normalization term is active.','With unit weight the two terms are identical and cancel.']],
    drift:x=>[
      [`Unbounded Brownian evidence has SD ${3*x} after nine seconds. Recover the noise coefficient per square root second.`,x,x/3,'Standard deviation grows with the square root of time.','Divide by three.'],
      [`Unbounded drift is −2 units per second with zero-mean noise. Starting at zero, find the mean after ${x} seconds.`,-2*x,2*x,'Drift is signed.','Multiply drift by elapsed seconds.']],
    bounds:x=>[
      [`A noiseless trace starts at 2 and reaches ${x+2} at 4 seconds. Find its constant drift per second.`,x/4,(x+2)/4,'The starting point is nonzero.','Divide displacement from two by four seconds.'],
      [`A noiseless linear trace crosses at ${x+.4} seconds. Checks occur at integer seconds only. Find the first recorded crossing time in seconds.`,x+1,x,'The previous grid point is too early.','Round upward to the next sampling time.']],
    censoring:x=>[
      [`At a deadline there are ${x} upper hits, 2 lower hits and 7 timeouts. Find upper fraction among decided trials.`,x/(x+2),x/(x+9),'The question is conditional on a decision.','Use only upper and lower hits in the denominator.'],
      [`Of 40 trials, ${x} reached the upper bound and 6 timed out. What is the largest possible eventual upper fraction if completed decisions never change?`,(x+6)/40,x/40,'Timeouts may still reach the upper bound.','Assign every timeout to upper and keep all forty trials.']],
    identify:x=>[
      [`A diffusion model scales noise from 1 to 3 and rescales every evidence coordinate accordingly. Initial bound distance ${x}. New bound distance?`,3*x,x/3,'All evidence distances expand together.','Multiply the distance by the noise ratio.'],
      [`A continuous noise-free accumulator reaches a bound ${x} units away after 2 seconds. If both drift and distance double, find the new time in seconds.`,2,4,'Drift changes along with distance.','The common factor cancels in distance divided by speed.']],
    mixture:x=>[
      [`An observed contrast of −${x} points combines a within-group gain of 2 and a signed composition term. Find that term in points.`,-x-2,2-x,'The gain is already included in the contrast.','Subtract the within-group gain from the observed contrast.'],
      [`A population has rates .8 and .3 in two strata. The high-rate share increases by ${x} percentage points. Find the aggregate increase in percentage points if rates are fixed.`,x/2,.8*x,'The high-rate group replaces some low-rate observations.','Multiply the share shift in points by the difference in rates.']],
    standardize:x=>[
      [`The standardized gain is ${x} points. The two strata have equal target weight. The first gains 2 points. Infer the second gain in points.`,2*x-2,x-2,'Undo averaging before removing the first gain.','Double the mean and subtract two.'],
      [`Gains are 10 and −10 points. The first stratum’s weight rises by ${x} percentage points. Find the change in standardized gain in points.`,x/5,x/10,'Both weights change.','Multiply twenty points by the shift expressed as a fraction.']],
    assignment:x=>[
      [`A randomized design gives contrast ${x} with probability .75 and zero otherwise. Find its mean contrast.`,.75*x,x/2,'The assignments are not equally likely.','Multiply each contrast by its probability and add.'],
      [`Two equally probable allocations give mean contrast 1. One gives ${x}. What does the other give?`,2-x,1-x,'Recover the sum before subtracting.','The two contrasts must sum to two.']],
    paired:x=>[
      [`For 25 independent pairs, SE of mean change is ${x}. Recover the sample SD of changes.`,5*x,25*x,'Use the square root of the pair count.','Multiply SE by five.'],
      [`In ${x} pairs every follow-up score equals baseline plus four. Find the sample SD of changes.`,0,4,'Separate the average change from its spread.','All changes are identical. Their deviations from the mean vanish.']],
    edges:x=>[
      [`A node updates from 0 to ${x} using half its old value and half the neighbor mean. Recover that mean.`,2*x,x/2,'The observed value has already been weighted.','Divide by the neighbor weight.'],
      [`A node ignores itself. Two neighbors report ${x} and 0 with normalized weights .75 and .25. Find the update.`,.75*x,x/2,'The links carry unequal weights.','Multiply each report by its own weight and sum.']],
    conserve:x=>[
      [`A doubly stochastic update preserves mean ${x} over six nodes. What is the sum after ten rounds?`,6*x,x,'The mean is per node.','Multiply the conserved mean by six nodes.'],
      [`Two opinions start at ${x} and 0. Both nodes copy the first opinion. What is the new mean?`,x,x/2,'The update fails column balance.','Both updated opinions equal the first value.']],
    period:x=>[
      [`A signed network mode multiplies by −1 each round. It starts at ${x}. Find the signed value after seven rounds.`,-x,x,'Count the parity of sign flips.','Seven reversals give an opposite sign.'],
      [`An alternating mode has multiplier 1 − 2s. Starting at ${x}, it disappears after one round. Find s.`,.5,1,'Full exchange would flip the sign.','The multiplier must vanish. Solve 1 − 2s = 0.']],
    witnesses:x=>[
      [`Three independent witnesses each have accuracy ${x}%. What is the probability all three are correct?`,(x/100)**3,x/100,'The reports are independent.','Cube the individual success probability.'],
      [`Two witnesses repeat one source with accuracy ${x}%. A third is always correct. Find probability a majority is wrong.`,1-x/100,0,'The duplicated source controls the vote.','The majority fails precisely when the shared source fails.']],
    constituent:x=>[
      [`A span has ${x} tokens. Binary splits require at least two tokens per child. Count legal split positions.`,x-3,x-1,'The two end splits are illegal.','Remove both edge splits from the unrestricted count.'],
      [`A nonempty span has ${x} unrestricted binary split positions. How many tokens does it contain?`,x+1,x-1,'Reconstruct the span from the gaps.','There is one more token than internal gap.']],
    treecount:x=>[
      [`Two alternative root splits license ${x} and 2 trees respectively. Count distinct trees.`,x+2,2*x,'Only one split is chosen.','Add counts over mutually exclusive splits.'],
      [`One split permits ${3*x} trees formed by all pairs of left and right parses. There are 3 left parses. Recover the right count.`,x,9*x,'Undo the product rule.','Divide the total by the left count.']],
    chartwork:x=>[
      [`Appending a token to a string of ${x} tokens creates how many new contiguous nonempty spans?`,x+1,x,'Remember the new singleton.','Every new span ends at the appended token. Count possible starts.'],
      [`A chart stores contiguous spans of length two or more. For ${x} tokens, count such spans.`,x*(x-1)/2,x*(x+1)/2,'Exclude singletons.','Remove the token count from the triangular number of all nonempty spans.']],
    valuation:x=>[
      [`A sure award is ${x*x}. A gamble pays ${4*x*x} with probability .25 and zero otherwise. Under square-root utility, find sure utility minus expected gamble utility.`,x/2,0,'Equal expected money need not give equal expected utility.','Subtract one quarter of twice the sure utility from the sure utility.'],
      [`A gamble pays ${x*x} with probability .5 and zero otherwise. With utility u(m) = m, find expected utility.`,x*x/2,x/2,'The utility function is linear here.','Weight the monetary payoff directly by one half.']],
    equivalent:x=>[
      [`For square-root utility a lottery has certainty equivalent ${x*x} dollars. What is its expected utility?`,x,x*x,'Distinguish dollars from utility units.','Take the square root of the certain amount.'],
      [`A lottery has mean payoff ${x*x+4} dollars and expected square-root utility ${x}. Find mean payoff minus certainty equivalent in dollars.`,4,x*x+4-x,'Convert utility back into dollars first.','Square expected utility before subtracting it from the monetary mean.']],
    independence:x=>[
      [`After a common fallback replaces each option on half the trials, expected utility advantage is ${x}. Find the original advantage.`,2*x,x/2,'Undo the probability weighting.','Divide by the surviving probability of one half.'],
      [`Act A exceeds B by ${x} utility units in the first state but trails by 2 in the other. States are equally likely. Find overall A minus B.`,(x-2)/2,x/2,'The second outcome is no longer common.','Average the positive and negative differences.']],
    columns:x=>[
      [`A linear map sends the first basis vector to (3, 1) and the second to (−1, 2.5). Find the second component for input (${x}, 2).`,x+5,3*x-2,'The given images are columns.','Use the second entries of the two columns, weighted by the two inputs.'],
      [`A 2 by 2 matrix has first row (1, ${x}). Its second row is twice the first. Find its determinant.`,0,2*x,'The diagonal product alone is insufficient.','Proportional rows make the diagonal products cancel.']],
    readout:x=>[
      [`East minus west equals ${x} Hz. West contributes 2 Hz. Recover east in Hz.`,x+2,x-2,'West was already subtracted.','Add west back to the difference.'],
      [`A decoder weights opposing directions by +1 and −1. Rates in both directions rise by ${x} Hz. Find the change in the signed readout in Hz.`,0,2*x,'Opposing contributions differ in sign.','Subtract the common increase from itself.']],
    slices:x=>[
      [`For L = (w − 2v)²/2, at w = ${x} and v = 1, find the partial derivative with respect to v.`,-2*(x-2),x-2,'Include the inner derivative with respect to v.','Multiply the residual by negative two.'],
      [`For gradient (1, −1) take displacement (${x}, ${x}). Compute the first-order loss change.`,0,2*x,'Preserve the negative gradient component.','The dot product subtracts equal contributions.']],
    pathslope:x=>[
      [`The total derivative is 2. Two parallel routes contribute ${x} and b. Find b.`,2-x,2/x,'Parallel contributions add.','Subtract the known route from the total.'],
      [`An inner slope −${x} feeds an outer slope −2. Find their composite slope.`,2*x,-x-2,'The stages are sequential.','Multiply the two negative slopes.']],
    shrink:x=>[
      [`Loss is (w − ${x})²/2 + 3w²/2. Find the minimizing weight.`,x/4,x/3,'Include the data term in curvature.','Set 4w minus the target to zero.'],
      [`At weight −${x}, the gradient from penalty λw²/2 is −${2*x}. Recover λ.`,2,-2,'The gradient and weight have the same sign.','Divide the gradient by the weight.']],
    reconstruct:x=>[
      [`Observed savings is ${x/100} and predicted savings .25. Find observed minus predicted.`,x/100-.25,.25-x/100,'A signed residual depends on order.','Subtract .25 from the observed proportion.'],
      [`A retention curve predicts ${x/100} at a delay with shape factor .5. Find its amplitude.`,x/50,x/200,'Recover the scale before attenuation.','Divide the prediction by .5.']],
    resampling:x=>[
      [`A paired bootstrap draws ${x} participant records with replacement. Each selected record contributes both visits. How many visit rows are included, counting repeats?`,2*x,x,'A sampling unit contains two visits.','Double the number of sampled pairs.'],
      [`A sorted bootstrap list contains ${2*x} estimates. Find the zero-based index of the lower of the two middle values.`,x-1,x,'Index zero counts as the first value.','Subtract one from half the list length.']],
    backdoor:x=>[
      [`Assume conditional exchangeability, positivity and consistency. Effects are ${x} and 2 percentage points in two equally weighted strata. Find the standardized effect in points.`,(x+2)/2,x+2,'Include the target weights.','Average the two conditional effects.'],
      [`A binary treatment group has observed risk ${x}%. Under consistency alone, what is the largest possible average treatment effect among treated, expressed as a proportion?`,x/100,x/100-1,'Maximize by minimizing the unobserved untreated risk.','The lowest possible counterfactual risk is zero. Subtract it from the observed risk.']],
    collide:x=>[
      [`Of 40 cases, ${x} selected successes, 10 selected failures and the remainder unselected are recorded. Find risk among selected cases.`,x/(x+10),x/40,'The full cohort includes unselected cases.','Divide selected successes by all selected cases.'],
      [`A sample includes ${x} observed successes and 10 observed failures. Outcomes are missing for 5 others. Find the lowest possible success fraction across all cases.`,x/(x+15),x/(x+10),'Include the missing cases in the total.','Count every missing outcome as failure to attain the lower bound.']],
    preempt:x=>[
      [`A primary route always succeeds first. Its only alternative is a backup. In ${2*x+1} trials removal permits backup success in two. What fraction lose the eventual outcome on removal?`,(2*x-1)/(2*x+1),2/(2*x+1),'Backup success prevents loss.','Remove the surviving two from the total and divide by the total.'],
      [`An early cause completes every delivery at noon. On its removal a backup always delivers later, on each of ${x} days. Count days when delivery by noon changes.`,x,0,'The endpoint includes a deadline.','Later delivery fails the noon endpoint every day.']],
    habituate:x=>[
      [`Looking has fallen to ${x} seconds after two successive halvings. Recover initial looking in seconds.`,4*x,2*x,'Undo both halvings.','Double twice.'],
      [`An infant looks for ${x} seconds, then for 2 seconds longer on a novel trial. Find proportional increase relative to the first trial.`,2/x,2/(x+2),'The first trial is the reference.','Divide the two-second gain by the initial duration.']],
    boundaries:x=>[
      [`A syllable occurs ${x} times, twice at a sequence end. In all other cases it leads to pa. Find the unsmoothed conditional probability of pa given an available transition.`,1,(x-2)/x,'Terminal tokens offer no transition.','Every eligible opportunity succeeds.'],
      [`A transition has two observed hits in ${x} eligible contexts. Add one pseudocount to each of four outcomes. Find its smoothed probability.`,3/(x+4),3/(x+1),'Every outcome receives a count.','Add one to the numerator and four to the denominator.']],
    copyroutes:x=>[
      [`A group contains ${x} A models and 2 B models. B models each have twice the sampling weight. Find probability of copying B.`,4/(x+4),2/(x+2),'Equal model weights would ignore bias.','Divide total B weight, four, by total weight.'],
      [`A custom has population fraction ${x/20}. A learner observes two independent examples. Find probability of seeing exactly one instance of this custom.`,2*x*(20-x)/400,x*(20-x)/400,'Both observation orders qualify.','Double the product of the fraction and its complement.']],
    inheritance:x=>[
      [`A neutral copying process samples 40 learners independently from a previous cohort with ${x} A out of 20. Find expected new A count.`,2*x,x,'Cohort size has doubled.','Multiply the old share by the new cohort size.'],
      [`A practice starts with ${x} of 40 users. Each current user drops it with probability .25, with no new adopters. Find expected signed change in count.`,-x/4,.75*x,'Separate the new level from the change.','Subtract the expected losses from zero net gains.']]
  };

  // The original call signature is deliberately V1. Historic rows have no
  // form field and indexes beyond 21 still reconstruct their original prompt.
  const bank=Object.create(null), forms=new Map(), week=7*86400000, tolerance=.00051;
  function register(id,probe) {
    Object.defineProperty(bank,id,{value:probe,enumerable:true});
  }
  for(const [id,probe] of Object.entries(original)) register(id,probe);
  function item(id,index) {
    return bank[id](7+(index*5+id.length)%11,index%2===1);
  }
  const ambiguous=([,y,d])=>Math.abs(y-d)<2*tolerance;
  function catalogue(id) {
    if(forms.has(id))return forms.get(id);
    const byKey=new Map(),prompts=new Set();
    function add(key,values) {
      const [prompt,y,d]=values;
      if (!Number.isFinite(y)||!Number.isFinite(d))throw Error('Nonfinite diagnostic '+id);
      if (ambiguous(values)||prompts.has(prompt))return;
      prompts.add(prompt);
      const form='v2-'+id+'-'+key;
      byKey.set(form,Object.freeze({form,item:Object.freeze(values)}));
    }
    // Alternate operations early. Separate the parameter sequence across
    // families so successive questions do not simply reuse the same numbers.
    for(let i=0;i<22;i++){
      add('base-'+i,item(id,i));
      if (i<17 && Object.hasOwn(contrasts,id)) {
        const x=3+(5*i+id.length)%17, z=3+(5*i+id.length+7)%17;
        add('a-'+x,contrasts[id](x)[0]);
        add('b-'+z,contrasts[id](z)[1]);
      }
    }
    forms.set(id,byKey);
    return byKey;
  }
  const resolve=r=>r.form?catalogue(r.id).get(r.form).item:item(r.id,r.index);
  const correct=r=>Math.abs(r.answer-resolve(r)[1])<tolerance;
  const exposure=id=>'exposure-'+id;
  function next(data,id) {
    const all=[...catalogue(id).values()];
    const history=data.checks.filter(r=>r.id===id);
    const seen=new Set(history.map(r=>resolve(r)[0]));
    const unused=all.filter(v=>!seen.has(v.item[0]));
    // A pending item keeps its exact identity through navigation and reload.
    const raw=data.notes[exposure(id)];
    const pending=raw?JSON.parse(raw):null;
    const selected=pending?catalogue(id).get(pending.form):unused[0]||all[history.length%all.length];
    return {...selected,pending,available:unused.length,practice:!!pending||unused.length===0};
  }
  function open(data,id,now=Date.now()) {
    const v=next(data,id), priorDraft=data.notes['explain-'+id]?.trim()||data.notes['hint-'+id]==='used';
    const state={form:v.form,opened:v.pending?.opened??now,resumed:!!(v.pending||priorDraft)};
    data.notes[exposure(id)]=JSON.stringify(state);
    return {...v,...state,practice:v.practice||state.resumed,available:Math.max(0,v.available-1)};
  }
  function submit(data,id,answer,confidence,helped=false,now=Date.now()) {
    const key=exposure(id);
    const {form,opened,resumed}=JSON.parse(data.notes[key]);
    const row={id,index:data.checks.filter(r=>r.id===id).length,form,opened,
      resumed:resumed||now<opened,at:now,answer,confidence,
      helped:helped||data.notes['hint-'+id]==='used'||data.notes['outside-'+id]==='yes',explanation:data.notes['explain-'+id]?.trim()||''};
    data.checks.push(row);
    delete data.notes[key];
    delete data.notes['explain-'+id];
    delete data.notes['draftanswer-'+id];
    delete data.notes['draftchance-'+id];
    delete data.notes['hint-'+id];
    delete data.notes['outside-'+id];
    return row;
  }
  function record(data,id,now=Date.now()) {
    const attempts=data.checks.filter(r=>r.id===id),last=attempts.at(-1);
    const due=last?last.at+week:null;
    const seen=new Set(), errors=[];
    let repeat=false, collision=false;
    for(const r of attempts) {
      const values=resolve(r),[q,,d]=values;
      repeat=seen.has(q)||!!r.resumed;
      collision=ambiguous(values);
      if(!repeat&&!collision&&!r.helped&&!correct(r)&&Math.abs(d-r.answer)<tolerance) errors.push(r);
      seen.add(q);
    }
    // Opening early and leaving a tab idle for seven days cannot manufacture a delay.
    const delayed=!!last&&correct(last)&&!repeat&&!collision&&!last.helped&&attempts.length>1&&
      (last.opened??last.at)-attempts.at(-2).at>=week;
    const exhausted=!!last&&seen.size>=catalogue(id).size&&next(data,id).available===0;
    return {attempts,last,due,repeat,ambiguous:collision,errors,exhausted,ready:!!last&&!exhausted&&now>=due,delayed,
      state:!last?'Unassessed':!correct(last)?'Revisit':last.helped?'Assisted calculation':last.resumed?'Reopened practice':repeat?'Repeated item':collision?'Ambiguous item':delayed?'Delayed calculation passed':'Calculation passed'};
  }
  function priority(data,ordered,now=Date.now()) {
    const due=ordered.filter(u=>record(data,u.id,now).ready);
    const misses=ordered.filter(u=>{const r=record(data,u.id,now);return r.last&&!r.exhausted&&(!correct(r.last)||r.last.helped);});
    const next=due[0]||misses[0]||ordered.find(u=>!record(data,u.id,now).last);
    if(!next) return null;
    const prerequisite=Campus.needs(next).find(k=>{const r=record(data,k,now);return !r.last||!correct(r.last)||r.last.helped||r.repeat||r.ambiguous;});
    return {next,prerequisite,due:!!due.length,miss:!due.length&&!!misses.length};
  }
  function validate(rows,exact,time,str,notes={}) {
    const counts=new Map(), modern=new Set();
    const keys='id index at answer confidence helped explanation';
    const valid=Array.isArray(rows)&&rows.every(r=>{
      if(!r||typeof r.id!=='string'||!Object.hasOwn(bank,r.id)||!str(r.explanation)||!time(r.at)||!Number.isFinite(r.answer)||
        !Number.isInteger(r.confidence)||r.confidence<0||r.confidence>100||typeof r.helped!=='boolean') return false;
      const i=counts.get(r.id)||0;
      counts.set(r.id,i+1);
      if(r.index!==i)return false;
      if(exact(r,keys))return !modern.has(r.id);
      modern.add(r.id);
      return exact(r,keys+' form opened resumed')&&catalogue(r.id).has(r.form)&&time(r.opened)&&
        typeof r.resumed==='boolean'&&(r.resumed||r.at>=r.opened);
    });
    if(!valid)return false;
    for(const [name,raw] of Object.entries(notes)) {
      if(!name.startsWith('exposure-'))continue;
      const id=name.slice('exposure-'.length);
      let pending;
      try {pending=JSON.parse(raw);}catch{return false;}
      if(!Object.hasOwn(bank,id)||!exact(pending,'form opened resumed')||
        !catalogue(id).has(pending.form)||!time(pending.opened)||typeof pending.resumed!=='boolean')return false;
    }
    return true;
  }
  function independent(rows) {
    const seen=new Set();
    return rows.filter(r=>{
      const values=resolve(r);
      const key=r.id+'|'+values[0];
      const first=!seen.has(key);
      seen.add(key);
      return first&&!r.helped&&!r.resumed&&!ambiguous(values);
    });
  }
  function calibration(rows) {
    if(!rows.length) return null;
    const mean=f=>rows.reduce((s,r)=>s+f(r),0)/rows.length;
    return {n:rows.length,confidence:mean(r=>r.confidence),accuracy:100*mean(r=>Number(correct(r))),brier:mean(r=>(r.confidence/100-Number(correct(r)))**2)};
  }
  function conditions(r) {
    if(!r.form)return 'V1 · item '+r.index+' · start time unknown';
    const elapsed=r.at>=r.opened?Math.round((r.at-r.opened)/1000)+' s elapsed':'clock changed';
    return r.form+' · '+elapsed+(r.resumed?' · reopened practice':'');
  }
  function feedback(r) {
    const values=resolve(r),[,target,distractor,misconception,solution]=values;
    const diagnosis=correct(r)?(ambiguous(values)?'Correct number. Two methods coincide here. Try a fresh problem. ':'Correct. '):
      !ambiguous(values)&&Math.abs(distractor-r.answer)<tolerance?'Possible explanation · '+misconception+' ':'Check the quantities and units. ';
    return diagnosis+solution+' Target '+Number(target.toFixed(5))+'.';
  }
  globalThis.Assessment={bank,register,item,record,priority,validate,correct,calibration,feedback,week,resolve,next,open,submit,conditions,independent};
})();
