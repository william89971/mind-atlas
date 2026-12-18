// Form v1. Synthetic reader calibration cases, visible only after the corresponding submission.
// Each row contrasts a plausible but flawed approach, a repair and a changed problem.
globalThis.ReaderCases={
  rates:[
    'Line one wins because 28 out of 32 exceeds 30 out of 40.',
    'Timely sensitivity is .70 versus .75. Conditioning on responses reverses the order to .875 versus .75 and selects a subset. Match trials by defect, randomize presentation order and arrange independent blinded adjudication for silent trials. Compare missingness by recorded difficulty.',
    'From 38 to 46 of 50 could eventually be detections, giving .76 to .92. At least seven of the eight lost records must be hits for .90. Recovering two confirmed misses among them rules this out. No independence assumption is needed.'
  ],
  savings:[
    'Test everyone twice and count all the new correct words as recovered memories.',
    'Use equivalent lists counterbalanced across participants. Randomize categories versus unrelated cues at the same retention interval, include a matched first-test-only arm and avoid feedback. Practice from the first retrieval and learning from feedback can each change access. Match timing and score intrusions blind.',
    'Yes responses mix recognition and guesses. Under the proposed model .8 = s + .4(1 − s), so s = 2/3. Familiar lures or a threshold change can break that model. Storage is not identified by the observed rates alone.'
  ],
  crossroads:[
    'Nine successes prove distance is the rule.',
    'At most eight successes come from agreements, so one or two of the two conflicts favor distance. Ask how distance is encoded neurally, how memory load shifts error, which algorithm compares paths, what counts as representing a route, how verbal labels bias turns and how local navigation customs influence choices. Randomly vary turns at fixed distance, counterbalance map orientation and compare behavior on new conflict maps.',
    'Between two and five successes must come from conflicts. Following the gesture on agreements and a learned acoustic association on two conflicts suffices. Ask which neural signals track disagreement, how attention shifts with delay, how cues are weighted, what would justify attribution of understanding, whether a new speaker transfers and how pointing conventions vary. Cross speaker novelty with cue conflict and randomize side. A speaker-specific lookup predicts worse transfer.'
  ],
  ions:[
    'A steeper start proves that leak conductance increased.',
    'At reversal, leak initially contributes zero, so C = 80/.4 = 200 pF. At equilibrium g = 80/8 = 10 nS. A voltage-dependent channel or uncompensated electrode drop invalidates a passive fit. Check the response to a second current step.',
    'The same initial slope under equal current implies equal capacitance. Half the final displacement implies twice the conductance. The time constant should halve. A reproducible unchanged time constant would challenge the passive account.'
  ],
  phonology:[
    'The labels agree most of the time, so the acoustic boundary is real.',
    '[pʰat] matches the described articulations. Three of four labels agree. Compare discrimination within the first reader’s B region with equally spaced pairs straddling the boundary, counterbalancing order and using unfamiliar speakers. Within-label discrimination challenges a pure label code.',
    'The intervals are 22 and 18 ms, giving P and B. A minimal pair with a stable difference in meaning supports a word contrast. Above-chance discrimination in a blinded, balanced task supports detection of a difference, even without a meaning contrast.'
  ],
  logicform:[
    'Every pair shares a mechanism, hence one mechanism occurs everywhere.',
    'For each pair there exists a shared mechanism. The witnesses are y, z and x respectively. No single witness belongs to all three. Requiring A to have just one mechanism while sharing with each other observer would force a common witness.',
    'Two circuits and two responses with only diagonal connections suffice. One circuit or one response would force a common response under the premise. A shared response supplies a witness for each circuit, proving the converse. The diagonal already has exactly one response per circuit.'
  ],
  categories:[
    'Treat unrecorded purpose as refusal and reuse the notes because they are available.',
    'Count explicit instruction in D and E and direct handovers in A and B. If C could represent an arranged transfer the transfer share lies between 2/5 and 3/5. Mark its status unresolved. Explain purpose, access, retention and a withdrawal deadline in an appropriate language. Ask permission separately, allow refusal and halt contested reuse for local review.',
    'At least 23 positives survive. At most 27 named members plus ten excluded workers could participate. The interval is 23/40 to 37/40. A public listing establishes neither consent nor authority. Pause before recoding pending authorized resolution, and withdraw contested uses if permission is declined.'
  ],
  selection:[
    'B is better because it made fewer errors.',
    'Per opportunity A scores .60 versus .55. Per reply A scores .75 versus 22/24, about .917. Randomize density within participants, balance target prevalence and policy order, and prespecify omissions and total time as outcomes.',
    'Total times are 15,000 + 9,000 = 24,000 ms and 23,200 ms. The second saves 800 ms across 40 attempts. Check comprehension and errors on matched text, order effects and between-reader variation before interpreting efficiency.'
  ],
  features:[
    'Stop at the first one because a pulse proves odd parity.',
    'def parity(bits):\n    result = 0\n    for bit in bits:\n        if type(bit) is not int or bit not in (0, 1):\n            raise ValueError(bit)\n        result ^= bit\n    return result\n\nThe empty prefix is even. Each 1 toggles parity. If any bit remains unseen, flipping it preserves every observation but changes the answer.',
    'XOR of the two parity bits gives the parity of the sum. Empty segments contribute zero. Segments 00 and 00 have the same parities as 11 and 00, with different total counts. Local work is linear in each segment length, communication is two bits and merging is constant time.'
  ],
  functions:[
    'Divide the change by the elapsed second to obtain b = 15.',
    'The change in squared time is three. Thus b lies between 14.4/3 and 15.6/3, or 4.8 to 5.2 in events/s³. Since a = (4r₁ − r₂)/3 it ranges from 1.5 to 2.5 events/s. Maximizing b minimizes r₁ and maximizes r₂, giving the smallest a.',
    'The original quadratic predicts 3 and the line predicts 6 at one second. Both miss 4.75 to 5.25. The curve 2 + (8t + t²)/3 matches 2, 5 and 18 exactly. A new measurement is needed to discriminate from other interpolants.'
  ],
  partition:[
    'Fair bits stay independent because both marginals stay fair.',
    'The full joint table has .25 in all four cells. Among flagged cases only 00 and 11 remain, each with probability .5. Their marginals are fair but .5 is twice the product of the two .5 marginals.',
    'Average conditional products to get (.64 + .16)/2 = .40. The pooled product .36 averages too soon. A reproducible within-dialect departure from the corresponding product of measured rates beyond sampling uncertainty would challenge independence.'
  ],
  dotread:[
    'The weights are the two observed outputs.',
    'Adding and subtracting the equations yields 4 and 2. The output change is 4 − 4 = 0. This direction is invisible to that particular readout.',
    'The first two responses imply weights 4 and 2. The third prediction is 4 − 4 = 0. A change of (1, −1) adds exactly two. This verifies consistency on the supplied examples alone.'
  ],
  relax:[
    'The gap drops by three every eight seconds and then changes sign.',
    'The remaining gap is multiplied by one half every eight seconds. In 6 exp(−8/τ) = 3, τ = 8/ln 2 seconds. Three halvings leave .75 degrees. A positive exponential never flips the initial sign.',
    'Initial voltage is −50 − 5e, about −63.59 mV. The next value should be −50 − 5/e, about −51.84. Overshoot suggests a changing drive or active current, subject to measurement error.'
  ],
  drift:[
    'Variance is the noise scale, so use 4 per second as the standard deviation.',
    'Drift is 3 units/s. Variance rate is 4 squared units/s, so the scale is 2 units/√s. A .02 s increment has mean .06 and variance .08. Check for autocorrelation or a failure of variance to double at twice the duration.',
    'Use mean .02 and SD .15 per step. Forty independent steps give mean .8 and variance .9 as before. Within-step crossing and the distribution of first passage times can change.'
  ],
  mixture:[
    'Coaching lowers success because .65 is below .68.',
    'Coached success is .8(.60)+.2(.85)=.65. Control success is .3(.40)+.7(.80)=.68. Equal weighting of strata gives .725 versus .60. Use this target if the intended clinic is evenly split. Effects require additional assumptions about allocation and confounding.',
    'A raw gap of zero implies 8 + 40(pT − pC) = 0. The trained high share must be .20 lower, which would give an impossible −.10 if controls were only .10 high.'
  ],
  edges:[
    'Update A, then use the new A in C during the same round.',
    'Every node reads the previous vector. The next two vectors are (6,0,10) and (3.6,10,6). The two-step self weight of A is .36. The longer path through C and B has yet to return.',
    'Keep A at one. Have B copy A and C copy B. D can copy itself or copy C. In both models the first two vectors are (1,1,0,0) then (1,1,1,0). The source of D is hidden while C and D have identical histories as inputs. Round three separates them.'
  ],
  constituent:[
    'Calling every fish a noun means word order cannot matter.',
    'Add V → fish. The middle fish can now be the verb, yielding the left and right groupings. The middle birds cannot be a verb. Selectional restrictions or an annotation guideline can exclude a syntactically legal analysis.',
    'Add N → T N and T → song. A single song cannot derive N. The initial compound has one derivation and the clause has the two P versus Q groupings. This rule also predicts novel compounds, which should be checked.'
  ],
  valuation:[
    'Use the prior rare fraction .25 even though the seal is known.',
    'The posterior is 12/30 = .4. Expected money is 32.4 versus 16. Expected square-root utility is 3.6 versus 4. The strict cycle violates transitivity for fixed alternatives.',
    'The open interval is (9/49, 3/7). Among 100 cases with ten successes let the clue occur for six successes and 14 failures. It moves .10 to .30. One choice can reflect beliefs as well as curvature and many utilities have the same ordering.'
  ],
  columns:[
    'The errors cancel because their bounds agree.',
    'Differencing yields a worst-case y error .06/ε, so choose ε ≥ .24. Opposite errors attain the bound. For x the bound is .03 + .06/ε, needing ε ≥ .06/.22. The minimal choice for y is insufficient.',
    'The difference bound is .03/.5 = .06, worse than the direct .04. Identical additive errors cancel, making the difference exact under the measurement model.'
  ],
  reconstruct:[
    'The seventh day error is unbiased even if it selected the better rule.',
    'The line falls .05 per day and predicts .20 on day seven. Persistence predicts .40. Absolute errors are .08 and .12. Using this observation for rule selection requires another untouched evaluation.',
    'Fit on early sessions and test one-month observations on later blocks from the same people. Treat repeat sessions as clustered and use independent people for a population claim. Separately hold out complete people, with preprocessing refit without them. Use people as uncertainty units, and test both restrictions jointly before claiming both kinds of transfer.'
  ],
  habituate:[
    'The two returners average 3.5 seconds, so every child improved.',
    'The original total was six. With seven observed at follow-up, a missing value at or below −1 erases the mean gain. Include an age-matched group without the earlier exposure and randomize equivalent stimuli where possible.',
    'A stable two-second response could produce a three-second head-turn reading if that instrument adds one second. Measure both methods at both ages on overlapping children, balance order and examine age-by-method changes.'
  ]
};
