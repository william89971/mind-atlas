// The original lesson and its lab precede each section. All invented traces are exercises.
Object.assign(globalThis.Seminars ||= {}, {
  computation: {
    title:'A rule that learns from its own decisions',
    question:'Can the better predictor become the worse decision maker?',
    preparation:'Trace a loop and return a value in the Python fundamentals notebook. Revisit What changes in an instant? for slopes. If a rule returns its input squared, doubling 3 to 6 changes its output from 9 to 36. Check the input, intermediate values and output separately throughout.',
    sections:[
      {
        unit:'features', title:'A sensor with a one-bit memory',
        teach:'A function contract tells a caller what inputs it accepts and what it promises in return. Suppose a switch toggles with each pulse. Its final state records parity, whether the count of pulses is odd. Starting at 0, combine the state with each binary input by exclusive OR. This small rule is reusable because a processed prefix can be replaced by its parity. A recursive solution calls the same function on a shorter problem. The stopping case for an empty prefix returns 0.',
        worked:'Define P(x,n) for the first n bits. At n = 0 return 0. Otherwise return (P(x,n−1) + x[n−1]) modulo 2, the remainder on division by 2. For 1,0,1 the returned prefix values are 0,1,1,0. To prove the rule, assume it gives the right answer for the first n−1 bits. Adding the final bit changes the parity exactly if it is 1. With the empty case checked, induction covers every finite input.',
        predict:'Could a classifier using only the last bit match this rule on every nonempty stream?',
        investigate:'List the four two-bit strings. Compare the last-bit and parity predictions. Draw the call stack for three bits, counting the empty call. Now trace an iterative version that updates one running bit.',
        check:'00 and 01 agree. 10 and 11 disagree. Four calls are active at maximum depth on three bits. The loop stores only the current state and position. Both read n bits and take linear time if indexing and each operation cost one unit. A copied slice of length k per call would instead copy 0+1+…+(n−1) elements.',
        repair:'The recursive result is a bit, not a pulse count. For two pulses the count is 2 and its parity is 0. A return value must flow back to the caller. Printing the bit inside each call does not supply that value.',
        independent:'Implement parity without recursion in Python. Include an empty case, reject inputs outside 0 and 1, and prove that every exact deterministic algorithm must inspect every bit of an arbitrary input.',
        solution:'Start state = 0. For each b in bits, raise ValueError if b is not in (0,1), then assign state = (state+b)%2. Return state after the loop. Empty input returns 0. If even one position was skipped, flipping only that position gives the same observed trace and the opposite correct result.',
        delayed:'A pair of devices each returns parity for its own segment. Design a merger for the whole transmission. Can the same summaries also determine whether there were exactly two pulses? Prove both answers and give costs.',
        standard:'Combine by exclusive OR because adding the segment counts adds their remainders modulo 2. One fixed-cost merge. Segments 00|00 and 11|00 both return 0,0, with different counts. No merger of only those summaries can always identify two pulses.'
      },
      {
        unit:'optimize', title:'One residual moves two weights',
        teach:'Let the prediction p = ax + b have slope a and intercept b. Loss L = (p−y)²/2 measures squared prediction error in a chosen training example. Increasing a by h changes p by hx, so the loss change is (p−y)hx + h²x²/2. Divide by h and take the limit to obtain the slope in a. Holding a fixed and increasing b gives slope p−y. Collect these two slopes into a gradient. Subtract a small multiple of both components using the same starting prediction.',
        worked:'With x = 2, y = 3 and a = b = 0, the residual p−y is −3. The gradient is (−6,−3). A step of .1 gives (.6,.3), prediction 1.5 and loss 1.125 instead of 4.5. On a second row x = 0, y = 0 the loss rose from 0 to .045.',
        predict:'If a second programmer recomputes the residual after changing a but before changing b, will the step match?',
        investigate:'Repeat the worked case in that order. Then keep the original simultaneous rule but use step .5. Compare both with the original step and identify the first differing intermediate value.',
        check:'After changing a alone the residual is −1.8, yielding b = .18 and prediction 1.38. The .5 simultaneous step gives (3,1.5), prediction 7.5 and loss 10.125. Even an exact gradient can overshoot.',
        repair:'Keep a temporary variable for the old residual. An arithmetic test that checks only a would miss the implementation error. Test a nonzero input and both updated parameters.',
        independent:'For x = −2 and y = 1, begin with prediction ax+b at (a,b) = (1,0) and half squared error. Derive a step size giving zero loss on this observation in one simultaneous update. Exhibit a second zero-loss pair.',
        solution:'The residual is −3. After a step η the weights are (1−6η,3η), so p = −2+15η. Setting p = 1 gives η = .2 and weights (−.2,.6). The pair (0,1) fits too. One row leaves a direction unspecified.',
        delayed:'The rows (x,y) are (−1,2) and (1,2). Use prediction ax+b. Fit by one simultaneous step on the mean of their half-squared errors from (0,0) with step 1. Explain why the parameters are now uniquely determined. How would summing change this step?',
        standard:'Opposite slope components cancel. The mean gradient is (0,−2), giving (0,2). Subtracting the two exact fit equations forces a = 0, then b = 2. A sum doubles the step to (0,4), overshooting.'
      },
      {
        unit:'explore', title:'The value of one more decision',
        teach:'In a sequential problem a choice can change which rewards become available. A state summarizes what matters for predicting the next outcome. A policy chooses an action from that state. For a known finite horizon, set the value after the last move to zero. Working backward, each action is worth its immediate reward plus a discount γ times the expected next value. Use the policy’s action when evaluating it. Maximize across actions when finding an optimal policy. This assumes the transition model is right.',
        worked:'A robot may collect 3 and stop, or spend 1 to inspect a box. With probability .6 the box then permits collecting 10 on a second move, otherwise 0. With γ = .8, inspection is worth −1 + .8 × .6 × 10 = 3.8. With just one move left it is worth −1. A greedy comparison of immediate rewards misses the horizon.',
        predict:'What chance of success would make inspection just worth its cost? Would extra time always improve a fixed policy?',
        investigate:'Use two moves. Compare always stopping, always inspecting and flipping a fair coin at the first move when the chance of success is .25 and .75. Collect available rewards on move two. Consider a policy forced to pay another cost when given extra time.',
        check:'Solve −1 + 8p = 3, giving p = .5. At .25 the three values are 3, 1, 2. At .75 they are 3, 5, 4. A forced extra cost can lower value. An optimizing agent with an option to end immediately could ignore the extra move.',
        repair:'Apply the success probability only to the reward that depends on success. The inspection cost occurs on every attempted inspection. A log from a policy that always stops gives no inspection outcomes.',
        independent:'A behavior policy chose inspection on half of 100 trials by fair randomization. It found 32 jackpots in 50 inspections. Stopping earns 3 now. Inspection costs 1 now and returns 10 on a jackpot next turn, 0 otherwise. Discount future reward by .8. Estimate both policy values. Analyze a selection bias if staff instead inspected promising boxes.',
        solution:'Estimate p = .64 and value 4.12 versus 3. This finite-sample estimate has uncertainty. Selective inspection may overstate success on the entire set. Random selection, or a defensible conditional sampling model with support in every group, is needed.',
        delayed:'Stopping earns 3 now. Inspection costs 1 now and earns 10 next turn with probability p, 0 otherwise. Discount future reward by .8. Two possible sites have p = .2 and .8. Choose one fixed policy before learning the site. If you inspect with probability q, minimize the worst loss relative to knowing the site. Contrast your answer with maximizing expected reward when the richer site has probability .9.',
        standard:'Values of inspection are .6 and 5.4. Regrets are 2.4q and 2.4(1−q). Equalize at q = .5 for a worst regret of 1.2, arguing from opposite monotonicity. Under the stated prior, expected inspection value 4.92 beats 3, so always inspect.'
      }
    ],
    project:'Build a Python agent that takes a horizon and a probability estimate and returns a decision, keeping reward generation separate. A robot either stops for 3 or pays 1 now to open a box on the next turn for a 10-unit jackpot or zero, discounting that payoff by .8. With one move left there is no next turn. During training, compare a running success fraction with a constant-step update of .25. Start both at .5. Use one success and one failure as prior counts for the fraction only. Feed both the same reveals 11011001. Freeze the estimates and tie rule. Before scoring, record which action each policy predicts at horizons 1 and 2. Test each under new success probabilities .35 and .85 with 200 independent uniform draws per site and the same draws across policies. Retain draws or the exact generator and seeds. Compare observed rewards with the known optimum and an immediate-reward baseline. Record your own choices and reasons before inspecting results. Identify a plausible human error and an alternative explanation for the same choice.',
    rubric:'Require runnable source, a proof of the decision threshold, a trace, boundary tests at .5 and one move, separate training and evaluation, paired differences by site with sampling uncertainty and an account of how a shorter horizon changes the error. A two-move agent that always inspects at .35 sacrifices 1.2 expected units. A single self-observation cannot establish a behavioral law.',
    sources:[
      ['MIT 6.0001 · functions and efficiency','https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/lecture-slides-code/','Trace the empty prefix first. Compare lectures 4, 6, 7 and 10 on decomposition, recursion, tests and efficiency. Explain what slicing costs.'],
      ['Berkeley CS 188 · §4.3 Value iteration','https://inst.eecs.berkeley.edu/~cs188/textbook/mdp/value-iteration.html','After computing one box value, locate the time limit in the recurrence and add a third state.'],
      ['Berkeley CS 188 · §4.4 Policy iteration','https://inst.eecs.berkeley.edu/~cs188/textbook/mdp/policies-iteration.html','Compare the fixed-policy evaluation equation with maximization. Identify which one scores the coin policy.']
    ]
  },
  calculuslab: {
    title:'How much can a sensor promise?',
    question:'How much can the sampling schedule change an inference about a curve?',
    preparation:'For a synthetic detector, t is time in seconds from onset and r(t) is an expected rate in events per second. Keep t ≥ 0. At 8 events/s for .25 s the expected count is 2. Use the four original lessons to recover a rule, derive its slope, forecast and accumulate.',
    sections:[
      {
        unit:'functions', title:'Two sensors and a small denominator',
        teach:'In the family r(t) = a + bt², two distinct sample times u and v give a difference b(v²−u²). A measurement error of at most δ at each endpoint can change the difference by at most 2δ because the errors can point opposite ways. Dividing this possible disturbance by |v²−u²| gives an error bound for b. This is a worst case over permitted errors, with no probability model.',
        worked:'Readings 5 and 11 at seconds 1 and 2 give b = 2 events/s³ and a = 3 events/s. With δ = .15 events/s, b could lie between 1.9 and 2.1. The endpoints permit those extremes if one reading is high and the other low.',
        predict:'Will a sample farther from onset necessarily give a more trustworthy model?',
        investigate:'Keep the same rule and tolerance. Compare time pairs (1,2) and (1,3). Predict r(2) from a straight line through the second pair, then from the quadratic. Consider a sensor that saturates above 15 events/s.',
        check:'The second bound on b is .3/8 = .0375. The line through 5 and 21 predicts 13, compared with 11. Clipping the second endpoint to 15 breaks the stipulated error bound.',
        repair:'Square the two times separately. The difference of squares is (v−u)(v+u), which also explains why equally wide intervals can behave differently.',
        independent:'A sensor following r(t) = a + bt² returns 7 events/s at 1 s and 22 at 2 s, both within .3. Give the full interval for b and a guaranteed interval for the baseline a. Can both upper ends happen together?',
        solution:'b lies in [4.8,5.2]. Since a = (4r(1)−r(2))/3, the estimate 2 has uncertainty .5. Its maximum 2.5 needs a high first true value and low second one, which give the minimum b.',
        delayed:'At 0 and 4 s the exact rates are 2 and 18. A held-out reading at 1 s is 5 ± .25. Decide whether r(t) = a + bt² or a straight line is defensible and propose another admissible curve.',
        standard:'The quadratic 2+t² gives 3 and the line 2+4t gives 6. Both fall outside the interval. A piecewise line through (0,2), (1,5), (4,18) is increasing and agrees. No unique curve follows.'
      },
      {
        unit:'slope', title:'How short should a secant be?',
        teach:'At t, the forward secant of a + bt² is 2bt + bh for a positive step h. For positive b and independent bounds of δ on each reading, its worst absolute error relative to the derivative is B(h) = bh + 2δ/h. One term falls as h shrinks. The other grows. With δ positive, subtracting 2√(2bδ) from B gives the square (√(bh) − √(2δ/h))². Its smallest value is zero when the two terms agree.',
        worked:'For b = 4 and δ = .02, equality gives 4h² = .04 and h = .1 s. The minimum bound is .8 events/s². It is a guarantee under the assumptions, even if the errors partly cancel on a particular trial.',
        predict:'Would a finer clock help if all readings shared exactly the same additive offset?',
        investigate:'At t = 1 for r = 2 + 4t² compare h = .05 and .1. Add .02 to both endpoints. Repeat with −.02 at the first and +.02 at the second.',
        check:'The shared offset cancels. The two slopes are 8.2 and 8.4. Opposite offsets give 9.0 and 8.8. The better choice changes with the error process.',
        repair:'Changing time resolution does not have to change amplitude resolution. Hold the readout error fixed while varying h.',
        independent:'For r(t) = a + 2t² with errors bounded by .04 events/s on each reading, if only .1 s or .4 s steps are possible, minimize the worst slope error. Contrast with a centered difference at an interior time.',
        solution:'Both forward bounds are 1 event/s². The continuous optimum .2 is unavailable. For a centered step the quadratic bias cancels, and δ/h gives bounds .4 and .1 when both endpoints exist.',
        delayed:'A student says a centered step of .3 is always safest at t = .1 for r = 1 + 3t², t ≥ 0, and absolute error bounded by .015 per reading. Repair this choice and compare a feasible centered step with the optimal forward bound.',
        standard:'The proposed left endpoint is negative. At h = .1 the centered bound is .15 and the optimal forward bound is .6 at the same h. Show the two error terms and the onset restriction.'
      },
      {
        unit:'tangent', title:'What if the slope is estimated?',
        teach:'A tangent uses height r(t) and slope r′(t). Replace them by estimates with absolute errors at most u and v. Multiplying the slope error by |h| converts it to a rate error. Adding both error bounds to the quadratic remainder gives u + v|h| + |b|h². This triangle inequality allows errors to reinforce one another. It covers both time directions within the measured domain.',
        worked:'Take u = .02 events/s, v = .1 events/s² and b = 2 events/s³. At |h| = .2 the worst error is .02 + .02 + .08 = .12 events/s. The sum increases with |h|, so .2 is the largest certified step for that tolerance when the errors can align.',
        predict:'Does moving backward always reduce the error when the estimated slope is too large?',
        investigate:'For r(t) = 3 + 2t² at t = 1, use exact height and slope estimate 4.1. Evaluate actual minus predicted at +.2 and −.2. Reverse the slope error.',
        check:'Residuals are .08−.02 = .06 and .08+.02 = .10. With estimated slope 3.9 the two numbers swap.',
        repair:'The signed error contains h, while a guarantee against either sign uses |h|. Keep the initial height separate from its predicted change.',
        independent:'For r = a + 2t², t ≥ 0, at t = .1 s the estimated height and slope have absolute errors at most .02 events/s and .1 events/s². Certify the largest symmetric forecast interval for a tangent error tolerance of .12 events/s. Repeat if the allowed error is .01.',
        solution:'The model permits .2 in either direction but onset restricts the symmetric step to .1 s, covering [0,.2]. With .01 there is no guarantee even at zero horizon since u alone is .02.',
        delayed:'For r(t) = a + bt² at t = 3 an analyst needs a .5 s tangent forecast within .2 events/s. Assume |b| ≤ .4 and height error at most .03. What maximum slope uncertainty can be certified and when could the bound be conservative?',
        standard:'Require .03+.5v+.4×.25 ≤ .2, giving v ≤ .14 events/s². Correlated calibration errors that cannot align can make the sum conservative. The assumed curve must hold to 3.5 s.'
      },
      {
        unit:'integral', title:'Spend one extra observation',
        teach:'For an increasing trace on an interval of width w, the gap between the upper and lower rectangle counts is w times the rise. Splitting in half halves this gap because the two rises add to the original. The best interval to split has the largest present gap. This design requires monotonicity and trusted endpoint values. It does not assume the trace between readings is quadratic.',
        worked:'Samples at 0, 1 and 3 s have rates 2, 4 and 8. Lower and upper sums are 10 and 20 events. Contributions to the gap are 2 and 8. Split the second interval to reduce the total gap from 10 to 6.',
        predict:'Will the value observed at the new midpoint affect the width of the resulting bracket?',
        investigate:'Compute the revised bounds for a midpoint of 5 and again for 7. Draw a nonmonotone peak between readings and ask which arguments survive.',
        check:'The two brackets are [11,17] and [13,19]. Both widths are 6. A hidden peak can violate the upper bound. Even exact expected counts do not determine individual trial counts.',
        repair:'Widths belong to intervals, not to sample times. Write a separate width × height product for each interval before addition.',
        independent:'A nondecreasing trace has samples (0,1), (2,5), (3,10). Choose the better midpoint and prove how much the bracket tightens. Give the area of the original piecewise linear interpolant.',
        solution:'The two gaps are 8 and 5. Split [0,2] to save 4. The initial bracket is [7,20]. Joining endpoints gives their average area 13.5 events. Monotonicity alone does not force that choice.',
        delayed:'For r = 2 + 3t² on [1,3], compare the exact integral with a straight chord. Locate the point to split if the goal is halving the rectangle gap regardless of the new reading. Show how a second equal split of both halves changes that gap.',
        standard:'The primitive 2t+t³ gives 33−3 = 30 events. The chord gives 34. The rectangle gap starts at 2(29−5) = 48, falls to 24 at midpoint 2, then to 12. Require the cancellation argument or verified sums.'
      }
    ],
    project:'An instrument records expected rates 6, 9 and 33 events/s at 0, 1 and 3 s. Each has calibration error bounded by .12. Before fitting, reserve the middle point. Fit endpoint quadratic and line, propagate uncertainty to the reserved prediction and defend or reject each model. Give a justified forward step, a tangent guarantee, and an integral under the surviving model. Independently bound the integral with monotonicity and the measurement limits only. Supply pseudocode and one adverse case.',
    rubric:'Require units, explicit error bounds, derivative and integral checks, and a clear distinction between model and observation. Nominally b = 3, so the reserved observation at 1 s returns 9 versus 15 for a line. Each interpolant is a weighted average of endpoint heights at that time, with uncertainty at most .12. The nominal quadratic integral is 45. A monotone-only bracket is [23.64,75.36]. Explain how correlated errors would affect tightness.',
    sources:[
      ['MIT 18.01SC · Session 1','https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/1.-differentiation/part-a-definition-and-basic-rules/session-1-introduction-to-derivatives/','Before the Definition of Derivative recitation, calculate a forward slope. Explain which term disappears in the limit and why measurement error need not vanish.'],
      ['OpenStax · Calculus Volume 1 §5.1','https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas','Work through left and right sums. Replace the equal widths with the sensor intervals and explain the change in units.']
    ]
  },
  vectors: {
    title:'When two decoders agree',
    question:'Which measurements could make two apparently identical models disagree?',
    preparation:'Use the functions and slope lessons to evaluate a rule and take a limit. A vector is an ordered list. The dot product pairs coordinates and sums their products, so (2,−1) dotted with (3,4) gives 2. In these exercises channel readings and targets are dimensionless.',
    sections:[
      {
        unit:'dotread', title:'Find weights from recordings',
        teach:'A linear decoder predicts a target by taking the dot product of each recording with the same weight vector. Stack recordings as rows of a design matrix X. The equation Xw = y asks for weights satisfying every row at once. Elimination replaces a row by itself minus a multiple of another equation, including its target. The step is reversible by adding back the multiple, so no solutions disappear.',
        worked:'Two channel patterns (1,2) and (2,1) predict 5 and 4. Subtract twice the first equation from the second. This leaves −3w₂ = −6, so w₂ = 2 and then w₁ = 1. A third pattern (3,3) must predict 9 because it is the sum of the first two.',
        predict:'Would a third target of 10 force a better value of w₁?',
        investigate:'Use the first two rows to fit, then drop row two and refit rows one and three with target 10. Test the held-out row before claiming a general rule.',
        check:'The second fit solves w₁+2w₂ = 5 and w₁+w₂ = 10/3, giving (5/3,5/3). It predicts 5 for row two, missing by 1. No exact linear fit covers all three. Rounding, noise or a missing feature could explain the discrepancy.',
        repair:'A row operation must change its target too. Substitute the result into all original equations including the one omitted during fitting.',
        independent:'Patterns (1,1) and (1,−1) give 6 and 2. Fit the decoder and specify what changing the first channel by +1 and the second by −2 does to its output.',
        solution:'Addition gives 2w₁ = 8 and subtraction gives 2w₂ = 4. The perturbation contributes 4−4 = 0. Cancellation hides a change in measurements.',
        delayed:'Responses 8, 4, 0 correspond to inputs (2,0), (0,2), (1,−2). Test consistency, then identify a perturbation of both coordinates that changes the response by exactly 2.',
        standard:'First two rows fix weights (4,2). The third gives 4−4 = 0. A perturbation (1,−1) changes output by 4−2 = 2. Accept any nonzero pair satisfying the constraint.'
      },
      {
        unit:'nullspace', title:'A basis for what goes unseen',
        teach:'The span of vectors comprises all their weighted sums. A basis spans a space and has no redundant member. Equivalently, its only combination producing zero uses all-zero coefficients. Rank counts independent columns of X. A null vector v solves Xv = 0. Adding any multiple of v to a fitted w preserves all predictions on X. Conversely the difference of any two exact fits lies in that nullspace by subtraction.',
        worked:'Rows (1,0,1) and (0,1,1) give targets 4 and 5. The third column equals the sum of the first two, which are independent, so rank is 2. Set the third weight to t. All fits are (4−t,5−t,t), and the nullspace has basis (−1,−1,1).',
        predict:'Does measuring the average of the two training patterns remove the ambiguity?',
        investigate:'Compare t = 0 and t = 2 on (.5,.5,1) and (0,0,1). Then double all third-channel readings. What must happen to the third weight?',
        check:'Both give 4.5 on the average. On the isolated channel they give 0 and 2. Doubling the input coordinate requires halving its weight, preserving the same physical predictions and the same rank.',
        repair:'Being visible in a recording differs from having an identifiable coefficient. Test whether a proposed probe has a nonzero dot product with the direction of ambiguity.',
        independent:'For rows (1,2) and (3,6) with targets 3 and 9, give a basis for the nullspace and show how exchanging the two channel labels changes your answer. Choose a decisive probe.',
        solution:'Rank one. The null basis (−2,1) becomes (1,−2) after exchange. Fits (3,0) and (1,1) disagree on (1,0). Swap the probe and weights together to preserve predictions.',
        delayed:'Rows (1,1,0) and (0,1,1) give 3 and 7. Choose the most informative new measurement between (1,2,1) and (1,0,1). Recover all weights if that measurement gives 6.',
        standard:'All fits are (3−t,t,7−t). The sum row always gives 10. The second probe gives 10−2t, forcing t = 2 and weights (1,2,5). Require the free direction or an equivalent proof.'
      },
      {
        unit:'gradient', title:'A direction and a distance',
        teach:'A directional derivative measures loss change per unit distance along a chosen direction. For a row x, residual e = x·w−y and loss e²/2, move w to w+hu, where u has length 1. The loss changes by he(x·u)+h²(x·u)²/2. Divide by h and let h approach zero. The answer is the dot product of gradient ex with u. A vector of length other than one changes the speed of this path.',
        worked:'With x = (3,4), w = (1,0) and y = 1, the gradient is (6,8). Along u = (−3/5,−4/5) the slope is −10. Along (4/5,−3/5) it is zero. For this single row, x·u = 0 also kills the quadratic term.',
        predict:'Can a zero first derivative coexist with a sharp rise in loss?',
        investigate:'Set the target to 3 to make the residual zero. Compare losses after moving .2 along each worked direction.',
        check:'Both slopes start at zero. The first direction changes the prediction by −1 and gives loss .5. The second gives zero. A stationary loss can still curve.',
        repair:'To measure per unit distance divide both components by √(u₁²+u₂²). A zero vector cannot be normalized.',
        independent:'For L = (x·w−y)²/2 at x = (1,−1), w = (2,3), y = 1, find the slope per unit distance toward positive change in both weights in the ratio 3 to 4. Give a flat direction.',
        solution:'Residual −2 yields gradient (−2,2). Its dot product with (.6,.8) is .4. Equal increments cancel because x·(1,1) = 0.',
        delayed:'A smooth loss has directional derivatives 5 along (1,0) and 7 along (.6,.8). Reconstruct its gradient. Give a unit direction of zero first-order change and explain the limit of that inference.',
        standard:'Solve 3+.8g₂ = 7 to get gradient (5,5). A unit perpendicular is (1,−1)/√2. Higher-order terms can still change the loss.'
      },
      {
        unit:'stepbound', title:'The steepest axis sets a limit',
        teach:'Take the half sum of squared residuals on rows (1,0) and (0,3) with zero targets. The surface L = (a²+9b²)/2 has gradient (a,9b). Curvature is the rate at which slope changes along a coordinate, 1 and 9 respectively. Its matrix of second derivatives, the Hessian, is diagonal here. A simultaneous step of size η multiplies the coordinates by 1−η and 1−9η. Repeating shrinks both from arbitrary starts precisely when each multiplier has magnitude below 1.',
        worked:'The constraints are 0 < η < 2 and 0 < η < 2/9. At η = .2, (1,1) becomes (.8,−.8), then (.64,.64). Oscillating sign alone does not establish divergence.',
        predict:'If training seems stable starting at (1,0), would that validate η = .3?',
        investigate:'Trace three steps at .3 from (1,0) and from (1,.01). Compare second coordinates and initial versus final losses.',
        check:'The zero coordinate stays zero. The other goes .01, −.017, .0289, −.04913. Loss still falls from .50045 to about .06969, hiding an unstable direction. Eventually the growing term dominates.',
        repair:'At the upper endpoint the fast multiplier is −1. A nonzero fast coordinate cycles indefinitely. Distinguish a nonincreasing objective from convergence to its minimum.',
        independent:'Two training rows are (1,0) and (0,4), both with target zero. Find the stability interval for simultaneous gradient descent with the half sum and the half mean of squared linear prediction errors. Predict the fate of step .2.',
        solution:'Curvatures are 1 and 16, then .5 and 8. Intervals are (0,.125) and (0,.25). At .2 the fast multiplier is −2.2 for the sum but −.6 for the mean.',
        delayed:'A loss is (4a²+b²)/2. In gradient descent, choose a single step that minimizes the larger absolute coordinate multiplier. Defend optimality and describe the trajectory.',
        standard:'At η = .4 the multipliers are −.6 and .6. Any smaller step makes 1−η larger than .6 and any larger makes 1−4η less than −.6. Both coordinates contract. The first alternates if initially nonzero.'
      }
    ],
    project:'Model synthetic firing-rate changes with design rows (1,1), (2,2), (−1,−1) and targets 2,4,−2. Find all exact weights. In coordinates u = x₁+x₂ and v = x₁−x₂, repeat the analysis and map weights back. Design a distinguishing stimulus before inspecting the response. For stimulus (2,0) suppose the measured target is 1. Fit again. Derive the gradient of the half sum and use the new coordinates to verify whether both axes can now learn. Compare two steps from zero in a notebook.',
    rubric:'Require a rank argument, both coordinate maps, prediction invariance for the same rule, an out-of-span probe and a simultaneous update check. The new row fixes weights (.5,1.5) or (1,−.5) on (u,v). New coordinates still have coupled curvature since the new row has both entries 2. Scaling changes the geometry of gradient steps. Do not infer causal neural roles from fit alone.',
    sources:[
      ['MIT 18.06SC · Unit I','https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/','After eliminating a variable, study Solving Ax = 0 and Independence, Basis and Dimension. Explain why a special solution encodes a free direction.'],
      ['MIT 18.02SC · Partials','https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/2.-partial-derivatives/','Trace the two slopes, then study sessions 35–38. Draw a tangent to a level curve and check its directional derivative.'],
      ['MIT 18.06SC · Unit III','https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/','Start with the two curvatures. Use Positive Definite Matrices and Minima to decide what changes if a row disappears.']
    ]
  },
  collective: {
    title:'The hidden weights in a crowd',
    question:'Which kinds of agreement survive a change in who hears whom?',
    preparation:'A weighted average of 2 and 8 with weights .75 and .25 is 3.5. Multiply before adding and check the weights sum to 1. Revisit the dot product lesson to read a matrix one row at a time. For a probability tree, multiply along branches and add disjoint ways of reaching an outcome.',
    sections:[
      {
        unit:'edges', title:'Which direction does an edge point?',
        teach:'Let x be a column of opinions. Entry Wᵢⱼ is the weight listener i gives to source j. Each row of this row-stochastic matrix is nonnegative and sums to one. A simultaneous update is x′ = Wx. Multiplying twice gives coefficient Σₖ WᵢₖWₖⱼ for a two-step route from j through k to i. Compare a Markov chain in which a walker goes from i to j with probability Wᵢⱼ. Its probability distribution is a row vector updated on the right, tracing influence toward the sources.',
        worked:'Consider A, B, C with rows (1,0,0), (.5,.5,0), (0,.5,.5). From (8,0,0) the first update is (8,4,0), then (8,6,2). C hears no direct report from A, but A has a two-step weight .5 × .5 = .25.',
        predict:'Can C react to A in one sweep if the network structure is unchanged?',
        investigate:'Repeat the first sweep, letting each speaker immediately use the newest value available. Compare A then B then C with the reverse order. Identify a measurement that distinguishes schedules.',
        check:'Updating A, B, C in order immediately gives (8,4,2). Reverse order gives (8,4,0). A time-stamped record of the source values consulted by C could identify the schedule.',
        repair:'Identify the listener before writing a row. To see who gets A’s information, inspect column A. A row sum of one does not impose any column sum.',
        independent:'A keeps .6 of its estimate and takes .4 from B. B takes all of C. C takes all of A. From (10,0,0), calculate two simultaneous rounds. What is A’s two-step weight on its old self?',
        solution:'The rounds are (6,0,10) and (3.6,10,6). Only staying at A twice carries A back within two steps, giving .36.',
        delayed:'In a four-person network, A alone starts at 1. All others start at zero. C first changes after two simultaneous rounds. Construct two different networks with the same first two observed rounds. Explain which weights are hidden.',
        standard:'For example A retains its value, B copies A, C copies B. Let D copy either itself or C. Both networks yield (1,1,0,0) then (1,1,1,0). Only in round three can D distinguish the alternatives. Require both update rules and the missing contrast.'
      },
      {
        unit:'conserve', title:'A conserved quantity that favors one voice',
        teach:'A stationary distribution π has nonnegative entries totaling 1 and satisfies πW = π. Then πx stays fixed because π(Wx) = (πW)x. If all estimates converge to a common value c, weighting them by π must give c, so c = πx initially. Equal weights work exactly when each column sums to one. The stationary distribution of the associated walk need not be uniform.',
        worked:'Let A give .25 to B and B give .5 to A, keeping the balance themselves. Stationarity requires .25πA = .5πB. Normalizing gives (2/3,1/3). With x = (3,12), the conserved value is 6. The first update is (5.25,7.5), averaging 6.375 rather than the initial 7.5.',
        predict:'Could a group become more uniform while collective error increases?',
        investigate:'Use truth 7.5 in the worked case. Compare the arithmetic mean and range before and after. Then use positive estimates 1 and 9 for truth 3. Compare the arithmetic mean with the geometric mean, the square root of their product.',
        check:'Range falls from 9 to 2.25 but the arithmetic mean moves off truth. In the second example the means are 5 and 3. Lorenz et al. used log estimates relative to truth. Mean log error is zero for the reciprocal ratios 1/3 and 3 since their logs cancel. Changing the scale changes the summary.',
        repair:'Conservation comes from multiplying on the left by π. Multiplying W by an all-ones column only shows that already equal opinions stay equal.',
        independent:'A weights B by .3 and B weights A by .1. Both place their remaining weight on themselves. Find the stationary distribution, predict the limiting value from (4,12) if agreement occurs and check the invariant after one update.',
        solution:'Balance .3πA = .1πB, obtaining (.25,.75). Weighted value 10. The new estimates 6.4 and 11.2 still give 10.',
        delayed:'Suppose every row is (.6,.3,.1). Recover the stationary distribution, and decide whether ordinary mean is preserved for all starting values. Find distinct initial estimates for which it is preserved.',
        standard:'Any probability row becomes (.6,.3,.1) after one step. The column sums differ. Require a distinct triple with 8x₁−x₂−7x₃ = 0, for example (8,15,7), yielding common value 10.'
      },
      {
        unit:'period', title:'A proof that the gap closes',
        teach:'Call the largest opinion minus the smallest the range. Each weighted average stays inside the old extremes, so minima never decrease and maxima never increase. If every listener puts at least ε > 0 on the same speaker, remove that common contribution from each row. The remaining weights sum to 1−ε. Their possible values span at most (1−ε) times the old range. The common term shifts all values equally. Repetition gives a bound (1−ε)ᵗ times the initial range. The bounded moving extremes therefore meet at one limit.',
        worked:'Rows (.4,.6,0), (.3,0,.7), (.5,.5,0) share at least .3 on A. An initial range 10 is at most 7 after one step and 4.9 after two. This bound can be loose. With (10,0,0) the first values are 4,3,5 and the range is only 2.',
        predict:'Does absence of one common column prove that agreement is impossible?',
        investigate:'Take three listeners. Each gives half to self and half to the next in a directed cycle. Expand two steps. Then remove all self-weight and start at (1,0,0).',
        check:'Two steps put .25 on self, .5 on next and .25 on the third. Apply the range proof to each pair of rounds, with intervening ranges nonincreasing. Without self-weight the single 1 just rotates. A stationary distribution alone cannot ensure convergence.',
        repair:'A sufficient test can fail on a convergent system. Look for overlap across several rounds. A positive diagonal alone also fails, as the identity matrix shows.',
        independent:'Given initial range 16 and a guarantee that each listener gives the same source at least .5 each round, find the first round at which this condition guarantees range strictly below 1. Show a two-listener example that attains the bound.',
        solution:'Four rounds give a bound of 1 and five give .5. Let A retain everything and B average the two. From (16,0) the gap halves exactly.',
        delayed:'A network alternates a complete swap of two opinions with an update in which each keeps .75 and takes .25 from the other. Show convergence and compute the common value from (5,17). What if both steps were swaps?',
        standard:'A swap reverses the signed gap. The second update halves it. Every pair scales the gap by −.5, hence it tends to zero. Both preserve the mean 11. Repeated swaps alone retain gap magnitude 12.'
      },
      {
        unit:'witnesses', title:'Three votes or one repeated story?',
        teach:'For three voters whose correctness events are independent conditional on the truth and each have probability p, a majority succeeds in three disjoint ways with exactly two correct and one way with all three. Thus M = 3p²(1−p)+p³. Now let the system use a single source copied three times with probability q, independent of truth and reliability, and otherwise use the three independent sources. By splitting on the source mechanism, majority accuracy is qp + (1−q)M.',
        worked:'At p = .8, M = .896. With q = .5 the mixture gives .848. In the copied rounds unanimity is guaranteed even on an error. A fourth report copied from that source supplies no new observation.',
        predict:'If all reports are anonymous, would frequent unanimity be enough to prove copying?',
        investigate:'Compute the probability of unanimity with q = 0, .5 and 1 at p = .8. Consider whether shared task difficulty could increase unanimity without contact.',
        check:'Independent unanimity is .8³+.2³ = .52. Mixing raises that to .76 and then 1. Shared easy and difficult items can also align answers. Comparing private judgments before communication with reports afterwards would help.',
        repair:'Probability of three correct excludes three wrong. Both count as unanimity. Keep agreement, accuracy and causal dependence separate.',
        independent:'Three voters with conditional accuracy .7 either copy a single source of that accuracy or answer independently given the truth. If long-run majority accuracy is .742, infer the fraction of copying rounds. Propose a reason it would be unsafe to apply that estimate directly to witnesses.',
        solution:'M = .784. Solve .742 = .784−.084q to get q = .5. A common viewing obstruction could create dependence without copying.',
        delayed:'Two voters copy one source with accuracy .6. The third has accuracy .95. Compute majority accuracy and recommend an alternative if the source identities and accuracies are trusted. What changes when accuracy is uncertain?',
        standard:'Two identical votes determine the outcome, giving .6. Relying on the third alone gives .95. Demand a validation sample with independently checked truth and assess uncertainty or context shift before treating those figures as stable.'
      }
    ],
    project:'Reconstruct the induced subgraph on Pazzi, Salviati, Medici, Acciaiuoli from the NetworkX Florentine families example. Within these four nodes the undirected links form a path in that order. Use fictional initial estimates (2,4,16,32) for truth 8. Each node averages equally over itself and its immediate neighbors. Recover the matrix, forecast two rounds and compare with the endpoints observed after one round, 3 and 24. Construct a different interior rule that matches both endpoint observations. Show by a multi-round overlap argument whether the original rule converges. Compare collective error and diversity on raw and logarithmic scales. Divide by truth before taking logs. Use squared error of the mean and mean squared deviation from that mean. Relate the comparison to Lorenz et al., including the limits of transferring a laboratory result to a historical network.',
    rubric:'Require the source boundary, two distinguishing predictions, matrix proof and scale-specific arithmetic. For the original rule, stationary weights are proportional to (2,3,3,2) by edge balance. Consensus is 12.8. In two steps everyone can reach Salviati with positive weight. Initial geometric mean is 8, so log collective error begins at zero. The links supply no evidence of directed consultation or historical estimates.',
    sources:[
      ['NetworkX · Florentine families','https://networkx.org/documentation/stable/_modules/networkx/generators/social.html#florentine_families_graph','Read only the edges in florentine_families_graph after defining an induced subgraph. List which neighbors were excluded and how they would change denominators.'],
      ['Lorenz et al. · PNAS, 2011','https://pmc.ncbi.nlm.nih.gov/articles/PMC3107299/','Compare the arithmetic and geometric columns of Table 1. Read the definitions in Materials and Methods. Identify what data are required to separate changes in diversity from changes in error.'],
      ['MIT 18.06SC · Lecture 24','https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/markov-matrices-fourier-series/','After constructing a stationary row, use Markov Matrices and its transcript. Transpose your transition matrix if probability is represented as a column. Verify which sums equal one.']
    ]
  },
  parsinglab: {
    title:'Can a grammar explain its own mistakes?',
    question:'When can a correct parser disagree with a human annotation?',
    preparation:'Start with phrases and word order in Linguistics. In the sensor exercise in Computational intelligence, a recursive call solves a smaller problem. Here the smaller problem is a strictly shorter span. For tokens a,b,c, the span [0,2) includes positions 0 and 1. Its exclusive right boundary is 2.',
    sections:[
      {
        unit:'constituent', title:'The same tokens, two explanations',
        teach:'A context-free rule replaces a single category by its children regardless of neighboring categories. In our restricted grammar a rule produces either one token or two categories. Use S for sentence, N for a referring expression, P for subject plus verb, V for verb, and Q for verb plus object. The start symbol S must cover all tokens. A parse is a labeled tree showing which production licensed each node. The categories here are invented for the exercise.',
        worked:'Take N → birds | fish, V → watch, P → N V, Q → V N, S → P N | N Q. For “birds watch fish” the left split gives S(N(birds),Q(V(watch),N(fish))). The other gives S(P(N(birds),V(watch)),N(fish)). These are two formal analyses. Counting both does not establish that speakers entertain both structures.',
        predict:'Can adding a lexical category for “watch” by itself increase the number of full parses?',
        investigate:'Add N → watch. Check every possible root split for “birds watch fish” and for “watch watch fish”. Remove S → P N and repeat.',
        check:'The middle token must be V under either root choice. The original sentence still has two trees. The new sentence now has two because its first token can be N. With one root choice each has one tree.',
        repair:'Mark the start symbol and the full span. A valid label for an individual word is useful only if a parent rule can consume it. An unused lexical alternative contributes no complete parse.',
        independent:'Start with N → birds | fish, V → watch, P → N V, Q → V N, S → P N | N Q. Modify the grammar minimally so “fish fish birds” has two trees. Explain why “fish birds fish” is still rejected and give a different reason an annotator might reject a generated tree.',
        solution:'Add V → fish. Both root choices now work with the first fish as N and second as V. Neither permits birds as a verb. An annotator might require a verb phrase even when the grammar permits a subject–verb grouping.',
        delayed:'An instrument transcribes “songbirds watch fish” as four tokens song, birds, watch, fish. Extend N → birds | fish, V → watch, P → N V, Q → V N, S → P N | N Q to accept this input without making “song watch fish” a sentence. Count trees.',
        standard:'For example add M → song and N → M N. The subject span song birds can be N in exactly one way. Both original S rules succeed, giving two. Song alone cannot be N. Other solutions require an explicit derivation and a negative test.'
      },
      {
        unit:'treecount', title:'Count labeled trees without choosing one',
        teach:'Let C(A,i,j) count trees rooted at category A over [i,j). For length one, count matching lexical rules. For each longer span, sum C(B,i,k) × C(D,k,j) over rules A → B D and boundaries i < k < j. The product pairs every left tree with every right tree. The sum partitions trees by their root production and split. Assume no duplicate productions, empty strings or single-category rewrites.',
        worked:'With A → A A | x, each leaf has one tree. For three x tokens the two splits give 1×1 + 1×1 = 2. On four tokens the contributions are 1×2, 1×1 and 2×1, totaling 5. To justify the recurrence, assume counts are correct for every shorter length. Each tree determines exactly one split and root rule and both children are shorter. Every counted pair constructs such a tree. This proves the step by induction.',
        predict:'If the same span has two possible labels, should a parent requiring just one label receive both counts?',
        investigate:'Use S → A A | B A, A → x, B → x. Count trees for “x x”. Add S → A B. Contrast with a recognizer which stores only whether each labeled span exists.',
        check:'There are two trees, then three. The recognizer stores true for S in either case. A blanket product of two labels on each side would give four and invent the missing B B production.',
        repair:'Use multiplication only for children in one allowed rule. Sum across mutually exclusive choices of rule and split. The count concerns trees, so changing the order in which you expand two siblings adds no tree.',
        independent:'For A → A A | x, count five-token trees by root split, and count how many have at least two leaves on both sides of the root. Prove the restricted count.',
        solution:'The contributions are 5,2,2,5, hence 14 total. The two interior splits contribute 4. Each restricted tree occurs in exactly one of those two classes.',
        delayed:'A grammar permits A → A A | x and S → A A. How many S trees cover four x tokens? Explain why adding A → A breaks the proof even though recognized strings need not change.',
        standard:'The root split contributions 2+1+2 give 5. A → A can wrap a valid subtree arbitrarily many times without shortening the span. There are then infinitely many finite derivations for accepted inputs, outside this recurrence.'
      },
      {
        unit:'chartwork', title:'Price a chart before building it',
        teach:'A chart stores one count for each category and span, including zeros. Fill lengths from 1 through n. To price a direct binary scan, choose any three boundaries from 0 through n. The smallest is the left edge, the middle the split and the largest the right edge. There are (n+1)n(n−1)/6 such triples because each unordered selection occurs six ways when ordered. For R binary rules, testing every rule for every triple gives exactly R times that many tests. This excludes initialization and assumes fixed-cost arithmetic.',
        worked:'For n = 4, lengths 2,3,4 contribute 3×1 + 2×2 + 1×3 = 10 splits. Four binary rules require 40 tests. With five categories the chart has 5 × 4 × 5/2 = 50 count slots. Storing a tree for every alternative can cost far more. Large exact counts may also cost several machine words.',
        predict:'Would splitting a hyphenated token into two always double the work?',
        investigate:'Compare n = 3 and 4 for four binary rules. Add a fifth rule that never matches. Then compare a grammar-indexed implementation that only visits rules with possible children.',
        check:'Tests rise from 16 to 40 and then 50 for the full scan. Indexing can skip impossible combinations. Timing depends on which combinations occur and the cost of maintaining the index.',
        repair:'A rule lookup, a nonzero contribution and a complete parse are different events. Keep separate counters for attempted tests and successful products.',
        independent:'Design a chart loop and a test that catches treating an exclusive right boundary as inclusive. Include empty input, unknown words, and an ambiguous success.',
        solution:'Initialize lexical cells [i,i+1). For length 2 through n, iterate i through n−length inclusive and set j = i+length. Try k from i+1 through j−1. For A → A A | x expect empty 0, “x” 1, “x z” 0 and “x x x” 2. The last word must be inspected.',
        delayed:'A six-token input has 8 categories, 10 binary and 20 lexical rules. Give the dense count slots for all nonempty spans and count all binary rule checks at all splits plus one test per lexical rule per token. Name a limitation of this cost model.',
        standard:'Require 8×21 = 168 slots, 10×35 = 350 binary tests and 120 lexical tests, 470 in all. Distinguish count storage from backpointers, large integer operations or actual timing.'
      }
    ],
    project:'Implement a chart counter and return a witness tree for every accepted sentence. Use N → birds | fish, V → watch | fish, P → N V, Q → V N, S → P N | N Q. Our original miniature corpus uses one editorial convention, the N Q root. Development set with reference analysis: “birds watch fish” = birds (watch fish), “watch birds” = reject, “fish fish birds” = fish (fish birds). Freeze the tokenizer, grammar and tie rule. Evaluate “fish watch birds” = fish (watch birds), “birds fish fish” = birds (fish fish), “birds birds fish” = reject, “fish-watch birds” = fish (watch birds) under a split-hyphen convention. Report sentence acceptance, count, reference tree inclusion and first-tree agreement separately. Change tokenization and one syntax rule in separate runs. Annotate one novel counterexample and defend your categories.',
    rubric:'Require executable code, explicit cost counters, tests for each production, indexed spans and held-out error analysis. With hyphen splitting, counts on the evaluation set are 2,2,0,2. Favoring P N can miss every accepted reference grouping despite full recognition. This constructed corpus tests software and annotation sensitivity. It cannot validate a grammar of English.',
    sources:[
      ['NLTK Book · chapter 8','https://www.nltk.org/book/ch08.html','After drawing the two trees, compare §1.2 on ambiguity with §4 on recursive descent and chart parsing. Trace a left-recursive failure.'],
      ['NLTK · chart module','https://www.nltk.org/_modules/nltk/parse/chart.html','Compare ChartParser and its termination condition with our length loop. Which work is skipped by storing edges?'],
      ['Universal Dependencies · tokenization','https://universaldependencies.org/u/overview/tokenization.html','After the hyphen test, examine the distinction between orthographic tokens and syntactic words. Justify one language-specific segmentation choice.']
    ]
  },
  decode: {
    title:'A decoder meets a new recording',
    question:'Which apparent success would disappear if we held out people instead of rows?',
    preparation:'First work the dot product, null direction and directional slope cases in Representations & Optimization, then the gradient and test-split cases in Computational intelligence. Check the math by reversing one measurement. With a = x+y and b = x−y, addition gives 2x = a+b and subtraction gives 2y = a−b. Return to the Readout lesson for rates in spikes per second. The final project switches to voltage variability and must be interpreted separately.',
    sections:[
      {
        unit:'columns', title:'An inverse that magnifies noise',
        teach:'Suppose two sensors return u = x+y and v = x+(1+ε)y. The columns of their matrix are (1,1) and (1,1+ε), responses to changing one input at a time. Subtracting readings gives εy. If ε is nonzero, y = (v−u)/ε and x = u−y. Existence of an inverse says nothing yet about sensitivity to error. When these columns almost coincide, small readout errors imitate large changes in the inputs.',
        worked:'For ε = .01, u = 3 and v = 3.02, infer y = 2 and x = 1. Shifting u down .01 and v up .01 gives y = 4 and x = −1.01. The second estimate may even violate a physical constraint of the model.',
        predict:'Would doubling the same calibration offset on both channels have an equally large effect?',
        investigate:'Repeat with both readings raised .02. Then repeat the opposite-error test for ε = .2 at the same underlying input. Recompute the unperturbed readings first.',
        check:'The common shift leaves y = 2 and raises x to 1.02. At ε = .2 the unperturbed readings are 3 and 3.4. Opposite errors yield y = 2.1 and x = .89.',
        repair:'Perturbing the matrix changes what the sensors would record. Hold the underlying input fixed when comparing designs. Holding u and v fixed instead changes the inferred input.',
        independent:'Sensors u = x+y and v = x+(1+ε)y each have error at most .03. Design a positive ε guaranteeing a y error at most .25 and justify worst-case sharpness. Could the same rule guarantee x error at most .25?',
        solution:'Opposite errors give a .06 disturbance divided by ε, requiring ε ≥ .24. At that boundary x can be wrong by .03+.25 = .28. Require .03+.06/ε ≤ .25 for x, so ε ≥ 3/11.',
        delayed:'Given u = x+y and v = x+(1+ε)y, a third sensor measures y directly with error at most .04. Compare its worst-case bound with differencing when ε = .5 and the first two errors each lie within .015. What if they are known identical?',
        standard:'Difference gives .03/.5 = .06, so the direct sensor gives a tighter guarantee. Identical additive errors cancel exactly in the difference under the stated calibration. Require the error model.'
      },
      {
        unit:'readout', title:'When baseline cancellation fails',
        teach:'With east, north, west and south firing rates the population vector is (E−W,N−S). A common additive baseline cancels because opposite preferred directions occur in pairs. Drop one channel and the unpaired baseline becomes a directional signal. A lost electrode and a genuine observed rate of zero require different handling. To fill in a missing rate you need an explicit model or another recording.',
        worked:'With rates (16,13,10,13) Hz the vector points east, (6,0). Replacing an unavailable east measurement with zero gives (−10,0), a reversal. Under an ideal symmetric cosine model with known baseline 13 Hz, opposite rates sum to 26, so a model-based reconstruction gives E = 16.',
        predict:'Can artificial reconstruction hide a real change in one channel?',
        investigate:'Compare intact rates (12,13,10,13) with the worked case. Drop east on both. Reconstruct both under baseline 13, then repeat assuming baseline 11.',
        check:'Intact horizontal components 2 and 6 are indistinguishable once east is lost. Both reconstructed vectors have horizontal component 6 at baseline 13 or 2 at baseline 11. The change at one channel violates the ideal symmetry if baseline is fixed.',
        repair:'A known common baseline, an estimated baseline and an untested symmetry assumption are different sources of information. Label every imputed rate.',
        independent:'For east, north, west and south rates (18,20,12,10) Hz compare a winner-take-all direction with the population vector. Test a common +4 change and a +4 offset only to west.',
        solution:'The winner points north. The vector (6,10) lies east of north. A common change preserves both rules. A west-only change leaves the winner but rotates the vector to (2,10).',
        delayed:'A device subtracts west from east and south from north to report vector (4,−2). Construct two distinct nonnegative firing patterns with this vector but different winning channels. Explain why agreement of decoded vectors cannot establish identical activity.',
        standard:'For example (7,2,3,4) and (5,8,1,10) give (4,−2), with east and south winners. Opposite-pair common shifts are invisible. Require rates, directions and an explicit many-to-one account.'
      },
      {
        unit:'slices', title:'From one trial to a batch',
        teach:'A batch is a group of examples evaluated at the same parameter values. Stack n rows with d features into X. Store d weights in a column w. For targets y and residual r = Xw−y, define loss as the sum of squared residuals divided by 2n. Changing weight j by h adds h times column j to the residual. Expanding the squares and dividing by h gives derivative Σᵢ Xᵢⱼrᵢ/n in the limit. The gradient Xᵀr/n has one entry per feature because transposition exchanges rows and columns.',
        worked:'For rows (1,0), (1,2) with targets 1 and 3, at zero weights the residuals are −1 and −3. The gradient is (−2,−3). Step .25 gives (.5,.75), predictions .5 and 2, loss .3125 instead of 2.5.',
        predict:'Will processing the first row before the second with a half-sized step per row give exactly the batch result?',
        investigate:'Take an individual step of .125 on each row in order. Reverse the order. Also duplicate the entire batch and repeat the original mean update.',
        check:'Forward order gives (.484375,.71875) and reverse order (.453125,.75). The second row processed sees changed weights. Duplicating all rows leaves a mean update unchanged.',
        repair:'Do not overwrite w until all residuals are computed. A rowwise sum needs division by n for this loss convention. The original ridgeupdate exercise uses a sum, so compare learning rates before comparing outputs.',
        independent:'Using half mean squared error and a linear readout without intercept, fit a single batch step of .2 from (1,−1) on rows (1,1), (1,−1) and targets 2,0. Check your loss by recomputing both predictions.',
        solution:'Predictions 0 and 2 give residuals −2 and 2. Gradient (0,−2) gives (1,−.6), predictions .4 and 1.6, loss 1.28 versus 2.',
        delayed:'For a linear readout without intercept and half mean squared error, expand the training set by a third row of zeros with target 9. Without refitting, explain how it changes the mean gradient and best achievable mean loss for rows (1,0), (0,1) with targets 2 and 3.',
        standard:'The new row adds no gradient numerator but divides by 3 instead of 2, scaling the old gradient by 2/3. Weights (2,3) still fit the first two. Minimum half mean squared error rises from zero to 81/6 = 13.5.'
      },
      {
        unit:'pathslope', title:'Back through two outputs',
        teach:'The Jacobian J of a differentiable map has a row for each output and a column for each input. Entry (i,j) is output i’s partial derivative with respect to input j. A small input change d gives a first-order output change Jd. If loss has output gradient g, its first-order change is g·(Jd). Collecting coefficients of d gives the input gradient Jᵀg. Contributions from all paths into a parameter must be added.',
        worked:'Let a = x+y and b = xy. The rows of J are (1,1) and (y,x), since changing x by h changes b by hy. At (2,3), outputs are (5,6). For half squared distance to (4,8), g = (1,−2), giving Jᵀg = (1−6,1−4) = (−5,−3).',
        predict:'If x and y increase together, what term is missing from the linear output prediction?',
        investigate:'Set d = (.1,.1). Compute the predicted and exact change in b, then halve both increments. Compare the discrepancies with the tangent exercise.',
        check:'Predicted change .5, observed .51. Halving gives .25 versus .2525. The omitted product of increments shrinks by four. At much smaller scales finite precision can obscure this pattern.',
        repair:'Write the shape of J before multiplying. Even if it is square, multiplying by J rather than Jᵀ can silently produce the wrong gradient. Check against an independent change of one input.',
        independent:'A hidden unit h = 2x feeds outputs h and h². At x = 1 use targets 0 and 5 and half summed squared error. Find dL/dx and verify the sign by a small change.',
        solution:'Residuals (2,−1) meet derivatives (2,8). Their dot product gives −4. At x = 1.01 the outputs are 2.02 and 4.0804 and the loss drops below 2.5.',
        delayed:'Let the two outputs be x+y and x−y. At (1,2), target (4,−2), compute the gradient of half summed squared error. A colleague argues a zero component means that feature is unused. Test the claim.',
        standard:'Residuals (−1,1) give (0,−2) after applying the transpose. The first component cancels across paths. Changing x by h changes both outputs by h and raises loss by h².'
      },
      {
        unit:'shrink', title:'Separate people before tuning',
        teach:'Shrinkage trades training fit for smaller weights. For one weight w minimize half the sum of (wx−y)² plus λw²/2 with λ ≥ 0. Differentiation gives (Σx²+λ)w = Σxy. When the coefficient is positive this gives a unique minimum. Choose λ using validation groups, then evaluate once on different test groups. Measurements from the same person can share stable offsets. Randomly splitting windows can measure familiarity with those offsets instead of prediction for a new person.',
        worked:'Synthetic training pairs (1,2),(2,4) give w = 10/(5+λ). At λ = 0 or 5 the weights are 2 or 1. A validation person with pair (3,3) favors 1. A test person with pair (2,5) gives squared error 9 for the selected model. Changing λ after that comparison consumes the test.',
        predict:'Could the held-out model lose to a constant prediction even when training error falls to zero?',
        investigate:'Score both weights and a training-mean predictor on test pair (3,2). Then change the test target to 6. Keep validation and selection fixed.',
        check:'The training mean is 3. With target 2 the errors squared for w = 2, w = 1 and the constant are 16,1,1. At target 6 they are 0,9,9. The ranking is population-dependent.',
        repair:'Use training samples alone to estimate centering, scaling and fitted coefficients. Select using validation. Keep both members of any linked recording pair in the same partition.',
        independent:'Fit prediction wx using half summed squared error plus λw²/2. Choose λ = 0 or 2 from training pairs (1,1),(1,3) and validation pair (2,2). Test on (−1,−3). Give the selected weight, squared error and why a new test would be needed after retuning.',
        solution:'Weights 2 and 1 yield validation errors 4 and 0. The selected weight 1 predicts −1, giving test squared error 4. Reusing that outcome for selection makes the reported performance depend on test answers.',
        delayed:'A decoder trains on nine windows per person and tests on their tenth, scoring 95%. On entirely new people it scores 54%. Give two distinct explanations, a split to discriminate them and a reason the percentages alone cannot establish the cause.',
        standard:'Distinguish subject-specific shortcuts from differences in recording protocol, class balance or population. Cross held-out identity with acquisition conditions, fit all preprocessing on training only and compare uncertainty across independent people. The two percentages alone omit counts, pairings and the sampling design.'
      }
    ],
    project:'Reanalyze two scalp channels from G. Schalk, EEG Motor Movement/Imagery Dataset v1.0.0, PhysioNet, DOI 10.13026/C28G6P, ODC-By 1.0. Retain that credit with results. Each pair is the standard deviation in microvolts at (Oz,Cz) over seconds [5,45), dividing by 6400 samples. Each row lists eyes open then closed. These are voltage fluctuations, not spikes.\nTrain on S001 (54.85,58.24) (69.32,51.74), S002 (19.76,25.31) (33.07,31.10), S003 (52.28,55.86) (68.13,52.15), S004 (22.14,25.00) (32.96,27.55). Compare Oz alone with Oz minus Cz. For each feature fit a threshold halfway between its open and closed class means. Predict closed strictly above it. Before scoring, record a rival account based on run order. Exclude names, row positions and run IDs from inputs.\nReserved pairs for one evaluation: S005 (35.94,37.71) (35.95,37.75), S006 (18.50,21.17) (17.14,17.55). Report training and test confusion counts per person, compare with always open, and implement a leave-one-person-out sensitivity analysis. Explain why shuffled windows or many samples per run would not establish a mechanism. Propose a counterbalanced replication.',
    rubric:'Require reproducible code and group assignments, threshold derivations with units, errors by condition, a confound test and an honest assessment of the sample size. On training rows the difference feature cutoff is 3.195 µV. On these two held-out people both rules predict only open and miss both closed runs. Conditions coincide with run order. Six people and rounded summaries cannot establish population performance, frequency-specific effects or a clinical conclusion.',
    sources:[
      ['Schalk · EEG Motor Movement/Imagery Dataset','https://physionet.org/content/eegmmidb/1.0.0/','Check Methods and run order before interpreting the threshold. Our derived two-channel summaries use the first six participant files, runs 01 and 02. Retain the dataset attribution and ODC-By 1.0 notice.'],
      ['PhysioNet · ODC-By 1.0','https://physionet.org/content/eegmmidb/view-license/1.0.0/','Before reuse, review attribution and retain the source, version, license and changes in your report.'],
      ['scikit-learn · grouped cross-validation','https://scikit-learn.org/stable/modules/cross_validation.html','Read Group K-fold after choosing the independent unit. Contrast held-out participants with held-out windows from familiar people.'],
      ['scikit-learn · §1.1.2 Ridge','https://scikit-learn.org/stable/modules/linear_model.html','Match the loss convention to this example before comparing penalty strengths. Check whether a fitted intercept would change the calculation.'],
      ['Grant Sanderson · Backpropagation calculus','https://www.3blue1brown.com/lessons/backpropagation-calculus/','Trace the dependencies of a weight in the visual explanation. Redraw the two-output case and add the contributions along both routes.']
    ]
  }
});
