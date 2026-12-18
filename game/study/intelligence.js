(() => {
  const teach=Foundations.course('computation','Computational intelligence','Build a representation, trace an update and compare policies. Ask which parts of intelligent behavior an algorithm actually explains.');
  teach({key:'features',name:'What can one boundary express?',stage:'Representation and geometry',lab:'xor',code:'layers',refs:'networkguide mit',
    objective:'Use a weighted sum to classify inputs and prove why exclusive OR defeats a single linear threshold.',
    hook:'An indicator should turn on if exactly one of two switches is on. Can you solve this with a single straight dividing line?',
    predict:'Plot the four binary inputs. Which two corners must be on the same side?',
    ideas:[
      ['Represent an input','A feature vector lists measurements in a fixed order. For two binary inputs x and y, a threshold unit computes a weighted sum plus bias and outputs 1 when the score is at least zero. The equation for score zero defines a straight line unless both weights vanish. The bias moves the line. Its sign and the rule at equality matter.'],
      ['What a bias buys','A bit is a value of 0 or 1. Read x and y as the presence of two cues. The output for exclusive OR is 1 if exactly one cue appears. For w₁ = w₂ = 1 and bias b = −.5 the scores for 00, 01, 10 and 11 are −.5, .5, .5 and 1.5. Thresholding gives 0, 1, 1, 1. Decreasing the bias below −2 fixes the last case but loses both middle cases. Does choosing unequal weights rescue all four? A proof must rule out every pair of weights, including negative ones.'],
      ['Prove a limitation','For exclusive OR the origin is negative, so b is negative. Both singletons are positive, so w₁ and w₂ must each be at least −b. The combined score w₁ + w₂ + b must therefore be at least −b, a positive number. Yet (1,1) must be negative. No amount of training can fix this contradiction within the specified class.'],
      ['Change the representation','Construct a unit for at least one active input and another for fewer than two. Only singleton inputs turn both units on. A final AND reads their outputs. This solution specifies a network by hand. A learning procedure would have to find suitable representations or weights.'],
      ['Trace the hidden code','The step operation below returns 1 for a nonnegative score and 0 otherwise. For 00 the two hidden bits are 0 and 1. For 11 they are 1 and 0. For either singleton both are 1. In the final layer subtracting 1.5 from their sum demands that both be active. List all four final scores before testing. The intermediate representation makes the classes separable by a single boundary in that new space.'],
      ['A different route to the same outputs','A table with four entries can memorize the same rule. So can a linear readout supplied with a third feature xy, using x+y−2xy−.5 as its score. Multiplying inputs has moved the difficulty into feature construction. Agreement on the four labels cannot identify which operations a brain implements. Ask what each account commits to when a cue is uncertain. A lookup table restricted to binary inputs needs an additional rule before that test can distinguish it.']],
    formula:'h₁ = step(x+y−.5), h₂ = step(1.5−x−y), output = step(h₁+h₂−1.5).',
    challenge:'Change the weights and bias of the single unit to maximize correct rows. Inspect the two hidden units on the row you miss. Implement the network and test every binary input.',
    takeaway:'A nonlinear transformation changes which problems are linearly separable. More affine layers without a nonlinear operation still form an affine map.',
    status:'This is a representational proof about four inputs. It does not imply a human learner uses these hidden units.',
    write:'Give the contradiction in your own words. Supply a different feature that makes the four points separable and state its computational cost.',
    rubric:'Use all four constraints including equality at zero. Distinguish computing a feature from simply assuming it is supplied.',
    term:['Linear separability','A single affine boundary can separate the labeled examples.','Can a stack of affine maps alone solve XOR?'],
    bridge:['symbols','Choose what a unit stands for and explain what the readout can access.'],
    tasks:[['Weights 2 and −1, input (1,1), bias −.5. Find the score.',.5,'2 − 1 − .5.'],['How many of the four XOR inputs have target 1?',2,'Only the singletons.'],['A threshold unit has five input weights and a bias. How many trainable scalar parameters?',6,'One per input plus one.']],
    probe:(x,b)=>['A '+(b?'classifier':'unit')+' has '+x+' weights all equal to 2, inputs all 1, bias −1. Score?',2*x-1,2*x,'Do not drop the bias.','Sum twice the number of features then subtract one.']
  });
  teach({key:'optimize',name:'Learning from an error signal',stage:'Optimization',lab:'replay',code:'train',refs:'networkguide systems mit',
    objective:'Derive a gradient step, implement repeated examples and diagnose a mismatch between training performance and generalization.',
    hook:'A predictor fits the most recent observation perfectly and immediately forgets the previous one. Is this a programming error?',
    predict:'For alternating targets, which learning rate gives a more stable prediction? Which responds fastest after a permanent change?',
    ideas:[
      ['Define a loss','A prediction w is compared with target y by half the squared error. The factor one half cancels a two when differentiating. The slope is w−y. If the prediction is too high the slope is positive, so subtracting a positive multiple of the slope reduces w. A learning rate sets the step size.'],
      ['Unroll the recurrence','Start at zero, use rate .5 and show targets 1, 1, 0. Predictions after updates are .5, .75 and .375. Reversing the order gives 0, .5 and .75. The same training set yields a different endpoint because recent examples receive greater weight. A batch loss over the entire set is instead minimized at its mean, two thirds.'],
      ['Build a comparison','Select the learning rate using training or validation examples. Reserve a test sequence generated under a declared process. If the environment changes, recent observations might be more informative. In a stationary task the same responsiveness may amplify noise. Distinguish error before an update from error measured on the answer the model just saw.']],
    formula:'L = (w−y)²/2. Gradient dL/dw = w−y. Update w ← w − η(w−y).',
    derive:[['Perturb the prediction','Expand (w+h−y)² − (w−y)².','The difference is 2h(w−y)+h².'],['Form the difference quotient','Divide the change in half-squared loss by h.','The quotient is w−y+h/2. Its limit is w−y.'],['Step downhill','At w=.2, y=1 and η=.25, what is the new weight?','The gradient is −.8. Subtract a quarter of it to obtain .4.']],
    challenge:'Compare a high and low rate with the same reversal. Then implement the assignment in Code. Reverse training order and evaluate the same untouched test list.',
    takeaway:'A good optimizer still needs a justified objective, a representation expressive enough for the task and an appropriate test distribution.',
    status:'This scalar model illustrates stochastic gradient descent on a simple convex loss. Deep networks introduce interactions and nonconvexity absent here.',
    write:'Report pre-update and held-out error for two rates. State how you selected the split and when a different split would reverse your preference.',
    rubric:'Provide exact sequences, initialization, update order and loss definition. Avoid choosing a preferred rate on the final test.',
    term:['Gradient descent','An iterative procedure that moves parameters opposite the gradient to reduce loss for sufficiently small steps.','Which sign moves downhill for a small step?'],
    bridge:['fit','Compare sequential updates with fitting a fixed training set by squared error.'],
    tasks:[['Prediction .8, target .2. Derivative of half squared error?',.6,'Subtract target from prediction.'],['Start at .2 with gradient −.4. Rate .5. New weight?',.4,'Subtract half the gradient.'],['Constant prediction minimizing squared loss on targets 1, 0, 1, 1?',.75,'The mean sets total derivative to zero.']],
    probe:(x,b)=>['A '+(b?'parameter':'weight')+' starts at '+x+'. Gradient 4, rate .25. Next value?',x-1,x+1,'Descent subtracts the gradient step.','Subtract .25 × 4.']
  });
  teach({key:'explore',name:'Learning which actions to try',stage:'Reinforcement learning',lab:'policy',code:'bandit',refs:'rl design',
    objective:'Implement an exploratory policy and separate reward estimation from the information obtained by choosing actions.',
    hook:'One arm has delivered a reward. The other has never been tried. Why might it be rational to try it?',
    predict:'When the first option is worse, what happens to a purely greedy learner initialized with two equal values and a deterministic tie rule?',
    ideas:[
      ['Feedback depends on action','In a two-armed bandit each choice reveals only the reward of the selected action. Treat each arm as a distribution with an unknown mean. Exploitation selects the current best estimate. Exploration can reveal a better option at the cost of occasionally selecting a worse one. This tradeoff depends on the number of opportunities remaining.'],
      ['Make a policy explicit','An ε-greedy policy chooses uniformly at random with probability ε and takes its preferred option otherwise. If ε is .2 the preferred arm is selected with probability .8 + .1 = .9. The other arm is chosen .1 of the time. With a tie favoring A and nonnegative rewards, pure greed starting at zero never selects B in this implementation.'],
      ['Estimate and evaluate','After a reward r move the chosen estimate toward r. A constant step size emphasizes recent rewards. The sample average instead uses one divided by the visit count. For known simulated reward probabilities .35 and .65, each choice of A costs .30 in expected reward relative to always selecting B. Realized regret can fluctuate because reward draws are random.']],
    formula:'Q(a) ← Q(a) + α[r − Q(a)]. Expected shortfall for a known pair = Σ(maximum mean − chosen mean).',
    challenge:'Keep probabilities and seed fixed. Compare 0%, 10% and 100% exploration across at least five seeds. Code a visit-count learner and compare under the same histories.',
    takeaway:'Estimating the unchosen alternative requires additional assumptions or deliberate exploration. The outcome of one seed is weak evidence about a policy.',
    status:'Stationary bandits omit state transitions and credit assignment over long sequences. Similarity to a behavioral learning curve does not identify a biological learning rule.',
    write:'Design a preregistered comparison with a horizon, seed list and uncertainty summary. Explain why applying a new policy to a fixed log of chosen rewards can be invalid.',
    rubric:'Report action counts alongside rewards. State tie behavior and which missing alternative outcomes prevent a counterfactual replay.',
    term:['Exploration','Sampling an action partly to gain information about uncertain outcomes.','How does the time remaining affect its value?'],
    bridge:['plasticity','Compare an error update with full feedback to an update only after a chosen action.'],
    tasks:[['ε = .3 with two actions. Probability of selecting the nonpreferred action?',.15,'Uniform exploration selects it half the time.'],['Q = .6, reward 0, α = .1. Updated Q?',.54,'Keep 90% of the old estimate.'],['Options have means .8 and .5. Find expected shortfall from choosing the worse one 20 times.',6,'20 × .3.']],
    probe:(x,b)=>['With uniform exploration among two '+(b?'routes':'actions')+' on '+x+'% of trials, probability of the nonpreferred choice?',x/200,x/100,'Random exploration sometimes repeats the favorite.','Halve the exploration fraction.']
  });
})();
