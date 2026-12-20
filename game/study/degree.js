(() => {
  const {units,courses}=StudyProgram;
  const unit=k=>units.find(u=>u.id===k);
  const course=k=>courses.find(c=>c.units.includes(k));
  const sequence=['intro','neuro','psych','language','mind','culture','computation','signal','memory',...CollegeCatalog.ids].map(k=>courses.find(c=>c.id===k));
  const stages=['Integration','Neuroscience','Psychology','Linguistics','Philosophy','Anthropology','Computer science','Quantitative methods','Research methods',...CollegeCatalog.stages];
  const threads=[
    ['Consciousness','Does a missing report imply missing experience?','awareness selection localize','Compare evidence for access with evidence for phenomenal character. What bridge premise would a neural decoder need?'],
    ['Language and thought','Which features of a word are learned?','phonology structure meaning categories','Compare a structural constraint, a perceptual boundary and a norm of use. Propose a contrast across contexts that avoids a translation confound.'],
    ['Artificial and biological intelligence','Is a successful algorithm a neural explanation?','features impulses rolesmind explore','Use a neural event, a decision boundary and a behavioral counterexample. Specify the evidence needed to connect levels.'],
    ['Perception and decision','What changes when a rare signal is missed?','selection rates criterion bayes','Give one account based on search and another based on response criterion. Forecast effects on time, hits and false alarms.'],
    ['Learning and memory','What persists after performance falls?','savings circuits control plasticity optimize','Contrast synaptic efficacy, competing rules and sequential updates. Design a recovery test with equal exposure.'],
    ['Social cognition','Who carries a shared belief?','levels artifacts conventions inquiry','Compare copying a majority with sharing a display. Which interventions could change individual accuracy but leave the group mean fixed?'],
    ['Development','Does a rebound imply a new category?','control habituate boundaries categories','Compare fatigue, a sound boundary and learned relevance. Plan a repeated comparison with a familiar voice and a matched change.'],
    ['Decision-making','Does waiting longer improve a decision?','criterion drift bounds valuation','Compare a cautious rule with degraded input and a change in costs. Predict choices and time together.']
  ];
  const milestones=[
    {id:'evidence',title:'From behavior to explanation',units:['crossroads','logicform','localize','categories'],
      scenario:'An interface lights up on 48 of 60 trials where a participant reports recognizing an icon. It also lights up on 32 of 40 trials without a report. A designer claims the light proves conscious recognition.',
      tasks:[['Among illuminated trials, what fraction included recognition reports?',.6,'48 / (48 + 32).'],['How much did seeing the light raise the report probability above its base rate?',0,'The prior was .60. Both report groups have the same activation rate.']],
      defense:'Give a countermodel to the designer’s inference. Contrast a response criterion account with a neural account and name a cultural assumption about the icons.',
      rubric:'Distinguish report from experience. Give the 2 × 2 counts and show why the likelihood ratio is one. Propose a discriminating intervention and a culturally appropriate interpretation check.'},
    {id:'mechanisms',title:'Mechanisms across scales',units:['impulses','optimize','structure','conventions'],
      scenario:'An artificial learner estimates which of two parses is conventional. Its initial weight for A is .8. It receives two B examples (target 0) with learning rate .5. A second learner copies the majority of three independent examples drawn from an environment with A share .8.',
      tasks:[['Find the first learner’s final weight for A.',.2,'Halve .8 twice.'],['Find the second learner’s chance of choosing A.',.896,'Use 3(.8)² − 2(.8)³.']],
      defense:'Construct the two parses. Why are these numbers different kinds of predictions? Compare the decay rule with a passive membrane, then propose an exposure manipulation that separates recency from frequency.',
      rubric:'Supply a real ambiguity, state whether the two B observations were selected, distinguish a weight from a decision probability and give matched exposure counts in opposite orders.'},
    {id:'independent',title:'Independent research defense',units:['fit','transfer','monitor','artifacts'],
      scenario:'A fictional pilot alternates two study methods by classroom. The only two classes have different instructors. Retrieval practice gives 18 correct of 24 and rereading gives 12 of 20. A team chose the delay with the largest difference from five tested delays.',
      tasks:[['Compute the observed retrieval advantage as a proportion.',.15,'.75 minus .60.'],['An analyst predicts .75 on an incorrect response. Find squared probability loss.',.5625,'Square .75.']],
      defense:'Audit the unit of assignment and post hoc selection. Write a dated replication plan, implement a comparison with a new case, quote a run and a source, and defend a revised claim.',
      rubric:'Account for teacher confounding, clustering, multiple delays, and measurement comparability. Name one prespecified primary contrast, justify uncertainty and release reproducible code and data without personal information.'}
  ];
  milestones.push({id:'synthesis',title:'From a learned sequence to a neural claim',
    units:['readout','shrink','resampling','collide','boundaries','inheritance','logicform'],
    scenario:'In a fictional study 12 learners from two classrooms each hear 40 sequences. A new model trains on 30 sequences per learner and predicts the remaining ten. Four sensor rates for one familiar token are 12, 16, 9 and 12 Hz in east, north, west and south order. In the training stream, ba appears 11 times including the final token. Six occurrences lead to di. Only attentive learners with a strong measured response are invited back. A reviewer claims the decoder proves an evolved, universal segmentation mechanism.',
    tasks:[['What is the length of the four-channel population vector in Hz?',5,'Subtract opposite channels to get (3,4). The length is √(9+16).'],['Estimate the ba to di transition with one added count per successor and three possible successors.',7/13,'Ten opportunities remain. Add one success and three opportunities.']],
    defense:'Give a countermodel to the reviewer. Derive the vector and transition by hand. Design a test separating familiarity, attention and segmentation. Choose a split and uncertainty procedure for prediction in new learners. Discuss classroom dependence, selection at follow-up and a transmission alternative.',
    rubric:'Check each inference independently. A decoder can exploit correlated signals. Exchange syllable identities while balancing exposure. Split by learner before tuning and preserve records within people when resampling. Two classrooms provide little evidence about transport across classrooms. Draw a graph for follow-up selection and compare tutor exposure with vertical transmission. State a finding that would change your view.'});
  function plan(data,now=Date.now()) {
    const notes=data.notes,focus=sequence.find(c=>c.id===notes.focus)||sequence[0];
    const order=Campus.order(notes).flatMap(c=>c.units.map(unit));
    const states=order.map(u=>({u,s:StudyCore.progress(data,u,now),d:Assessment.record(data,u.id,now)}));
    const missing=r=>r.d.last?(!Assessment.correct(r.d.last)||r.d.last.helped||(r.d.repeat||r.d.ambiguous)&&!r.s.level):!r.s.level;
    const due=states.filter(r=>r.s.ready||r.d.ready).sort((a,b)=>Math.min(a.s.ready?a.s.due:Infinity,a.d.ready?a.d.due:Infinity)-Math.min(b.s.ready?b.s.due:Infinity,b.d.ready?b.d.due:Infinity));
    const weak=states.filter(r=>r.s.status==='Revisit'||r.d.last&&(!Assessment.correct(r.d.last)||r.d.last.helped));
    const interrupted=states.find(({u,s})=>focus.units.includes(u.id)&&!s.complete&&(s.level||s.written||notes['predict-'+u.id]||s.status==='In progress'));
    const next=due[0]||weak[0]||interrupted||states.find(r=>!r.s.complete)||states[0];
    let target=next;
    const gaps=[];
    while(target) {
      const gap=states.find(r=>Campus.needs(target.u).includes(r.u.id)&&missing(r));
      if(!gap) break;
      gaps.push(gap.u);target=gap;
    }
    const u=target.u;
    const diagnostic=target.d.ready||(!target.d.last&&notes.experience==='known')||target.d.last&&(!Assessment.correct(target.d.last)||target.d.last.helped);
    const minutes=[5,15,30,60,90,120].find(v=>v===Number(notes.duration))||30;
    const remaining=[!target.s.compared?'compare two settings':'',!target.s.written?'write a defense':'',!target.s.level?'solve the practice problem':''].filter(Boolean);
    const why=gaps.length?'A prerequisite for “'+next.u.title+'” needs a fresh diagnostic or an unaided practice pass.':
      due.length?'A scheduled check is due. Oldest due evidence comes first.':weak.length?'A recent miss or assisted response needs another attempt.':
      interrupted?'You started this investigation. Still to do — '+remaining.join(', ')+'.':
      states.every(r=>r.s.complete)?'All lesson investigations have practice evidence. Test integration across disciplines.':'Next in your study sequence, starting with '+focus.title+'.';
    const advanced=notes.level==='research'||notes.goal==='research';
    const implement=notes.goal==='model'||notes.level==='application';
    const complete=states.every(r=>r.s.complete)&&!due.length&&!weak.length;
    const steps=minutes===5?[[5,'Retrieve one calculation','check/'+u.id]]:complete?[[15,'Prepare an integrated defense','milestone/independent']]:
      [[15,diagnostic?'Try an independent check':target.s.ready?'Retrieve, then check your answer':'Predict and study the mechanism',diagnostic?'check/'+u.id:'unit/'+u.id]];
    if(minutes>=30) steps.push([15,diagnostic?'Revisit the explanation':'Contrast two settings and explain','unit/'+u.id+(diagnostic?'':'/'+course(u.id).id+'/experiment')]);
    if(minutes>=60) steps.push([30,advanced?'Critique a primary assumption':implement?'Implement and test the model':'Explain, calculate and check',advanced?'paper/'+u.refs[0]:implement?'code/'+u.code:'check/'+u.id]);
    if(minutes>=90) steps.push([30,advanced?'Commit a replication plan':'Investigate an unfamiliar case',advanced?'project':'practicum/'+course(u.id).id]);
    if(minutes>=120) steps.push([30,'Build and interpret a model','compute']);
    const pending=Campus.order(notes).find(c=>notes['commitment-'+c.id]&&!notes['revised-'+c.id]);
    if(pending&&minutes>=90)steps[3]=[30,'Resume case · '+pending.title,'practicum/'+pending.id];
    return {u,focus,minutes,due,weak,gaps,why,steps,states};
  }
  function weekly(data,now=Date.now()) {
    const start=new Date(now);
    start.setHours(0,0,0,0);start.setDate(start.getDate()-(start.getDay()+6)%7);
    const days=new Set(['runs','checks','results','exams','plans','recalls','searches'].flatMap(k=>data[k].map(r=>r.at)).filter(t=>t>=start&&t<=now).map(t=>new Date(t).toDateString()));
    return {days:days.size,target:[1,2,3,4,5,6,7].find(n=>n===Number(data.notes.weekly))||3};
  }
  globalThis.Degree={plan,weekly,unit,course,sequence,stages,threads,milestones};
})();
