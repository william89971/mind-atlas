// Original, fictional problem sets. Each reveal follows a learner-authored commitment.
(() => {
  const cases={
    intro:['A failing map','crossroads','Tourists at a fork can use an arrow or a remembered destination. A second team suggests that they copy the person ahead. You can observe one choice per traveler.','Specify three conditions that separate these accounts. Which observations would leave them tied?',
      ['Arrow','Goal','Leader','Choices L / R'],[['L','L','L','20 / 0'],['L','R','R','6 / 14'],['R','L','R','7 / 13']],
      'Is the leader the best single predictor across the last two rows? Could mixtures of individual rules give this pattern? Design a repeated-measures check.',
      'The leader predicts 27 of the last 40 choices, the arrow 19 and the goal 21. The first row distinguishes nothing. A rule that follows the leader infallibly is still contradicted. Repeated decisions could separate stable individual preferences from probabilistic switching, with a possible learning cost.'],
    neuro:['An ambiguous circuit change','circuits','Two candidate explanations for a larger output are more vesicles released or a larger response per vesicle. Assume four independent sites and stable driving force. Each phase has 256 invented trials.','What should happen to the probability of zero releases and to the effect of a single event under each account?',
      ['Phase','No release','One-event size','Threshold hits'],[['Before',16,'2 mV',81],['After',1,'2 mV',176]],
      'Use the two failure fractions to estimate release probability per site. State a reason for caution about the estimate based on a single failure.',
      'Under the model take the fourth root of the failure fraction to obtain site failure. Estimated success changes from .50 to .75. Event size stays fixed. One post-change failure gives fragile precision. Correlated release, detection limits or different site counts would change this account. The hit counts alone do not identify the mechanism.'],
    language:['Decode an unfamiliar plural','structure','An invented language marks number on nouns. You suspect a suffix, but a colleague proposes a change to the final consonant. Treat each character as a sound symbol.','Specify the evidence needed to distinguish a suffix from a stem change. Which environments should the sample include?',
      ['Meaning','One','Many'],[['stone','tap','taps'],['leaf','mik','miks'],['bridge','dab','dabz'],['rope','lug','lugz']],
      'Propose a rule using the voicing of the final sound. Predict the plurals of dak and teb. Give a rival that predicts these data but differs for a stem ending in t.',
      'The data support adding s after the voiceless p or k and z after voiced b or g. The voicing rule predicts daks and tebz. A list rule could add s only after p and k, using z otherwise. A novel stem ending in voiceless t separates these hypotheses. Four forms cannot establish productivity.'],
    mind:['A silent observer','awareness','A participant gives no verbal report but is asked to choose between two locations. A colleague equates the absence of a report with absence of any visual information.','State the bridge premise. What pattern would challenge it without establishing conscious experience?',
      ['Condition','Correct','Trials'],[['Spoken report absent',72,100],['Blank screen',50,100],['Spoken report present',98,100]],
      'Construct an argument concerning usable information and a separate argument concerning phenomenal experience. What measurement or selection issue could weaken each?',
      'The first condition shows above-chance performance descriptively under an equal-choice benchmark. Verify balanced location frequencies, absence of cues, independence and how trials were selected. Reliable discrimination need not settle phenomenal awareness. A verbal report also requires a response policy and an available reporting channel.'],
    culture:['Two accounts of support','categories','An outside observer codes verbal instruction as help. Workshop members also describe arranging materials before another person arrives. You are evaluating the outsider’s measure, not the participants.','Name one likely false negative and an ethical way to check it. Whose interpretation could still be missing?',
      ['Episode','Local yes','Local no'],[['Observer yes',12,3],['Observer no',15,30]],
      'Compute agreement and the share of locally identified help missed by the observer. Explain why these two summaries can lead to different recommendations.',
      'Agreement is 42/60 = .70. The outsider misses 15/27 ≈ .556 of locally identified help. Treating the local judgment as the comparison changes the denominator and does not make it universally authoritative. Seek divergent accounts with permission and revise the codebook collaboratively.'],
    psych:['An apparent switch cost','control','A task changes the sorting rule midway. A new cohort is slower after switching. Another account attributes the cost to fatigue.','Choose a comparison group and predict the sign of a difference in changes under each account.',
      ['Group','Before ms','After ms','Errors before → after'],[['Switch',500,690,'6% → 3%'],['No switch',520,590,'5% → 5%']],
      'Calculate the adjusted latency cost. Why do the errors matter? Specify an additional condition to distinguish caution from interference.',
      'The switch group slows by 190 ms and comparison participants by 70 ms, leaving 120 ms. Fewer errors could reflect increased caution. Counterbalance rule order, check baseline trends and vary speed instructions while measuring both outcomes. Without comparable groups this remains descriptive.'],
    computation:['Which policy travels?','explore','Two decision policies are evaluated on the same simulated reward streams. One explores. The other always uses the current leader. You can choose a short or long horizon.','Declare the primary horizon, the unit to pair and a reason a policy could win at one horizon but lose at the other.',
      ['Seed','Greedy 10','Explore 10','Greedy 100','Explore 100'],[[1,7,4,42,63],[2,6,5,61,57],[3,5,4,35,58]],
      'Find the mean paired advantage for exploration at each horizon. Which run challenges a universal claim? Explain the inferential cost of selecting the horizon now.',
      'The paired differences are −3, −1, −1 at 10 and 21, −4, 23 at 100. Their means are −5/3 and 40/3. Seed 2 cautions against universal dominance. Three streams give little precision. Declare the metric before running a larger independent set.'],
    signal:['A quieter detector','criterion','A stricter reporting rule or a change in perceptual sensitivity might explain fewer false alarms.','Give separate predictions for hits and false alarms. Choose a diagnostic measurement.',
      ['Phase','Hits / 100','False alarms / 100'],[['Before',84,50],['After',50,16]],
      'Use z(.84) ≈ 1, z(.50) = 0, z(.16) ≈ −1. Compare d′ and criterion. State what two finite samples cannot prove.',
      'Approximate d′ is 1 for both. Criterion changes from −.5 to +.5. These counts are consistent with a stricter rule under equal-variance assumptions, with sampling and model uncertainty.'],
    memory:['Do older traces halve slowly?','decay','An archive has relearning scores measured on separate lists. One team predicts exponential decay. Another predicts that proportional loss slows with age.','How should ratios across equal time gaps behave under each account?',
      ['Delay in hours','Savings'],[[1,.8],[5,.4],[9,.3],[13,.24]],
      'Compute the successive ratios. Fit a constant four-hour retention fraction using only the first pair and forecast the final point.',
      'Ratios are .5, .75 and .8. A constant .5 would forecast .1 at 13 hours. Slower loss fits the direction, but differing list difficulty, averaging and uncertainty remain alternatives.']
  };
  function render(k,ui) {
    const {link,title,box,esc,field,text,button}=ui;
    const id=Object.hasOwn(cases,k)?k:'intro';
    const [name,lesson,setup,predict,headers,rows,challenge,guide]=cases[id];
    const commitment=text('commitment-'+id),answer=text('answer-'+id);
    return '<div class="prose">'+link('course/'+id,'← '+Degree.course(lesson).title)+
      title('Independent problem set',name,'All observations in this case are invented. Write your prediction before revealing the evidence. Your first submission stays alongside your revision on this device.')+
      box('01 · Make a prediction','<p>'+esc(setup)+'</p>'+(commitment?'<p class="formula">'+esc(commitment)+'</p>':
        field('caseplan-'+id,predict)+button('unseal-'+id,'Save prediction and reveal data','btn primary')))+
      (commitment?box('02 · Analyze the evidence',Retention.table(headers,rows)+(answer?'<p>'+esc(challenge)+'</p><p class="formula">'+esc(answer)+'</p>':
        field('attempt-'+id,challenge,5)+button('compare-'+id,'Save reasoning and compare','btn primary'))):'')+
      (answer?box('03 · Critique and revise','<p>'+esc(guide)+'</p><p>One possible analysis. Human judgment is required.</p>'+field('revised-'+id,'Identify one error or weak assumption in either analysis. Revise your conclusion and propose a decisive follow-up.',5)+button('portfolio','Export portfolio')+' '+link('unit/'+lesson,'Revisit the mechanism →')):'')+
      '<p id="case-message" role="status"></p></div>';
  }
  globalThis.Practicum={cases,render};
})();
