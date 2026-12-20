// Cross-list by ID. These are subject pathways, not departmental degrees.
(() => {
  const schools={
    cognition:{
      title:'Cognitive Science', courses:'intro signal neuro language mind culture psych computation',
      question:'Can two observers agree for different reasons?',
      lesson:'Who hears the bell?',
      concept:'A hit is a “yes” when a signal was present. A false alarm is a “yes” when it was absent. If a detector simply said yes more often, both rates could rise. Evidence quality and response policy are different explanations. An independent reference supplies the truth labels. Without them, agreement between detectors alone does not establish accuracy.',
      worked:'Ten of 100 clips contain a bell. The listener flags eight bells and nine other clips. Detection is 8/10 while only 8/17 alarms are genuine. To derive the latter fraction, partition the alarms by true state. Multiply each conditional rate by the size of its group and divide the genuine alarms by their sum. Sampling variability can move either estimate substantially.',
      controls:[['Bells per 100 clips',0,100,10],['Detection (%)',0,100,80],['False alarms on quiet clips (%)',0,100,10]],
      predict:'Halve the bell prevalence at fixed conditional rates. What fraction of alarms will be genuine?',
      calculate:([n,h,f])=>{
        const hits=n*h/100, falseAlarms=(100-n)*f/100;
        return {'Expected hits':hits,'Expected false alarms':falseAlarms,'Genuine fraction of alarms':hits+falseAlarms?hits/(hits+falseAlarms):'Undefined without alarms'};
      },
      limit:'Expected counts can be fractional. Changing prevalence can also change a person’s strategy. This model freezes it.',
      task:'For six of 40 signal trials the archive lost a recorded binary reply. These losses differ from observer timeouts. Of the rest, 24 were detected. Bound eventual detection, contrast it with detection among recorded trials, and design a test of the criterion explanation.',
      key:'24/40 to 30/40 if every missing response could go either way, versus 24/34 among recorded trials. Match stimuli and randomize payoff instructions. Track omissions and both conditional rates. An increase in both is consistent with a lower threshold but cannot establish it alone.',
      source:['David Heeger · Signal Detection Theory','https://www.cns.nyu.edu/~david/handouts/sdt/sdt.html','Inspect the figures on criterion placement. Trace which shaded areas change while the distributions stay fixed.'],
      gap:'Compare rival cognitive mechanisms across languages, observers and recording methods with independent data.'
    },
    psychology:{
      title:'Psychology', courses:'psych memory estimation decisions origins',
      question:'Did practice improve recall or change who finished?',
      lesson:'The missing participants',
      concept:'Random assignment makes groups comparable in expectation at entry. Conditioning on a later event, such as finishing a difficult test, can remove that protection. Define recall as retrieving a target without options. Recognition instead asks whether a presented item was studied. A person who recognizes a target may still be unable to retrieve it unaided.',
      worked:'Randomly assign 100 people per arm. All controls finish and 60 recall the target. Of 80 practice finishers, 56 recall it. The observed 70% exceeds 60%. But in the assigned practice arm between 56 and 76 could recall, depending on the 20 unknown outcomes. The change ranges from −4 to +16 percentage points.',
      controls:[['Practice finishers per 100',1,100,80],['Recall among finishers (%)',0,100,70],['Control recall with full follow-up (%)',0,100,60]],
      predict:'Increase follow-up at fixed expected recall among finishers. When must the difference be positive?',
      calculate:([n,r,c])=>({'Complete-case difference (points)':r-c,'Lower difference (points)':n*r/100-c,'Upper difference (points)':n*r/100+100-n-c}),
      limit:'The panel uses expected proportions. Bounds describe missing outcomes, not sampling error. No diagnostic or treatment inference follows.',
      task:'A second cohort has 45 successes in 50 assigned practice learners with three untested. Controls have 40 successes and four untested out of 50. Can missingness alone reverse the sample ordering? Plan a delayed replication with novel material.',
      key:'The worst practice result is 45/50. The best control result is 44/50. The ordering survives, but sampling uncertainty remains. Randomize, counterbalance lists, match exposure, record attrition by arm and test free recall separately from recognition.',
      source:['Harvard Psychology · concentration requirements','https://undergrad.psychology.fas.harvard.edu/requirements','Locate statistics, methods and laboratory work. Explain which skills the attrition audit exercises and which require supervised research.'],
      gap:'Add developmental, social, personality, clinical and measurement sequences, reliability studies and supervised research.'
    },
    economics:{
      title:'Microeconomics',courses:'calculuslab choice estimation',
      question:'Who bears a tax if the seller sends the payment?',
      lesson:'A market for repair hours',
      concept:'Rank buyers by willingness to pay and sellers by opportunity cost. Suppose the marginal buyer pays up to A − Q dollars and the marginal seller needs C + Q, for Q divisible hours per day. Competition equates the buyer price less tax T to the seller price. Solve A − Q = C + Q + T, then impose Q ≥ 0. This describes price takers with no rationing or other spillovers.',
      worked:'With A = 30 and C = 6, trade is 12 hours without tax. A tax of 4 cuts trade to 10. Buyers pay 20 instead of 18 and sellers receive 16 instead of 18. Each side loses two per traded hour because the slopes match. Consumer surplus is the triangle 10 × (30 − 20)/2 = 50. Producer surplus is 50 too. Revenue of 40 is a transfer. Relative to 144 without tax, four dollars of gains disappear.',
      controls:[['Demand intercept A ($)',0,80,30],['Cost intercept C ($)',0,60,6],['Tax per hour T ($)',0,50,4]],
      predict:'Double T. Does lost surplus double? Test a tax that stops trade.',
      calculate:([a,c,t])=>{
        const q=Math.max(0,(a-c-t)/2), efficient=Math.max(0,(a-c)/2), gains=q*q+t*q;
        return {'Hours traded':q,'Buyer price ($)':q?a-q:'No trade','Seller price ($)':q?c+q:'No trade','Buyer surplus ($)':q*q/2,'Seller surplus ($)':q*q/2,'Revenue ($)':q*t,'Lost gains ($)':efficient**2-gains};
      },
      limit:'At zero volume the two intercepts need not coincide. There is no observed transaction price. Counting revenue as social value assumes costless collection and equal weights.',
      task:'Change supply to 6 + 3Q. With demand 30 − Q, compute prices before and after a tax of 8. Derive incidence from slopes and assess whether a pollution cost of 8 per hour changes the welfare verdict.',
      key:'Quantity falls from 6 to 4. The old price is 24. Buyers pay 26 and sellers receive 18. Each extra tax dollar reduces Q by 1/4 so buyers bear 1/4. Buyer and seller surplus together fall from 72 to 32. Tax revenue rises by 32, leaving 8 in lost gains before harm. Avoiding two hours saves 16 in pollution harm, a net gain of 8 under the stipulated weights.',
      source:['MIT 14.01 · Jonathan Gruber, Fall 2023','https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/pages/syllabus/','Check the calculus preparation and problem-set expectations. Find a market exercise through Problem Sets and change the slope before comparing solutions.'],
      gap:'Develop consumer duality, firm behavior, market power, information, welfare theory and empirical identification.'
    },
    strategy:{
      title:'Game Theory and Strategic Decision-Making', courses:'choice collective informationlab',
      question:'When is a promise to cooperate credible?',
      lesson:'Two labs share a dataset',
      concept:'Each lab simultaneously shares or withholds. A cell records the row and column labs’ payoffs in that order. Against a fixed rival action, a best response earns at least as much as the alternative. A pure Nash equilibrium is a cell where neither can gain from switching alone. Equal payoffs allow multiple best responses.',
      worked:'With mutual sharing worth 3 each, a sole withholder earning 5, the sole sharer 0 and mutual withholding worth 1, withholding strictly dominates. Suppose cooperation repeats forever but one deviation triggers mutual withholding forever. With discount δ, staying earns 3/(1−δ). Defecting earns 5 + δ/(1−δ). Staying is optimal if δ ≥ 1/2. Punishment is credible here because withholding is a best response to withholding.',
      controls:[['Share / Share · row',-5,10,3],['Share / Share · column',-5,10,3],['Share / Withhold · row',-5,10,0],['Share / Withhold · column',-5,10,5],['Withhold / Share · row',-5,10,5],['Withhold / Share · column',-5,10,0],['Withhold / Withhold · row',-5,10,1],['Withhold / Withhold · column',-5,10,1],['Discount (%)',0,99,50]],
      predict:'Make cooperation better than exploiting a sharer for both players. Which equilibria appear?',
      calculate:([a,b,c,d,e,f,g,h,k])=>{
        const labels=['Share / Share','Share / Withhold','Withhold / Share','Withhold / Withhold'];
        const rows=[a>=e,c>=g,e>=a,g>=c],cols=[b>=d,d>=b,f>=h,h>=f];
        const list=flags=>labels.filter((_,i)=>flags[i]).join(', ')||'None';
        const den1=b-d-f+h,den2=a-c-e+g;
        const mix=(offset,slope)=>{
          if(!slope)return offset===0?'any probability strictly between 0 and 1':null;
          const value=offset/slope;
          return value>0&&value<1?value.toFixed(3):null;
        };
        const x=mix(h-f,den1),y=mix(g-c,den2),t=k/100;
        return {'Row best-response cells':list(rows),'Column best-response cells':list(cols),'Pure equilibria':list(rows.map((v,i)=>v&&cols[i])),
          'Interior mix · row, column share probabilities':x&&y?x+', '+y:'None',
          'Mutual sharing with permanent punishment':g>=c&&h>=f?100*a>=(100-k)*e+k*g&&100*b>=(100-k)*d+k*h?'Incentives hold':'A deviation pays':'Punishment is not credible',
          'Row value of constant sharing by both':a/(1-t)};
      },
      limit:'For a fully mixed solution let y be the column sharing probability. Equate the row payoffs ay+c(1−y) and ey+g(1−y), with a,c,e,g in reading order. Solve the other player’s equation for x. Repetition assumes common discounting, public actions and no mistakes.',
      task:'A grant funds coordination. Matching on Share gives (4,2), matching on Withhold gives (2,4), mismatches give (0,0). Find all equilibria and contrast a binding first move by the row lab.',
      key:'Both matches are pure equilibria. Row indifference needs 4y = 2(1−y), so y = 1/3. Column indifference needs 2x = 4(1−x), so x = 2/3. With an observed binding choice the second lab matches and the first chooses Share. Explain why an unenforceable announcement differs.',
      source:['Open Yale Courses · Ben Polak, ECON 159, lecture 2','https://oyc.yale.edu/economics/econ-159/lecture-2','Watch the opening or read the transcript. Identify the players and actions, then check whether a dominated action ever appears in the initial equilibria.'],
      gap:'Extend to private information, auctions, repeated interaction with noise, evolutionary models and social choice.'
    },
    communication:{
      title:'Persuasion, Communication and Social Influence',courses:'language psych mind culture',
      question:'How much does “twice as likely” leave out?',
      lesson:'A fair offer to a skeptical reader',
      concept:'A relative change divides a difference by the original rate. An absolute change subtracts the rates. Both can be accurate while inviting different conclusions. A useful message names the group, comparison, time window, uncertainty and choices still open to the listener. Before advocating, reconstruct the strongest objection in language the other side could accept.',
      worked:'A fictional tutoring pilot reports 10 of 200 learners returning after one week without a reminder and 20 of 200 with one. That is a doubling, or five additional returns per hundred learners. Neither establishes that learning improved. If learners volunteered for reminders, motivation could explain the difference.',
      controls:[['Returns without reminder per 200',0,200,10],['Returns with reminder per 200',0,200,20],['Minimum gain the committee asks for (points)',0,40,8]],
      predict:'Hold the absolute gain constant while raising the baseline. What happens to the ratio and to the committee’s decision?',
      calculate:([a,b,m])=>({'Ratio of rates':a?b/a:'Undefined at zero baseline','Difference (points)':(b-a)/2,'Meets the stated gain threshold':b-a>=2*m?'Yes':'No'}),
      limit:'Meeting the threshold does not authorize messaging. Costs, uncertainty, opt-in consent and burden matter. These are constructed counts.',
      task:'A manager asks you to advertise “triple engagement” from 2 versus 6 distinct learners returning within a week per 100 invited. Write an invitation, give the most charitable objection from a privacy advocate and negotiate a revision that preserves refusal. Propose a test of comprehension.',
      key:'State both counts, time and four percentage points of difference. Avoid a causal or learning claim. Offer voluntary enrollment and an easy exit. Represent a real objection, such as unnecessary tracking. Test whether people can recover the baseline and refuse without penalty.',
      source:['CDC · Clear Communication Index user guide','https://www.cdc.gov/ccindex/tool/index.html','Find the guidance on numbers and risk. Audit the invitation once as a writer and again as a reader trying to decline.'],
      gap:'Test comprehension with consent, compare rival influence theories and develop dialogue, rhetoric and conflict-resolution practice.'
    },
    ethics:{
      title:'Ethics and Philosophy',courses:'mind choice culture inferences',
      question:'When does a valid argument still fail to justify a policy?',
      lesson:'Permission and consequences',
      concept:'A valid inference cannot have all true premises and a false conclusion in the same interpretation. Let P mean a use of data is permissible and C mean valid consent was obtained. The claim “permission requires consent” is P → C. It rules out only P true with C false. Whether that premise is defensible is a further ethical question.',
      worked:'From P → C and C one cannot infer P. Imagine genuine consent but an avoidable, severe risk to a third party. With C true and P false, both premises hold yet the conclusion fails. In contrast, P → C and absence of C entail absence of P. Assuming P would force C and contradict the second premise.',
      controls:[['Permission P · 0 false, 1 true',0,1,0],['Consent C · 0 false, 1 true',0,1,1],['Reverse the conditional · 1 yes',0,1,0]],
      predict:'Can you make the conditional and the consent claim true while the permission conclusion is false? Reverse the conditional and try again.',
      calculate:([p,c,r])=>{
        const conditional=r?!c||p:!p||c;
        return {'Conditional tested':r?'C → P':'P → C','Both premises true':conditional&&c?'Yes':'No','Counterexample to the inference':conditional&&c&&!p?'Yes':'No'};
      },
      limit:'This checks one valuation at a time. Enumerate all four to establish validity. A truth table cannot establish the moral premises.',
      task:'A researcher argues that consent suffices to publish a group dataset. Reconstruct the strongest autonomy argument, contrast a duty to others with an aggregate benefit argument and design a counterexample. Propose a narrower principle and a serious objection to it.',
      key:'Distinguish necessity from sufficiency. Give a coherent case with consent and harm to nonparticipants. Explain why either a constraint or an expected consequence matters and whether changing the scale of benefits changes the verdict. Test the new rule against an emergency or a less intrusive alternative.',
      source:['Stanford Encyclopedia of Philosophy · Deontological Ethics','https://plato.stanford.edu/entries/ethics-deontological/','Compare agent-centered and patient-centered accounts. Explain whose reasons enter the revised rule.'],
      gap:'Extend to quantified proofs, historical and contemporary traditions, sustained primary text interpretation and moderated objections.'
    },
    mathematics:{
      title:'Mathematics and Statistics',courses:'calculuslab informationlab vectors estimation neuralmath inferences',
      question:'Can 100 observations carry the information of ten?',
      lesson:'When repeated measurements travel together',
      concept:'For a random variable X the variance is the expected squared distance from its mean. Covariance averages the product of two centered variables. Expanding the square for a sum gives the individual variances plus twice each distinct pair covariance. Assume independent groups, m equally variable observations per group, common within-group correlation ρ and marginal variance one.',
      worked:'There are m variances and m(m−1) ordered cross terms per group. With g groups, divide g[m + m(m−1)ρ] by (gm)² for the mean variance. At g = 10, m = 10 and ρ = 0.5 the variance is .055 instead of .01. Matching variance to 1/n gives an effective sample size of 18.18. This is a comparison of precision, not a new head count.',
      controls:[['Independent groups',1,80,10],['Measurements per group',1,60,10],['Within-group correlation (%)',0,100,50]],
      predict:'Set correlation to 100%. Compare doubling the number of readings with doubling the number of groups.',
      calculate:([g,m,r])=>{
        const d=1+(m-1)*r/100;
        return {'Measurements':g*m,'Variance inflation':d,'Standard error of mean':Math.sqrt(d/(g*m)),'Equivalent independent count':g*m/d};
      },
      limit:'The panel restricts correlation to nonnegative values. Equal group sizes and exchangeable correlations are strong assumptions. Variance alone does not identify an interval’s coverage.',
      task:'Fix a budget of 120. Require equal group sizes. Each group costs 8 to open and each reading costs 1. At correlation .5 compare (g,m) = (10,4), (8,7) and (6,12). Derive the continuous optimum and explain rounding.',
      key:'The variance is (1 + 1/m)/(2g). The three variances are .0625, 1/14 and 13/144. Substituting g = 120/(8+m) gives (9 + m + 8/m)/240, minimized at √8, since m + 8/m ≥ 2√8. Check feasible integer counts and leftover budget explicitly. For m = 3, g = 10 leaves 10 unspent and yields .0667, while m = 2, g = 12 ties .0625.',
      source:['Berkeley · Cognitive Science degree requirements','https://cogsci.berkeley.edu/undergraduate-program/major-program/degree-requirements','Compare mathematical and statistical preparation. Explain why optimizing a variance requires both.'],
      gap:'Add formal analysis, multivariable methods, linear algebra proofs, likelihood and resampling under more general dependencies.'
    },
    computing:{
      title:'Computer Science and Artificial Intelligence',courses:'computation parsinglab vectors decode decisions',
      question:'Can a classifier succeed by recognizing the participant?',
      lesson:'A test set with a memory',
      concept:'A model that memorizes a label for each person can score perfectly on more rows from those people if the label stays constant. A new-person test asks a different question. Partition by participant before selecting features or tuning. Keep the final groups unseen even when choosing which model to report.',
      worked:'Each of four people supplies ten readings. Two people have each label. Fit a dictionary on nine readings per person. Lookup gets four of four remaining labels correct. If training sees only the first positive and first negative person, predicting negative for all unseen people gets ten of twenty right. This demonstrates identity leakage for a new-person claim, not that the test readings are duplicates.',
      controls:[['Test rows from familiar people (%)',0,100,80],['Positive rows among unfamiliar people (%)',0,100,50],['Always guess positive for new people · 1 yes',0,1,0]],
      predict:'At 90% positive among unfamiliar people, compare always guessing positive with a lookup that defaults to negative on those same people. How can the mixture hide this failure?',
      calculate:([f,y,g])=>{
        const unseen=g?y:100-y;
        return {'Accuracy in the mixture (%)':f+(100-f)*unseen/100,'Accuracy on unfamiliar people (%)':f===100?'No unfamiliar cases':unseen,'Accuracy gap vs unfamiliar sample (points)':f===100?'Undefined':f*(100-unseen)/100};
      },
      limit:'A constructed model assumes stable labels and perfect lookup on familiar rows. A split by participant does not remove site confounds.',
      task:'Implement grouped holdout in the notebook for participants [A,A,B,C,C,D] and labels [1,1,0,1,1,0]. Hold out C and D. Test for overlap, compare row and participant accuracy for a constant negative rule, and propose a nested tuning split.',
      key:'Use test = {“C”, “D”} and partition pairs by membership. Assert disjoint participant sets and preservation of all six rows. The row score is 1/3. Averaging individual scores gives (0 + 1)/2. Hold out A then B for inner validation, noting single-class training folds. Seek more groups before model selection.',
      source:['scikit-learn · Cross-validation, GroupKFold','https://scikit-learn.org/stable/modules/cross_validation.html#group-k-fold','Read the example on dependent samples. Compare a hand-built split with GroupKFold and check every participant ID.'],
      gap:'Extend to software engineering, systems, computation theory, larger implementations and responsible evaluation under distribution shift.'
    }
  };
  const programs={
    decision:['Human Decision-Making','cognition psychology economics ethics','rates bayes valuation assignment',
      'A campus offers optional alerts for urgent messages. On 1,000 messages, 50 are urgent. The system flags 40 urgent and 95 ordinary messages. A missed urgent message costs six time units and a false alarm one. Compare this policy with never alerting. Predict what changes at 1% prevalence, and design an opt-in experiment that separates the effect on detection from the burden of interruption.',
      'Show conditional counts, decision costs, uncertainty and a rival explanation. At 5%, losses are 155 versus 300. At 1%, stable rates imply 12 + 99 versus 60. Reconcile that reversal with individual costs, consent and a neural or cognitive account of attention.'],
    intelligence:['Mind and Intelligence','cognition computing mathematics','impulses features learning',
      'Two observers achieve 80% accuracy. One uses a moving threshold, another learns cue weights. Construct an input sequence where their predictions diverge. Specify a plausible neural measurement, a non-neural rival and implement one learning rule.',
      'Derive both trajectories before examining simulated outcomes. Distinguish decisions from current or firing rates. Defend a held-out comparison and state what would defeat the proposed neural explanation.'],
    cooperation:['Strategy and Cooperation','strategy economics cognition','conventions conserve valuation',
      'Design a shared archive with costly contributions. Compare perfect monitoring with an occasional false report of withholding. Calculate a deviation payoff and simulate five periods after a false report. Explain how a norm could change incentives.',
      'Supply the payoff table and information available at each move. Separate a credible punishment from an empty threat. Check a one-shot and a finite-horizon case before extending the claim.'],
    society:['Artificial Intelligence and Society','computing ethics psychology','features readout standardize',
      'Audit a scholarship ranking when the same school appears in training and validation. Construct a misleading score and a school-held-out evaluation. Specify a remedy and a fair appeal.',
      'Compare against an explicit baseline. Show how weighting changes the ranking. State who defines the objective, how privacy affects replication and what evidence would stop deployment.'],
    influence:['Persuasion and Human Communication','communication psychology ethics','meaning control awareness',
      'Using the reminder pilot, negotiate an invitation with a critic. Produce two versions for different audiences and an experiment distinguishing comprehension from agreement.',
      'Preserve denominators, informed refusal and a fair reconstruction of the objection. Predefine an outcome, alternative explanation and a rule for withdrawing the message.'],
    modeling:['Mathematical and Computational Sciences','mathematics computing strategy','euler gradient chartwork',
      'Derive an update with a known solution for the discounted payoff of a repeated game. Implement it, deliberately choose an unstable step and compare the resulting error with a rival model on a new interval.',
      'Show units, initial conditions, convergence or a counterexample, computational cost and reproducible code. Distinguish approximation error from a failed model.'],
    research:['Scientific Research and Independent Investigation','psychology mathematics cognition','paired reconstruct resampling',
      'Reanalyze a published savings series. Prespecify a held-out delay, alternative metric and model before fitting. Produce an abstract, reproducible table and limitations section.',
      'Identify the observational unit and inclusion rules. Check the held-out prediction from a second implementation. Explain dependence and why reanalysis cannot replace a new replication.']
  };
  globalThis.UniversityCatalog={schools,programs};
})();

