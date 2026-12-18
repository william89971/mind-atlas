// Cross-course navigation, deterministic coaching and evidence. No network provider.
(() => {
  const {units,courses,papers}=StudyProgram;
  const byId=id=>units.find(u=>u.id===id);
  const connections=[
    ...Foundations.links,
    ['rates','savings','The denominator defines the measurement. A hit rate divides by targets, savings by initial time.'],
    ['criterion','savings','A change in the willingness to guess can alter reported recognition while leaving relearning time unchanged.'],
    ['sampling','fit','Noisy estimates are observations with uncertainty. Which delays should get more weight if some summaries are more precise?'],
    ['bayes','transfer','An assignment probability under a null is not a posterior probability for that null. A posterior needs a prior and competing likelihoods.'],
    ['learning','plasticity','A logistic classifier and a scalar learner both use prediction errors. Which aspects of a cue can the scalar rule represent?'],
    ['inquiry','transfer','Peers can share errors. Practicing one item may also affect a different item. Dependence challenges the analysis in each case.'],
    ['decay','criterion','A weaker trace and a stricter response threshold could both reduce hits. Compare false alarms to separate accounts.']
  ];
  const disputes={
    consciousness:['Can a missing report establish a missing experience?','Report is a practical criterion for access. If a person cannot use information in any deliberate action, attributing access demands further evidence.','The report itself requires memory, decisions and movement. A failure downstream could obscure an intact experience. A physiological correlate also needs validation.','Design a comparison that varies the reporting demand while holding stimulation constant. Which conclusion still requires a philosophical premise?','awareness','localize',['experience','reverse']],
    understanding:['Does flexible use suffice for understanding?','A functionalist can appeal to the roles an internal state plays across counterfactual situations, including error correction and action.','A system could match a finite battery by exploiting surface regularities. Even a rich functional description leaves open what fixes the content of a symbol.','Propose a novel use that defeats a shortcut. Separate evidence of competence from claims about experience.','rolesmind','features',['function','roles']],
    perception:['What does a perceptual illusion show?','Inference from prior expectations can explain different percepts under similar sensory input.','An observer may exploit stable structure in an extended environment. A static display can remove information available during action.','Compare active exploration with replay of a matched sequence. Is a prior necessary to predict the difference?','bayes','selection',['body','attention']],
    rational:['When is a shortcut rational?','Maximizing expected utility gives an explicit standard for coherent choice under stated preferences and beliefs.','An agent with limited time can spend more resources calculating than the improvement is worth. Simple rules may work well in a particular ecology.','Specify time costs before observing choices. Does your account predict a policy change as costs rise?','valuation','bounds',['rational','diffusionpaper']],
    agency:['Does predictability threaten responsibility?','If responsibility requires the ability to do otherwise under identical conditions, a fully determined choice raises a challenge.','A reasons-responsive account instead asks whether decisions would change under different reasons and whether coercion prevented control.','Separate prediction above chance from determination. What observation could address responsiveness, and which normative premise remains?','preempt','control',['countercause','switching']],
    representation:['Does successful decoding establish a representation?','A generalizing decoder indicates that a pattern carries usable information under specified test conditions.','Correlated inputs may make a feature readable even if the organism never uses that feature to guide action.','Contrast removing information from the readout with changing the biological input. Define what would count as causal use.','readout','localize',['popcode','reverse']],
    explanation:['Can prediction alone explain a phenomenon?','A model that compresses many observations and survives novel tests can reveal a stable dependency.','Several mechanisms can yield the same predictive distribution yet diverge under intervention. Some questions require identifying the process.','Give a rescaling that changes parameters but preserves observed choices. What independent measure could fix the scale?','identify','backdoor',['marr','dagtext']],
    speech:['Does language shape a learned category?','Labels can direct attention to features that distinguish members and support stable comparisons.','Shared practices can shape both labels and judgments. A verbal task may invite strategies absent elsewhere.','Match familiarity and compare verbal with nonverbal transfer. Explain the limits of generalization across communities.','phonology','categories',['pairs','samplingframe']],
    social:['Is a common convention evidence of preference?','When equally visible models compete, systematic adoption beyond exposure could reflect selective learning.','Biased access can produce similar population frequencies even when copying is random at each encounter.','Specify how to measure encounters. Who defined two practices as instances of the same convention?','conventions','copyroutes',['evolearn','fieldwork']],
    computation:['Is cognition exhausted by computation?','A computational account makes transformations precise enough to implement and challenge on new tasks.','An embodied account asks whether body and environment participate in the process in ways a detached input sequence leaves out.','Make both accounts predict the effects of changing sensory feedback. Which observations would be consistent with both?','levels','rolesmind',['body','marr']],

    memory:['Does a slower tail require a second system?','One process with a declining proportional loss rate could generate a slow tail. A power fit is a compact description.','A mixture of quickly and slowly changing components could generate an apparently similar curve. Complementary learning systems suggest distinct functions, but the pooled curve alone cannot identify them.','Contrast individual and aggregated trajectories. Specify the predictions of each account under a shift in context.','fit','plasticity',['murre','systems','marr']],
    transfer:['Does testing strengthen a trace or change the cues?','Retrieval might make a memory accessible across very different future prompts.','The practice task may train a specific route to an answer. A matched final format would favor that route.','Cross practice format with a new test cue. Hold the tested content fixed. How would multilingual speakers or shared cultural knowledge change cue difficulty?','transfer','savings',['testing','encoding','spacing']],
    signal:['Do matching decisions imply matching minds?','If two systems solve the same task in every observed condition, a shared decision rule can summarize behavior economically.','Different representations, goals and learning histories may give the same answers on that sample. Similar outputs leave the process underdetermined.','Find a context or cost change that separates your proposed mechanisms. Identify an observation beyond accuracy.','criterion','learning',['sep','turing','roles','marr']]
  };
  const history=[
    ['1885','Ebbinghaus','Relearning time makes a difference measurable even when recall fails. Compare the historical series compiled in Table 3.','murre','savings'],
    ['1950','Turing','A conversational test redirects an argument about thinking toward observable behavior. What remains undecided?','turing','inquiry'],
    ['1982','Marr','Separate the computational goal from the representation and physical mechanism.','marr','plasticity'],
    ['1995','McClelland and colleagues','A theory of complementary systems responds to the problem of interference.','systems','plasticity'],
    ['2006','Roediger & Karpicke','Changing the final delay can change the apparent advantage of practice strategies.','testing','transfer'],
    ['2015','Murre & Dros','A replication revisits the historical curve and competing equations. Compare the two individual series.','murre','fit']
  ];
  function create(ui) {
    const {get,link,button,title,tag,esc,box,field,text,details,date,pill,sources}=ui;
    const menu=(items,current,type)=>'<div class="options">'+items.map(([k,v])=>link(type+'/'+k,v,current===k?'selected':'')).join('')+'</div>';
    const lesson=k=>link('unit/'+k,byId(k).title);
    const topic=k=>byId(k)||byId('savings');
    const selected=()=>courses.find(c=>c.id===text('focus'))||Degree.sequence[0];
    const control=(name,label,items)=>'<label>'+label+'<select data-note="'+name+'">'+items.map(([key,v])=>'<option value="'+key+'"'+(key===text(name)?' selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>';
    function guide() {
      const c=selected(),data=get();
      const chosen=c.units.map(byId),next=StudyCore.recommend(data,chosen)||chosen.at(-1);
      const plan=Assessment.priority(data,chosen), start=plan?.next||next;
      const routes={model:['code/'+next.code,'Implement the model'],research:['questions','Compare explanations'],foundations:['unit/'+next.id,'Study the lesson']};
      const [route,label]=Object.hasOwn(routes,text('goal'))?routes[text('goal')]:routes.foundations;
      return '<div class="prose">'+title('Optional orientation','Plan a session','Start anywhere. Your selections stay on this device and can be changed at any time.')+
        box('What would you like to explore?',control('focus','Interest',Degree.sequence.map(c=>[c.id,c.title]))+
          control('goal','Goal',[['foundations','Understand a concept'],['model','Build a model'],['research','Defend a scientific claim']])+
          control('pace','Session',[['brief','Short practice'],['deep','Extended investigation']])+
          control('experience','Experience',[['new','Start with an example'],['known','Check my prior knowledge']])+button('plan-session','Update my plan','btn primary'))+
        box('Suggested session','<p>'+esc(next.objective)+'</p><div class="sources">'+
          (text('experience')==='known'?link('check/'+start.id,'Start with a diagnostic · '+start.title):lesson(next.id))+
          (text('experience')!=='known'&&route==='unit/'+next.id?link('atlas/'+next.id,'Connect this idea'):link(route,label))+(text('pace')==='deep'?link('lab/'+next.lab,'Compare two conditions')+link('project','Write a research plan')+link('exam/'+c.id,'Test the full pathway'):'')+
          '</div>'+link('course/'+c.id,'View pathway →'))+'</div>';
    }
    function atlas(k) {
      const u=topic(k),keys=connections.filter(row=>row.slice(0,2).includes(u.id));
      const neighbors=[...new Set([...Campus.needs(u),...units.filter(t=>Campus.needs(t).includes(u.id)).map(t=>t.id),...keys.map(a=>a[0]===u.id?a[1]:a[0])])];
      const orbit=neighbors.map((v,i)=>{
        const angle=2*Math.PI*i/neighbors.length-.55,x=195+130*Math.cos(angle),y=145+95*Math.sin(angle);
        return '<line x1="195" y1="145" x2="'+x+'" y2="'+y+'" stroke="#86b6ae" stroke-dasharray="5 4"/>'+
          '<a href="#atlas/'+v+'" aria-label="'+esc(byId(v).title)+'"><circle cx="'+x+'" cy="'+y+'" r="23" fill="#155e57" stroke="#cce7da"/><text x="'+x+'" y="'+(y+6)+'" fill="white" text-anchor="middle">'+(i+1)+'</text></a>';
      }).join('');
      return title('Knowledge atlas','Connected ideas','Pick a question. Follow its prerequisites, cross a disciplinary boundary or inspect the evidence behind it.')+
        details('Change topic · '+esc(u.title),menu(units.map(v=>[v.id,v.title]),u.id,'atlas'))+
        '<div class="layout atlas-focus"><div>'+box(u.title,'<p>'+esc(u.hook)+'</p><div class="formula">'+esc(u.formula)+'</div><p>'+esc(u.takeaway)+'</p><p class="caveat">'+esc(u.status)+'</p>'+
          StudyTerms.filter(t=>t[3]===u.id).map(t=>details(t[0],'<p>'+esc(t[1])+'</p><p>'+esc(t[2])+'</p>'+link('paper/'+t[4],'Read the source →'))).join('')+
          '<div class="actions">'+link('unit/'+u.id,'Open lesson','btn primary')+link('lab/'+u.lab,'Experiment','btn')+link('code/'+u.code,'Implement','btn')+link('check/'+u.id,'Check evidence','btn')+'</div>')+
        box('Across disciplines',keys.map(a=>'<p>'+esc(a[2])+'</p>'+lesson(a[0]===u.id?a[1]:a[0])).join('')+sources(u.refs))+'</div><aside>'+
        box('Local connections','<svg class="map orbit" viewBox="0 0 390 290" role="group" aria-label="Neighboring lessons numbered below">'+orbit+
          '<circle cx="195" cy="145" r="36" fill="#264044" stroke="#81e2d7"/><text x="195" y="151" fill="white" text-anchor="middle">Here</text></svg>'+
          neighbors.map((v,i)=>'<p>'+link('atlas/'+v,(i+1)+' · '+byId(v).title)+'<br><small>'+(Campus.needs(u).includes(v)?'Prerequisite':Campus.needs(byId(v)).includes(u.id)?'Builds on this':'Cross-course')+' · '+Assessment.record(get(),v).state+'</small></p>').join(''))+
        box('Investigate further','<div class="sources">'+link('history','Trace ideas through time →')+link('questions','Cross-course questions →')+link('seminar/'+(Degree.course(u.id).id==='memory'?'memory':'signal'),'Enter the scientific seminar →')+link('builder/'+u.id,'Build an assignment →')+'</div>')+'</aside></div>';
    }
    function timeline() {
      return '<div class="prose">'+title('Historical atlas','How questions change','Six selected episodes. Open each to trace an argument into a present-day investigation.')+
        history.map(([year,name,idea,ref,id])=>details(year+' · '+name,'<p>'+esc(idea)+'</p>'+link('paper/'+ref,'Source guide')+' · '+lesson(id)+field('history-'+id+'-'+year,'Which assumption changed?'))).join('')+
        '<div class="actions">'+link('seminar/memory','Explore unresolved questions →','btn primary')+'</div></div>';
    }
    function seminar(k) {
      const key=Object.hasOwn(disputes,k)?k:'memory';
      const [question,a,b,challenge,x,y,refs]=disputes[key];
      const note=(name,prompt)=>field('debate-'+key+'-'+name,prompt,4);
      return menu([['memory','Forgetting'],['transfer','Retrieval'],['signal','Intelligence'],['consciousness','Consciousness'],['understanding','Understanding'],['perception','Perception'],['rational','Rationality'],['agency','Free will'],['representation','Representation'],['explanation','Explanation'],['speech','Language & thought'],['social','Culture'],['computation','Computation']],key,'seminar')+
        title('Scientific seminar  /  Open questions',question,'These rival interpretations are prompts for argument. Their inclusion implies no consensus or equal weight of evidence.')+
        '<div class="layout"><div>'+box('01 · State a position','<p>'+esc(a)+'</p>'+note('claim','State your conclusion. You may suspend judgment.')+note('premise','Which assumption connects evidence to this conclusion?')+note('evidence','Observation or source · distinguish measurements from interpretation.'))+
        box('02 · Change sides','<p>'+esc(b)+'</p>'+note('objection','Make the strongest objection, including a prediction the first account misses.'))+
        box('03 · Revise the argument','<p>'+esc(challenge)+'</p>'+note('revision','Connect goal, algorithm and implementation. Which observation would change your conclusion?')+
          note('review','Peer or self-review · identify the reviewer role, weakest inference and next revision.')+button('portfolio','Export portfolio'))+'</div><aside>'+
        box('Argument map','<div class="argument">'+[['premise','Assumption'],['evidence','+ Evidence'],['claim','↓ Supports'],['objection','↑ Challenged by'],['revision','→ Revised position']].map(([k,name])=>'<button type="button" data-branch="debate-'+key+'-'+k+'">'+name+'<span>'+esc(text('debate-'+key+'-'+k)||'Add a statement')+'</span></button>').join('')+'</div>')+
        box('Build an evidence file',sources(refs)+lesson(x)+'<p>'+lesson(y)+'</p>'+link('project','Record a comparison →','btn'))+
        box('Review standard','<p>Identify the exact figure or run, state a rival prediction before the test, specify a falsifier and narrow your conclusion to the sampled setting. Writing is for human review.</p>')+'</aside></div>';
    }
    function dashboard() {
      const data=get(),c=selected(),all=[c,...Degree.sequence.filter(x=>x!==c)];
      const order=Array.from({length:Math.max(...all.map(v=>v.units.length))},(_,i)=>all.map(v=>byId(v.units[i])).filter(Boolean)).flat();
      for(const u of units) if(!order.includes(u)) order.push(u);
      const plan=Assessment.priority(data,order);
      const s=Assessment.calibration(Assessment.independent(data.checks));
      const allUnaided=Assessment.calibration(data.checks.filter(r=>!r.helped));
      const comparison=allUnaided&&allUnaided.n!==(s?.n||0)?
        '<p>Including repeated, reopened or ambiguous practice, the Brier score for all '+allUnaided.n+' unaided responses is '+allUnaided.brier.toFixed(3)+'. This summary includes familiar material.</p>':'';
      const recommend=plan?'<p>'+(plan.due?'Seven-day check due':plan.miss?'Revisit a miss or try without hints':'Try a baseline problem')+' · '+esc(plan.next.title)+'</p>'+
        (plan.prerequisite?'<p>Check the foundation first · '+lesson(plan.prerequisite)+'</p>':'')+
        link('check/'+plan.next.id,'Open check →','btn primary'):'<p>No new checks due. Try a cumulative assessment or defend a claim in seminar.</p>';
      return title('Examination center','What can you explain?','Take a baseline before each lesson. Return after seven days for another calculation. Interleaved suggestions alternate between pathways. All routes stay open.')+
        '<div class="cards">'+box('Next problem',recommend)+box('Confidence & accuracy',comparison+(s?'<p>Across '+s.n+' first-exposure, unaided checks you predicted '+s.confidence.toFixed(1)+'% success and answered '+s.accuracy.toFixed(1)+'% correctly.</p><p>Mean squared probability error (Brier score) '+s.brier.toFixed(3)+'. Zero is best. Topic mix and small samples limit interpretation.</p>':'<p>Predict your chance of success before checking an answer. First-exposure unaided checks will appear here.</p>'))+'</div>'+
        courses.map(v=>box(v.title,v.units.map(k=>{
          const r=Assessment.record(data,k);
          return '<div class="evidence-row">'+link('check/'+k,byId(k).title)+pill(r.state)+'<small>'+(r.exhausted?'Reader case available':r.ready?'Due now':r.due?'Next · '+date(r.due):'Baseline available')+'</small></div>';
        }).join('')+'<div class="actions">'+link('exam/'+v.id,'Cumulative exam','btn')+link('course/'+v.id,'Pathway →')+'</div>')).join('')+
        details('How to interpret this record','<p>New diagnostics alternate familiar operations with two changed tasks. New numbers can test calculation, but applying an idea to a new situation requires a separate explanation. A repeated prompt or a correct number indistinguishable from a common error cannot establish a fresh delayed pass. The first attempt is a local baseline, even if you have studied before. A delayed attempt must start at least seven days after the previous submission. Leaving a case open cannot satisfy that delay. Reopening a case makes it practice. Early retries restart that interval. Assistance is recorded when hints are opened. The lesson schedule is separate. Scores are descriptive and editable on this device.</p>');
    }
    function check(k,afterCheck=false) {
      const u=topic(k),data=get(),r=Assessment.record(data,u.id),a=r.attempts.length;
      const v=afterCheck?Assessment.next(data,u.id):Assessment.open(data,u.id);
      const st=StudyCore.progress(data,u);
      const exhausted=!v.available&&(afterCheck||v.practice);
      const debrief=exhausted?box('A fresh case for a human reader',
        '<p>You have seen the available calculations. Repeats are practice. Ask a reader to supply an unfamiliar instance of this task before you begin.</p>'+
        '<p>'+esc(u.write)+'</p><p>Change one assumption that matters. Derive a prediction and a competing prediction. Identify an observation that would distinguish them.</p>'+
        field('review-diagnostic-'+u.id,'Record the new case, your reasoning, assistance and date.',5)+
        details('For the reader','<p>'+esc(u.rubric)+'</p><p>Check the assumptions and counterexample. Quote the reasoning behind each judgment and request a correction. This record never awards automatic credit.</p>'+
          field('reader-diagnostic-'+u.id,'Reader, date, evaluation and corrections',4))):'';
      const heading=v.practice?'Practice only':r.ready?'Delayed check':a?'New practice case':'Baseline';
      const question=afterCheck?'':v.item[0];
      const evidence=[
        ['Recognition','Not assessed separately'],
        ['Written explanation',r.attempts.some(v=>v.explanation.trim())?'Draft for review':'No draft'],
        ['Mechanism',st.compared?'Two settings recorded · interpretation ungraded':'Compare two settings'],
        ['Application',r.state+' · '+(data.code[u.code]?'code draft':'no code draft')],
        ['Critical appraisal',u.refs.some(v=>text('critique-'+v))?'Source critique drafted':'No linked critique'],
        ['Synthesis',st.written?'Lesson defense drafted':'No defense'],
        ['Investigation',data.plans.length?'Workspace plan exists · verify relevance':'No research plan']
      ];
      return link('assessment','← All evidence')+title('Diagnostic  /  '+u.stage,u.title,'Explain first, then calculate. A correct number supports a narrow claim about this problem.')+
        '<div class="layout"><div><section id="feedback" tabindex="-1" aria-live="polite"></section>'+debrief+
        box(afterCheck?'Next opportunity':heading,
          (afterCheck?(exhausted?'<p>All calculations have been seen. Continue with the reader case or practice a previous calculation.</p>':'<p>'+v.available+' unseen calculations remain. Wait until '+date(r.due)+' for a delayed check. Early attempts restart the interval.</p>')+
            button('next-diagnostic',exhausted?'Repeat for practice':'Open another calculation'):
            '<p><small>'+v.available+' more unseen calculations · '+(v.practice?'This case has been seen. Submit it for practice.':'Reopening this case makes it practice.')+'</small></p>')+
          '<form id="diagnostic" data-id="'+u.id+'"'+(afterCheck?' hidden':'')+'><p>'+esc(question)+'</p>'+
          field('explain-'+u.id,'Without looking, explain your reasoning.')+
          '<label>Answer · absolute error below 0.00051<input required name="answer" type="number" step="any" data-note="draftanswer-'+u.id+'" value="'+esc(text('draftanswer-'+u.id))+'"></label>'+
          '<label>Chance your answer is correct · 0 to 100%<input required name="confidence" type="number" min="0" max="100" data-note="draftchance-'+u.id+'" value="'+esc(text('draftchance-'+u.id))+'"></label>'+
          '<label><input type="checkbox" name="aided" data-aid="'+u.id+'"'+(text('outside-'+u.id)==='yes'?' checked':'')+'> I used outside help on this problem.</label>'+
          '<div id="tutor">'+details('Hint 1 · Question the setup','<p>'+esc(u.predict)+'</p>'+details('Hint 2 · Inspect the rule','<p>'+esc(u.formula)+'</p>'))+'</div>'+
          '<p><small>'+(text('hint-'+u.id)==='used'?'A hint was used. This attempt is assisted.':'Opening a hint marks this attempt as assisted.')+'</small></p><button class="btn primary">Check and explain</button></form>')+
          box('Attempt history',r.attempts.slice().reverse().map(v=>details(date(v.at)+' · '+(Assessment.correct(v)?'Correct':'Revisit')+(v.helped?' · assisted':v.resumed?' · practice':''),'<p>'+esc(Assessment.resolve(v)[0])+'</p><p>'+esc(Assessment.conditions(v))+'</p><p>Answer '+v.answer+' · confidence '+v.confidence+'%</p><p>'+esc(v.explanation)+'</p><p>'+esc(Assessment.feedback(v))+'</p>')).join('')||'<p>No checks yet.</p>')+'</div><aside>'+
          box('Evidence by skill',link('profile/'+u.id,'Inspect evidence & misconceptions →')+evidence.map(([name,state])=>'<p><b>'+name+'</b><br>'+state+'</p>').join('')+'<small>These are artifacts and calculations. Reasoning requires human review. The application does not issue mastery levels.</small>')+
          box('Study support',Campus.needs(u).map(v=>'<p>Foundation · '+lesson(v)+'</p>').join('')+lesson(u.id)+'<p>'+link('atlas/'+u.id,'Related ideas →')+'</p>')+'</aside></div>';
    }
    return {guide,atlas,history:timeline,seminar,assessment:dashboard,check};
  }
  globalThis.Academy={create,connections,disputes,history};
})();
