// Original teaching examples. No user data, network calls or dependencies.
Object.assign(globalThis.Advanced ||= {}, {
  strategy: {
    title:'What does winning tell a bidder?',
    needs:['rates','inverse','valuation','integral'],
    stages:[
      {
        title:'Build a strategy for a hidden type',
        teach:'In these invented cases two bidders privately learn their own values for a single object. Bids are simultaneous. In a first-price auction, the winner pays their own bid. Losing pays zero. Split ties by a fair coin. For a risk-neutral bidder, expected payoff equals the chance of winning times the surplus (value minus price), provided the value is fixed. A strategy specifies a bid for each possible private value, called a type. A Bayesian Nash equilibrium requires every type with positive probability to prefer its own prescription, allowing ties, given beliefs and the other strategy. Optimizing against one proposed rival alone is only a best-response check.',
        example:'A rival bids 1 or 3 with equal probabilities. For a value of 5, a bid of 2 beats only 1, so expected payoff is .5 × (5−2) = 1.5. Bidding 3 wins outright half the time and ties half the time, giving .75 × 2 = 1.5. Bidding 4 wins for certain but earns only 1. Randomization between tied best responses is possible.',
        problem:'In another first-price auction your value is 8 credits. A rival bids 1 with probability .2 and 4 otherwise. Choose among whole bids from 0 to 8. Give the bid maximizing expected payoff under a fair tie break.',
        answer:5, unit:'credits bid',
        hint:'Partition the bid range at the rival’s two amounts. For each interval with the same winning probability, compare its cheapest bid with the tie bids.',
        solution:'Bids 0,1,2,3,4,5,6,7,8 give expected payoffs 0, .7, 1.2, 1, 2.4, 3, 2, 1, 0. In particular, at 4 you win with probability .2 + .8/2. Winning for certain is worth the smallest increase above 4.'
      },
      {
        title:'Check every deviation',
        teach:'Consider two independent private values uniformly distributed from 0 to 20 credits, with any nonnegative real bid allowed. The rule “bid half your value” would make your rival’s bid uniform from 0 to 10. For a bid b in that interval, the win probability is b/10 and ties have probability zero. For your value v the payoff b(v−b)/10 equals v²/40 − (b−v/2)²/10 by completing a square. Every deviation in the interval weakly reduces payoff. A bid above 10 wins no more often than 10 but pays more. This verifies a symmetric equilibrium under the stated assumptions.',
        example:'With value 12 the prescribed bid gives a .6 chance of winning with surplus 6. A truthful bid of 12 yields zero surplus despite certain victory. Against a rival bidding zero regardless of type, an arbitrarily small positive bid wins instead. Half-value bidding depends on how the rival behaves.',
        problem:'The model stays fixed. A type with value 14 bids 9. How much expected payoff does this sacrifice relative to a best response?',
        answer:.4, unit:'credits lost in expectation',
        hint:'Compute the payoff at both bids, including the chance of losing. Compare with the square term in the derivation.',
        solution:'At 7 the payoff is .7 × 7 = 4.9. At 9 the payoff is .9 × 5 = 4.5. The gap is .4. A single win cannot measure this difference.'
      },
      {
        title:'Change the payment rule',
        teach:'In a second-price auction the highest bidder wins but pays the highest rival bid, subject to a minimum called a reserve. A bid below the reserve is ineligible. Let m be the larger of the reserve and the rival bid. A private value v above m makes winning valuable. Below m, winning would lose money. At equality either outcome gives zero. Bidding v therefore achieves the best attainable payoff for every rival bid under these rules. Truthful bidding is weakly dominant. The reserve may prevent a trade that would have created value. Without a reserve, consider two independent uniform values on [0,L]. Under the half-value rule the first-price revenue is half the larger draw. The average larger draw is 2L/3 because its cumulative probability at x is (x/L)² and integrating 1−(x/L)² gives 2L/3. Under truthful second-price bidding the seller receives the smaller draw. Its mean is also L/3. Ties with positive probability or a changed action set call for a fresh analysis.',
        example:'Two independent uniform values from 0 to 12 bid truthfully with reserve 6. No one qualifies with probability 1/4. Exactly one qualifies with probability 1/2 and pays 6. When both qualify, the lower value sets the price. The expected minimum of two uniform draws on [0,L] is L/3. Indeed the probability both exceed x is (1−x/L)², whose integral from 0 to L gives the mean by summing thin layers of height. Shifting the interval to [6,12] gives expected price 8 in this case. Total expected revenue is .5 × 6 + .25 × 8 = 5.',
        problem:'Keep the two independent uniform private values on [0,12] and truthful bids. Reduce the reserve to 4. Find the expected revenue per auction, including auctions with no sale.',
        answer:128/27, unit:'credits per auction',
        hint:'Each bidder qualifies with probability 2/3. Separate no sale, exactly one eligible bidder and both eligible. Shift both conditional values down by 4 before finding the mean minimum.',
        solution:'The three probabilities are 1/9, 4/9 and 4/9. The corresponding mean prices are 0, 4 and 4+8/3. Their weighted mean is 128/27, about 4.741. Dividing by the sale rate would answer a different question.'
      },
      {
        title:'Condition on success',
        teach:'Now the object has an unknown common value, either 12 or 0, equally likely. Each bidder receives a private high or low signal. The signal matches the true state with probability .75. Signals are independent given the state. Each state has the same accuracy. Given your high signal alone, the high state has probability .75. But a win may reveal that the rival received a low signal. This selection effect is the source of a winner’s curse when a bidder pays as if the win carried no extra information.',
        example:'Suppose your chosen bid beats the rival only after a low rival signal and never ties. The high-state likelihood of your high and their low is .75 × .25. The low-state likelihood is .25 × .75. Equal likelihoods and equal priors imply posterior .5. Expected value on winning falls to 6. Paying 8 would produce an expected loss of 2 conditional on winning.',
        problem:'In this common-value model, a high bidder instead wins against a low signal and wins half of high-high ties. Given your high signal and victory, what is the expected value of the object before paying?',
        answer:90/11, unit:'credits',
        hint:'For each state compute the chance of a low rival signal plus half the chance of a high rival signal. Weight those chances by your posterior before seeing the win.',
        solution:'Winning probabilities in the high and low states are .625 and .875. The posterior is (.75 × .625)/(.75 × .625 + .25 × .875) = 15/22. Multiply by 12 to get 90/11. This evaluates a specified bidding pattern. Verifying an equilibrium would require checking deviations by every type.'
      }
    ],
    project:'Implement an exact auction solver in the scientific notebook. Two independent private values are 2 or 4, each equally likely. A type v may bid any integer from 0 through v. Highest bid wins, fair ties. Enumerate pure strategies as pairs of bids. For each candidate symmetric first-price strategy, compare every feasible deviation conditional on each type. Report every symmetric equilibrium or a certificate of nonexistence. Compute revenue and the expected value received by the winner. Retain the same values and ties but switch to truthful second-price bidding. Explain why any revenue difference need not contradict the continuous case. Repeat after making value 4 occur with probability .75 and disclose any changed incentive.',
    rubric:'Require code, conditional payoff tables, frequency-weighted outcomes and a distinction between seller revenue and total value. Under equal probabilities the strategy (1,2) gives type 2 payoff .25 and type 4 payoff 1.5. Compare all deviations, including ties at zero. With equal probabilities all symmetric equilibria are (0,2), (1,2), (2,2) and (2,3). At .75 also allow (1,3). Pooling at 2 assigns randomly and loses value in mixed pairs. The second-price expected revenue equals the expected minimum, 2 + 2p² for high-value probability p. Do not infer actual human behavior from this exercise.',
    defense:'A rival receives a signal about the resale value of a sealed lot. High and low values are 20 and 0 with equal prior. Both bidders have conditionally independent signals given the state, with accuracy .8 in each state. You see high. The rival bids 6 on low and 15 on high. In a first-price auction compare bids 0, 7, 15 and 16 with fair ties. Supply a probability tree and argue whether the private-value truthfulness proof would apply after changing to a second-price auction.',
    standard:'After seeing high, the rival is low with probability .32 and the conditional value in that branch is 10. Expected payoffs of 0,7,15,16 are 0, .96, −.30 and 0 respectively. For 15 the expected gross value including the chance of loss is 9.6 against a payment of .66 × 15 = 9.9. Require the conditional branch calculation and an explanation of how the rival bid conveys information about one’s own value.',
    sources:[
      ['Easley and Kleinberg · Networks, Crowds, and Markets, chapter 9','https://www.cs.cornell.edu/home/kleinber/networks-book/networks-book-ch09.pdf','Before §§9.4–9.7, identify which bid sets each price. Afterward rescale the two-bidder derivation to another interval and check off-support deviations.'],
      ['Ben Polak · Yale ECON 159 lecture 24','https://oyc.yale.edu/economics/econ-159/lecture-24','Before the jar auction, predict what the winning estimate reveals. Read the transcript on private and common values and identify the conditioning event.'],
      ['OpenSpiel · First-price sealed-bid auction','https://github.com/google-deepmind/open_spiel/blob/master/open_spiel/games/first_sealed_auction/first_sealed_auction.cc','Read LegalActions, Returns and ChanceOutcomes. Compare tie probabilities and the upper allowed bid with the notebook rules. State why the two action sets differ.']
    ]
  },
  computing: {
    title:'When can a neural score guide a decision?',
    needs:['rates','bayes','slices','shrink'],
    stages:[
      {
        title:'Audit a probability forecast',
        teach:'A neural classifier flags likely faults. All examples here are invented. If four out of five cases with score .8 really are faults, that group is empirically calibrated. A single hit cannot establish this. For labels y equal to 0 or 1 and forecasts p, the binary Brier loss averages (p−y)². Within a group sharing p, write q for its positive fraction. Then p−y = (p−q) + (q−y). On squaring and averaging the cross term vanishes because q is the mean label. The result is (p−q)² + q(1−q). The first part is squared calibration error. The second reflects uncertainty within the group. A model that gives everyone the base rate can have zero sample calibration error yet fail to separate cases.',
        example:'Ten items share score .7. Exactly six fail. The Brier loss is (6 × .09 + 4 × .49)/10 = .25. This is .01 calibration error plus .24 within-group uncertainty. Evaluating a replacement score of .6 on these very items would exaggerate evidence for the correction.',
        problem:'One evaluation batch has 10 scores of .9 with 8 faults and 30 scores of .2 with 6 faults. Compute the overall binary Brier loss, counting each item once.',
        answer:.1625,unit:'mean squared loss',
        hint:'For the first group the observed fraction is .8. Average the two group losses with weights proportional to their sizes.',
        solution:'The group losses are .01 + .16 = .17 and 0 + .16 = .16. The total loss is (10 × .17 + 30 × .16)/40 = .1625. The overall squared calibration component alone is .0025. This decomposition used exact score groups. Binning different scores together can conceal errors.'
      },
      {
        title:'Recalibrate a frozen network',
        teach:'A binary neural classifier can output a logit z, the natural logarithm of predicted odds p/(1−p). Exponentiating gives odds exp(z), then probability exp(z)/(1+exp(z)). Temperature scaling divides z by a fitted positive number T. At T greater than one, probabilities move toward .5 because the odds become their T-th root. Order and the sign of z survive. A .5 decision rule therefore stays fixed, with the same tie convention. Accuracy under that rule cannot tell you if the confidence improved. Fit T on a calibration set separate from network fitting, then evaluate on fresh cases.',
        example:'A score of .9 has odds 9. Taking T = 2 yields odds 3 and probability .75. For four new cases with three positives, loss drops from .21 to .1875 even though every predicted class stays positive. If all four were positive, loss would rise from .01 to .0625.',
        problem:'A separate calibration batch has 10 identical logits equal to ln(16) and eight faults. Which positive temperature minimizes the batch Brier loss? Give the temperature itself.',
        answer:2,unit:'temperature',
        hint:'Which probability would make the group calibration term zero? Convert that target to odds and compare powers.',
        solution:'The optimal probability is .8, giving odds 4. Solve 16^(1/T) = 4 to get T = 2. This single-group fit is possible because the target lies strictly between .5 and 1. A shared temperature cannot in general force multiple groups to their observed fractions.'
      },
      {
        title:'Transport a decision to another site',
        teach:'Suppose a calibrated score estimates fault probability at one site. Under pure prior shift, the distribution of scores given each class is identical across sites. Bayes gives posterior odds = likelihood ratio × prior odds. Divide the old posterior odds by the old prior odds to recover the likelihood ratio, then multiply by the new prior odds. This transport requires evidence about both the new prevalence and class-conditional stability. If a false alarm costs A and missing a fault costs M, correct actions costing zero, compare A(1−p) with Mp. Alert whenever p exceeds A/(A+M). At equality either action minimizes expected cost.',
        example:'A .75 score where prevalence is .5 implies likelihood ratio 3. At a site with prevalence .1 the transported odds are 3/9, so the probability is .25. When a miss costs five times an alarm, the threshold is 1/6. Alerting can make sense even for a fault less likely than a working item.',
        problem:'A source score of .8 is calibrated where prevalence is .2. Under pure prior shift, target prevalence is 1/17. A false alarm costs 3 credits and a miss costs 7. Find the expected savings per item with this score from alerting compared with staying silent.',
        answer:2,unit:'credits per item',
        hint:'A prevalence of .2 gives prior odds 1/4. Recover the evidence from the score before changing the prior.',
        solution:'The likelihood ratio is 4/(1/4) = 16. Target odds are 16 × (1/16) = 1, hence p = .5. Silence costs 3.5 in expectation and an alert costs 1.5. The difference is 2. A sensor change affecting false alarms at a given threshold could invalidate this calculation.'
      },
      {
        title:'Distinguish selection from testing',
        teach:'Choosing the best architecture, seed, temperature or threshold after looking at test outcomes turns that set into a selection set. The winning score contains both performance and a favorable fluctuation. Keep whole deployment units such as machines together across splits. In nested evaluation, split into outer training and test machines. Perform all selection using only the outer training machines with internal splits, then score the frozen procedure once on that outer test fold. Repeat over outer folds. Their training sets overlap, so treating the fold scores as independent replicates understates some sources of uncertainty.',
        example:'A system guesses two fixed labels by independent fair coins. Its probability of a perfect score is 1/4. For two independent systems the probability that at least one appears perfect is 1−(3/4)² = 7/16. If both systems always give identical predictions, this probability is only 1/4. Real network checkpoints often share errors.',
        problem:'Three systems each predict four fixed binary labels by independent fair coins, independently across systems. You report the most accurate system. What is the probability of reporting perfect accuracy?',
        answer:721/4096,unit:'probability from 0 to 1',
        hint:'Compute the chance a given system fails to be perfect. Multiply across systems and take the complement.',
        solution:'A perfect system occurs with probability 1/16 per draw. At least one is perfect with probability 1−(15/16)³ = 721/4096, about .176. For fresh independent guesses the expected accuracy of the selected system remains .5.'
      }
    ],
    project:'Build an offline evaluation notebook for a frozen neural fault detector. Invented counts below list faults/total at logits −ln(9) and +ln(9), in that order. Each machine contributes one item. Distinct factory batches are calibration C (5/20, 15/20) and sealed evaluation E (2/20, 12/20). Compare temperatures 1 and 2 using binary Brier loss on C. Freeze one and decide whether to alert on equality at a threshold chosen for false alarm cost 1 and miss cost 3. State your tie rule before using E. Then report calibration components, accuracy at .5 and cost per machine on E for the frozen model, raw model and a constant forecast from C. Show what changes if the tie rule flips. Discuss a next study with sites as the unit of generalization and specify what would refute pure prior shift.',
    rubric:'Require reproducible group-weighted code, recorded tie rule and separate metrics. On C choose T = 2 with loss .1875 versus .21. On E the transformed probabilities .25 and .75 each exceed the observed rate by .15. Loss is .1875 versus .21 raw and .25 constant. At .5 both neural rules are 30/40 correct. For T = 2, alerting at .25 gives cost 26/40 versus 14/40 when silent at equality. That contrast is retrospective. A new independent study must test any changed rule. Compare score distributions within each class across sites and discuss sampling variability.',
    defense:'A rescue sensor sends a high score for exactly half the items in each of two factories. It reports .8 for high and .2 for low. Factory A has 10 high items with 10 faults and 10 low with 4 faults. Factory B has 10 high with 6 faults and 10 low with no faults. Compare pooled and local calibration, binary Brier loss and observed cost for alerts based on reported scores above .3 with alarms costing 3 when false and misses costing 7. Can a shared temperature calibrate both factories? Describe one prospective evaluation to guide a change.',
    standard:'Pooled rates equal .8 and .2. Each local group misses by .2 in absolute probability. Brier loss is .16 both pooled and in each factory, masking the difference in calibration components. A incurs 28/20 from misses and B incurs 12/20 from false alarms. Alerting on the low group in A would have saved 10 total in this sample. Identical logits cannot map to different local rates under one deterministic transform. Require distinction between empirical rates and population probabilities, explicit cost sums and fresh validation after any selection.',
    sources:[
      ['Guo et al. · On Calibration of Modern Neural Networks (2017)','https://proceedings.mlr.press/v70/guo17a.html','Before reading, predict which decisions survive temperature scaling. Locate the datasets discussed and give a reason the result might differ for a fault detector.'],
      ['scikit-learn · Probability calibration','https://scikit-learn.org/stable/modules/calibration.html','Sketch the reliability diagram from the factory counts. Read §1.16.1, then explain why a lower Brier loss alone cannot certify better calibration.'],
      ['scikit-learn · Tuning the decision threshold','https://scikit-learn.org/stable/modules/classification_threshold.html','Choose a decision rule before reading §3.3. Which split would you use for empirical threshold tuning and why?'],
      ['Cawley and Talbot · Model selection and selection bias (2010)','https://jmlr.org/papers/v11/cawley10a.html','Before reading, list each use of a label in your notebook. Explain how selecting a low estimated loss can itself overfit and redraw your evaluation split.']
    ]
  }
});