// Form v1. A different decision is defended on return, with human adjudication.
(() => {
  UniversityCatalog.defenses={
    decision:[
      'A weather service covers 10,000 trips. On 2% there is dangerous ice. Policy A warns on 90% of icy and 10% of safe trips. Policy B warns on 60% of icy and 2% of safe trips. A miss costs 12 and a needless warning one. Choose a policy, derive the break-even miss cost and explain how habituation could upset your choice. Propose an ethical test without withholding safety information.',
      'A misses 20 and raises 980 false alarms for 1,220 loss units. B misses 80 and raises 196 false alarms for 1,156. A wins when 60 saved misses outweigh 784 extra false alarms, above 13.0667 per miss. Require a separation of accuracy from response to warnings, a specific fatigue prediction and a simulation or safe comparison with consent.'
    ],
    intelligence:[
      'Two models track a cue with probability .2. A counts every past success and failure with initial counts 1 and 4. B starts at .2 and moves halfway toward the latest binary outcome. Present two successes then two failures. Predict both final beliefs, reverse the sequence and design a neural contrast controlling for the latest stimulus.',
      'A ends at 3/9 in either order. B gives .20 following 1100 and .7625 following 0011. For a neural comparison control the final event, for example 1100 versus 0110. Require predicted behavior, uncertainty and a competing explanation for the signal.'
    ],
    cooperation:[
      'The final two rounds of an exchange give each side 4 for mutual sharing, 1 for mutual withholding, 6 to the sole withholder and 0 to the sole sharer. Nobody can commit. Derive the prediction and reconsider when a new round follows with probability .5 forever under perfect monitoring. Test a permanent punishment.',
      'Withholding dominates in the last round and by backward induction in the penultimate one. With indefinite repetition, sharing is worth 8 and deviating then receiving mutual withholding is worth 7. Check the punishment path and explain why uncertainty in observation or the horizon matters.'
    ],
    society:[
      'A screening tool admits 36 of 40 qualified applicants from town A and 3 of 10 from B. An alternative admits 32 and 7. Compare pooled and town-balanced sensitivity, justify a decision and identify data without which harm remains uncertain.',
      'Both find 39 of 50. Equal town weighting gives .60 versus .75. Reject a harm claim based on sensitivity alone. Require false-positive counts, selection and measurement risks, a privacy safeguard and a holdout designed for new towns.'
    ],
    influence:[
      'Two messages reached 600 people each. Of 120 survey volunteers for A, 96 understood the action. For B, 240 of 400 did. Bound audience comprehension. Write a correction for the public and design a check that distinguishes understanding from compliance.',
      'A ranges from 96/600 to 576/600, B from 240/600 to 440/600. The order can reverse. Require a plain-language correction, voluntary participation, a transfer question and a defensible follow-up sample.'
    ],
    modeling:[
      'A contract pays two now and renews with probability .75 each period. Start V at zero and repeat V ← 2 + .75V. Derive the error after k iterations. How many updates put it below .1? Compare with the update V ← V + 9(2 − .25V).',
      'The fixed point is 8. Absolute error is 8(.75)^k and first falls below .1 at 16. The modified error multiplier is −1.25. Request independent computation, a stopping rule and a distinction between unstable iteration and uncertain renewal.'
    ],
    research:[
      'A replication reports improvement in 9 of 10 sessions for one person and 0 of 2 sessions for a second. An earlier protocol gave equal weight to people. Reconstruct both summaries, preregister a comparison on a fresh cohort and state what cannot be inferred.',
      'The pooled rate is .75, the person mean .45. Explain weighting, possible informative repeat counts, missingness, within-person dependence and the limits of two people. Require a reproducible calculation, a prospective outcome and an explicit rival.'
    ]
  };
  // Per 1,000 messages. All probabilities below are percentages and all costs share a unit.
  UniversityCatalog.alerts=([base,hit,falseAlarm,missCost])=>{
    const saved=10*base*hit/100, interruptions=10*(100-base)*falseAlarm/100;
    const noAlerts=10*base*missCost;
    const alerts=noAlerts-saved*missCost+interruptions;
    return {'Missed urgent messages':10*base-saved,'Needless interruptions':interruptions,
      'Cost without alerts':noAlerts,'Cost with alerts':alerts,'Expected savings':noAlerts-alerts,
      'Urgency given an alert':saved+interruptions?saved/(saved+interruptions):'No alerts'};
  };
})();
