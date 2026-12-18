// Course-specific teaching and assessment. Guided attempts never issue a mastery event.
globalThis.Faculty=(()=>{
  const lessons={
    crossroads:{
      entry:['Two observers disagree on 3 of 10 trials. Give the fraction as a decimal.',.3,'Divide the part by the whole. One out of four equal parts is 1 ÷ 4 = .25. Multiply back by the whole to check.','On 20 trials the observers disagree 5 times. Fraction?',.25],
      setup:'Two accounts predict the same choice on 12 of 20 walks. For all other walks one predicts following a sign and the other a destination.',
      steps:[['How many walks separate the rules?',8,'Separate agreement from disagreement.','20 − 12 = 8.'],['What fraction can discriminate?',.4,'The denominator is every walk.','8 / 20 = .4.'],['Replace four agreeing walks with conflicts. New fraction?',.6,'Keep total exposure fixed.','12 of 20 can now discriminate. Accuracy still requires observing choices.']],
      task:'At a crossing, adults follow a painted line toward a familiar station. Write one investigable question per field. Design a conflict trial, randomize its position and name a nuisance variable. Explain how following the line could be compatible with either rule.',
      key:'Ask about attention, neural responses, cue priority, meaning of the symbol, local conventions and criteria for understanding. Reroute the line away from the destination in a virtual scene. Match visibility. Both rules fit the original path.',
      reading:['noba14','Read the experiments and correlational designs sections. Before reading, predict whether randomizing signs randomizes experience. Rewrite your crossing design to separate those factors.']},
    symbols:{
      entry:['A quarter of 40 contexts mention water. How many?',10,'One quarter means four equal groups. Divide the total by four. In 12 contexts one group has 3.','What is one quarter of 28?',7],
      setup:'In 100 invented passages “bank” refers to a river in 40. A clue occurs in half of river passages and one third of the other passages.',
      steps:[['River passages with the clue?',20,'Restrict to river passages before multiplying.','40 × .5 = 20.'],['All passages with the clue?',40,'Include the alternative meaning too.','20 + 60/3 = 40.'],['Among clue passages, river fraction?',.5,'Condition on seeing the clue.','20 / 40 = .5. It happens to equal the clue rate given river. Try another base rate.']],
      task:'A tone is a request in 30 of 90 exchanges. A nod follows 24 requests and 12 other exchanges. Specify an internal state, update it on a nod and give a different strategy that makes the same choice. Design a separating test.',
      key:'Represent two candidate intentions. Update 30/90 to 24/36. A fixed “nod means request” association also favors request. Change the prevalence while holding conditional nod rates fixed. A posterior chooser may switch while a fixed rule persists.',
      reading:['intro14','Read §3 on representation and computation. Before reading, say what could carry a candidate meaning. Compare the operations in your table to a rule operating on a symbol.']},
    levels:{
      entry:['Estimates 2, 4 and 9. What is the mean?',5,'Sum all estimates then divide by their count. For 1 and 7, 8/2 = 4. The deviations −3 and +3 cancel.','Mean of 2, 4, 12?',6],
      setup:'Two independent initial guesses are 4 and 12. Both people then move halfway toward the same original mean. The truth is 10.',
      steps:[['Initial mean?',8,'Give equal weight.','(4+12)/2 = 8.'],['Revised lower guess?',6,'Move only half of the gap to the mean.','4 + .5(8−4) = 6. The other becomes 10.'],['Absolute error of the new group mean?',2,'Separate distance from truth and distance from neighbors.','|8−10| = 2. Agreement increased without improving the mean.']],
      task:'A group uses a shared arrival board. Distinguish goal, procedure and realization. Prove whether moving everyone a third toward the mean preserves it. Design a test of the claim that the board belongs inside the cognitive system.',
      key:'Estimate arrival time. Average and update using marks and readers. New mean = ⅔ μ + ⅓ μ. Remove the board but match visible information via one-time messages. Loss of repeated access could impair performance. Counting the board as part requires an explicit integration criterion.',
      reading:['lorenz14','Before the results, predict whether agreement tracks accuracy. Find how group error and diversity are measured. Compare their group statistic with our arithmetic mean before drawing an analogy.']},
    functions:{
      entry:['Evaluate 2 + 3 × 4².',50,'A square multiplies a number by itself. Apply powers, then products, then addition. 1 + 2 × 3² = 1 + 2 × 9 = 19.','Evaluate 4 + 2 × 3².',22],
      setup:'A synthetic pulse rate r(t) = a + bt² starts at 5 events/s and reaches 23 events/s at t = 3 s.',
      steps:[['Baseline a in events/s?',5,'Set t to zero.','5 = a + b × 0.'],['Excess over baseline at 3 s?',18,'Remove the constant first.','23 − 5 = 18.'],['Find b in events/s³.',2,'The excess is spread over t squared.','18/9 = 2. Always substitute back.']],
      task:'A second detector reads 8 at 1 s and 23 at 2 s. Recover a and b with units. Choose a third time, state a competing linear prediction and specify a result that would challenge your model.',
      key:'Subtract the equations to get 3b = 15. Thus b = 5 events/s³ and a = 3 events/s. At 3 s predict 48 versus 38 for a line. Repeated rates near 38 with small uncertainty challenge this quadratic.',
      reading:['calcbook14','Inspect the function graphs before the sums. Identify the input and output units of your rate trace. Which product would have units of events?']},
    slope:{
      entry:['For r(t) = 3 + 2t², find r(2).',11,'Substitute the time before differencing. r(1) = 3 + 2 × 1 = 5. The 2 multiplies the square.','For that rule find r(3).',21],
      setup:'r(t) = 1 + 2t² events/s. Start at t = 2 s. Compare an interval of .5 s with an instant.',
      steps:[['Rate increment over .5 s?',4.5,'Subtract heights, including both endpoints.','13.5 − 9 = 4.5 events/s.'],['Average slope in events/s²?',9,'Divide by the elapsed time.','4.5/.5 = 9.'],['Limiting slope at the start?',8,'Expand the square before cancelling h.','2(4h+h²)/h = 8 + 2h → 8.']],
      task:'At 3 s compare the forward and centered differences of 4 + t² using a step of .5 s. Derive both for general h. Give a reason to prefer the forward estimate despite its bias.',
      key:'Forward gives 6+h or 6.5 events/s². Centered gives [(3+h)²−(3−h)²]/(2h) = 6. A forward estimate is possible at a boundary with no earlier data. Noise also grows relative to small differences.',
      reading:['mitcalc14','Before the definition clip, sketch a chord as its endpoints meet. Watch Definition of Derivative or read its transcript. Derive the slope at 1 s without substituting zero into a denominator.']},
    tangent:{
      entry:['For 2 + 3t², what is the instantaneous slope at 2 s?',12,'Subtract at t+h and t. Only 6th + 3h² remains. Divide by h and shrink it. The surviving term is 6t.','For that rule give the slope at 3 s.',18],
      setup:'Approximate r(2.5) from t = 2 using r(t) = 4 + 2t². The tangent has slope 8 events/s² there.',
      steps:[['Predicted increment for .5 s?',4,'Slope is change per second.','8 × .5 = 4.'],['Predicted total rate?',16,'Restore the starting height.','12 + 4 = 16 events/s.'],['Actual rate minus prediction?',.5,'Isolate the omitted quadratic term.','2 × .5² = .5 events/s.']],
      task:'For 8 + 4t² at 1 s, find the largest symmetric step keeping absolute rate error at most .04. Demonstrate both signs and explain why this bound might fail on biological recordings.',
      key:'4h² ≤ .04 gives |h| ≤ .1 s. At .9 and 1.1 s predictions 11.2 and 12.8 miss by +.04 each. Drift, noise or different curvature invalidates a deterministic guarantee.',
      reading:['grad14','Sketch the tangent first. Use the small-step picture to locate a piece lost when approximating change by a line. Derive how that piece scales when the step triples.']},
    integral:{
      entry:['A constant rate of 6 events/s lasts .25 s. Expected count?',1.5,'Multiply rate by duration. The seconds cancel. An expected count may be fractional even when every observed count is whole.','10 events/s over .12 s?',1.2],
      setup:'A counter follows r(t) = 2 + 3t² from 0 to 2 s. Use two one-second panels. The three heights are 2, 5 and 14 events/s.',
      steps:[['Left sum in events?',7,'Pick each panel’s earlier endpoint.','1 × (2+5) = 7.'],['Right sum?',19,'Move each sample to the later end.','1 × (5+14) = 19.'],['Exact expected count?',12,'Find a cumulative function with derivative r and initial value zero.','2t + t³ gives 12 at 2 s. The endpoint average 13 exceeds it.']],
      task:'Use four equal panels for 1 + 3t² on [0,2]. Bound the count, verify an exact answer by differentiating and identify a curve that shares all sampled heights but has a different area.',
      key:'Left 7.25 and right 13.25 events. t + t³ gives 10. A straight segment between every pair preserves the samples and monotonicity but gives 10.25. No claim of exactly ten observed events follows.',
      reading:['sand14','Predict what a short extra interval adds. Follow the velocity example through the narrow strip argument. Recast it in events and seconds. Why must the initial count be specified?']}
  };
  const connections={
    ions:['rest14','Before reading, sketch how the two forces on potassium oppose each other. After the chapter, distinguish a changed gradient from a changed conductance in the lab.','relax','Connect passive current to time'],
    selection:['attention14','Predict whether reporting only correct trials could distort an attention comparison. After reading, specify a load manipulation and a separate response measure.','censoring','Trace decisions lost at a deadline'],
    features:['network14','Predict whether a stack of linear transformations alone can solve XOR. Inspect the activation examples and identify which operation breaks linearity.','readout','Contrast a neural decoder with a classifier'],
    logicform:['classical14','Before the semantics discussion, write a conditional and its converse. Find a valuation separating them. Explain why a predictive brain signal might not be sufficient.','localize','Test a reverse inference'],
    phonology:['pairs14','Before reading, decide which contrast the four invented words support. Apply the chapter’s minimal-pair procedure to another comparison and explain what the transcription leaves out.','boundaries','Change units in a language model'],
    categories:['field14','Draft a coding frame before the fieldwork chapter. Compare it with a participant-centered description. Revise one borderline rule and predict how agreement changes.','meaning','Compare competing readings of one utterance'],
    paired:['nist14','Before the example, choose the unit and subtraction direction. Inspect how the reference standardizes differences. Reverse the subtraction and explain which quantities keep their sign.','resampling','Resample complete pairs']
  };
  const courses={
    intro:{
      project:'How does a traveler interpret a warning icon?',
      brief:'Choose a local symbol. Design a paper study comparing two readings. Frame six questions and a test where habit and a goal conflict. Use the sign simulation to compare two settings. Construct a frequency table for each reading, calculate an update and predict a case where the rule fails. Explain what changes if a group shares an external display. Separate task, procedure and physical carrier. Write 600–900 words with sources, limitations and an ethical alternative to observing people. Do not collect personal data.',
      review:'Require six distinct testable or argumentative questions, two diverging predictions, a correctly normalized table, recorded conditions, a defensible boundary and an unresolved alternative. Example fragment. A flashing bell might mean evacuate or wait. Of 40 evacuations and 60 waits, flashes on 20 and 10 imply 20/30 evacuations given a flash. A fixed response agrees here. Reverse the base rates far enough to separate the rules. Shared signage can redistribute memory demands without proving a group mind.',
      forms:[
        [['A shopper chooses a bright label. In 18 of 24 displays brightness and brand familiarity coincide. Fraction separating the two rules? Pose six disciplinary questions, specify opposite predictions and control one confound.',.25,'6/24. Consider visual response, attention, decision rule, what counts as preference, label meaning and learned brand conventions. Randomize brightness within brands and counterbalance position.'],
         ['In 80 alerts, 50 are urgent. A double tone occurs for 20 urgent and 5 other alerts. Urgent fraction given double tone? Specify a representation, update and rival mechanism with a separating test.',.8,'20/25. Raise urgency weight from 50/80 after the tone. Vary the base rate while holding tone probabilities fixed. A fixed double-tone response need not adapt.'],
         ['Two estimates, 10 and 30, move a quarter toward their mean on a screen. Revised lower estimate? Explain all three levels, the mean and how to test a boundary claim.',12.5,'10 + .25 × 10. Estimate a quantity by weighted averaging, implemented by people and display. The gains cancel. Remove persistent access while matching initial information. Dependence alone does not settle constitution.']],
        [['A reader points at a colored word. Ink and meaning conflict in 14 of 40 trials. Fraction separating literal color naming from reading? Form six questions and specify a balanced comparison.',.35,'14/40. Ask about sensory channels, interference, priority rule, criteria for reading, word meaning and local literacy. Swap colors across the same words. A conflicting red word printed blue separates spoken red from blue.'],
         ['Of 120 gestures, 30 are greetings. Smiles accompany 18 greetings and 27 others. Fraction of greetings among smiles? Represent a hypothesis and test an alternative to frequency-based updating.',.4,'18/45. Update greeting weight from .25 to .4. A smile heuristic may persist despite changes in local rates. Vary the rates with matched cues.'],
         ['Peers estimate 6 and 18 minutes. Each goes two thirds toward their original mean. Revised higher estimate? Contrast levels, justify a system boundary and explain whether accuracy improved.',14,'18 − 4. Estimate duration, compute a simultaneous weighted average, implement in conversation or marks. A shared ledger that people repeatedly consult may merit inclusion under an integration criterion. Mean stays 12. Without truth we cannot infer individual improvement.']]
      ]},
    calculuslab:{
      project:'Can a rate trace determine a total?',
      brief:'Set the curve lab to two positive curvatures. Record the parameters and predict which tangent will fail first for a fixed error tolerance. For one trace, hide the parameters and recover them from two heights. Derive a tangent and maximum step. Bound expected events from 0 to 2 s using 2 and 4 panels. Implement left and chord sums with pseudocode or Python. Plot absolute errors, verify the exact answer by differentiation, and explain how interpolation and a noisy sensor limit the inference. Submit the trace, derivation and reproducible procedure.',
      review:'Require units, recovered rule, difference quotient, error bound, working algorithm checked by hand, two resolutions, exact primitive and a rival explanation. Reference fragment for 3 + 3t². At 1 s the tangent slope is 6 and error is 3h². Accumulate width times each left height, or width times each neighboring mean. Exact count 14. Left estimates 9 and 11.25. Chords give 15 and 14.25. A different curve through the samples can change the total.',
      forms:[
        [['A synthetic sensor follows a + bt². It reads 9 events/s at 1 s and 33 at 3 s. Find b. Recover a, justify units and propose a sample separating a line.',3,'24/8 = 3 events/s³. a = 6 events/s. At 2 s predict 18 versus 21 on the line.'],
         ['For 5 + 4t² find the instantaneous slope at 1.5 s. Derive it from a finite difference with units.',12,'4(3h+h²)/h = 12+4h for nonzero h. Limit 12 events/s².'],
         ['For 7 + 2t² at 3 s, find the largest positive step in seconds with tangent error ≤ .32 events/s. Write the tangent and derive the bound.',.4,'25 + 12h. Residual 2h² ≤ .32 gives h ≤ .4. This assumes the quadratic persists.'],
         ['For 3 + 6t² on [0,2] give the exact expected count. Bound with two panels, verify by differentiation and distinguish an observation.',22,'3t + 2t³ differentiates to the rate. Heights 3, 9, 27 give bounds 12 and 36. A single count can differ.']],
        [['A modeled firing rate a + bt² reaches 16 at 2 s and 52 at 4 s. Find a. Report b and units and a discriminating prediction.',4,'36/12 gives b = 3 events/s³ and a = 4 events/s. At 3 s the quadratic predicts 31 versus 34 on the chord.'],
         ['For 8 + 1.5t² at 4 s give the forward secant slope over .2 s. Derive the limit and explain the difference.',12.3,'1.5(8+h) gives 12.3 events/s². Curvature adds .3 above the limiting 12.'],
         ['For 1 + 5t² at 2 s, report the actual rate minus the tangent prediction a quarter second earlier. Derive and give units.',.3125,'Tangent gives 21−5 = 16 events/s. The omitted 5h² is positive for either sign of h.'],
         ['For 4 + 3t² from 1 to 3 s compute the exact expected count. Bound by unit panels and explain why matching samples cannot prove the model.',34,'4t + t³ gives 39−5 = 34. Heights 7, 16, 31 give 23 and 47. Straight chords preserve the heights and give 35.']]
      ]}
  };
  const accuracy=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<=.0010000001;
  const day=86400000;
  function figure(id,n){
    // Each mark has a textual equivalent alongside the control.
    let shapes='',caption='';
    const f=v=>Number(v.toFixed(4));
    if(['crossroads','symbols','levels'].includes(id)){
      const vals=id==='crossroads'?[20-n,n]:id==='symbols'?[2*n,20-n]:[4+4*n/20,12-4*n/20];
      const labels=id==='crossroads'?['Agree','Conflict']:id==='symbols'?['River','Other']:['Lower','Higher'];
      caption=id==='crossroads'?n+' conflicts out of 20. Diagnostic share '+n/20+'.':
        id==='symbols'?'Clue counts in a new corpus with '+n+' river groups of three and '+(20-n)+' other groups of three. Two per river group and one per other group carry the clue. River share given clue '+f(vals[0]/(20+n))+'.':
        'Move '+5*n+'% toward the mean. The mean stays 8. Distance between estimates '+f(vals[1]-vals[0])+'.';
      shapes=vals.map((v,i)=>{const w=v*({symbols:6,levels:20,crossroads:12}[id]);
        return '<text x="5" y="'+(45+65*i)+'">'+labels[i]+'</text><rect x="87" y="'+(22+i*65)+'" width="'+w+'" height="30" fill="'+(i?'#9f482d':'#285d4c')+'"/><text x="'+(97+w)+'" y="'+(45+i*65)+'">'+f(v)+'</text>';}).join('');
    }else{
      const rate=x=>2+3*x*x,X=x=>35+160*x,Y=y=>150-y*9;
      const line=(x,y,a,b)=>'<path d="M'+X(x)+' '+Y(y)+' L'+X(a)+' '+Y(b)+'" stroke="#ac482b" stroke-width="2" stroke-dasharray="5 3"/>';
      if(id==='integral'){
        const h=2/n;let sum=0;
        for(let i=0;i<n;i++){
          const v=rate(i*h);sum+=v*h;
          shapes+='<rect x="'+X(i*h)+'" y="'+Y(v)+'" width="'+160*h+'" height="'+9*v+'" fill="#cfdfd2" stroke="#285d4c"/>';
        }
        caption=n+' equal panels. Lower sum '+f(sum)+' events, upper '+f(sum+12*h)+'. Observe both converge toward 12.';
      }else if(id==='functions'){
        shapes='<circle cx="'+X(n/10)+'" cy="'+Y(rate(n/10))+'" r="6" fill="#ac482b"/>';
        caption='t = '+n/10+' s. Baseline 2 plus '+f(3*(n/10)**2)+' gives '+f(rate(n/10))+' events/s.';
      }else{
        const h=n/20,v=rate(1+h);
        const dot=(x,y)=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="4" fill="#9f482d" stroke="#fff"/>';
        const run=1+h;
        shapes=(id==='slope'?line(.5,5-.5*(6+3*h),2,11+3*h):line(.5,2,2,11)+line(run,5+6*h,run,v))+
          dot(1,5)+dot(run,v)+(id==='tangent'?dot(run,5+6*h):'');
        caption='Step '+h+' s from t = 1 s. '+(id==='slope'?'Dashed line through both points. Chord slope '+f((v-5)/h)+' events/s². Compare the limit 6.':'Tangent predicts '+f(5+6*h)+', actual '+f(v)+'. Gap '+f(3*h*h)+' events/s.');
      }
      if(id==='integral')shapes+='<path d="M35 132 Q195 132 355 24" stroke="#285d4c" stroke-width="3" fill="none"/>';
      shapes='<path d="M35 4V150H365" stroke="currentColor" fill="none"/><path d="M35 132 Q195 132 355 24" stroke="#285d4c" stroke-width="3" fill="none"/><text x="11" y="28">14</text><text x="34" y="170">0</text><text x="189" y="170">1</text><text x="347" y="170">2 s</text><text x="50" y="25">2 + 3t² events/s</text>'+shapes;
    }
    return '<svg viewBox="0 0 385 180" role="img" aria-label="'+caption+'">'+shapes+'</svg><p>'+caption+'</p>';
  }

  function create(ui){
    const {esc,get,details,link,field,save,render,date,tag,title,box}=ui;
    const p=s=>'<p>'+esc(s)+'</p>';
    function parse(key){
      try{return JSON.parse(get().notes[key]);}catch{return null;}
    }
    function store(key,obj){get().notes[key]=JSON.stringify(obj);save();}
    const num=label=>'<label>'+esc(label)+'<input type="number" name="value" step="any" required></label>';
    function practice(id,i){
      const d=lessons[id],entry=d.entry,q=i<0?entry[i===-2?3:0]:d.steps[i][0];
      return '<form data-coach-unit="'+id+'" data-part="'+i+'">'+num(q)+'<div class="actions"><button class="btn">Check step</button></div><div role="status"></div>'+
        (i<0?details('Teach this first',p(entry[2])):details('Show a hint',p(d.steps[i][2]))+details('Show the calculation',p(d.steps[i][3])))+'</form>';
    }
    function prepare(u){
      const id=u.id;
      if(!lessons[id])return '';
      return '<section class="example readiness">'+tag('Before you begin · ungraded')+'<h2>Check your starting point</h2>'+practice(id,-1)+
        '<details class="retry"><summary>Try a different case</summary>'+practice(id,-2)+'</details></section>';
    }
    function guided(u){
      const id=u.id,d=lessons[id];
      if(!d){
        const other=connections[id];
        return other?readAlong(other[0],other[1])+link('unit/'+other[2],other[3]+' →'):'';
      }
      const label=({crossroads:'Conflicting walks',symbols:'River groups out of 20',levels:'Steps toward agreement · 5% each',functions:'Time in tenths of a second',integral:'Number of panels'})[id]||'Step in twentieths of a second';
      return '<section class="example sequence">'+tag('Work it out · constructed case')+'<h2>Predict each step</h2>'+p(d.setup)+
        d.steps.map((s,i)=>'<details '+(i?'':'open')+'><summary>0'+(i+1)+' · '+esc(s[0])+'</summary>'+practice(id,i)+'</details>').join('')+
        '<h3>Change the conditions</h3>'+p('New case. Predict what will stay fixed before moving the control.')+
        '<label>'+label+'<input type="range" data-shape="'+id+'" min="'+(['slope','tangent','integral'].includes(id)?1:0)+'" max="20" value="10"></label><div class="derivation" aria-live="polite">'+figure(id,10)+'</div></section>'+readAlong(...d.reading);
    }
    function assignment(u){
      const d=lessons[u.id];
      if(!d)return ({paired:link('compute/science/grades','Audit real grade records →'),features:link('compute/science/samples','Learn scientific Python →'),boundaries:link('compute/science/tally','Build a transition counter →'),learning:link('compute/science/arrays','Test prediction error in Python →')})[u.id]||'';
      const id=['levels','symbols','crossroads'].includes(u.id)?'intro':'calculuslab';
      return box('Independent problem',field('solo-'+u.id,d.task,5)+
        details('Self-review after writing',p('Check the reasoning, assumptions, units or evidence and a limit. Revise and keep the first attempt. Ask a reader to challenge your weakest step.')+p(d.key))+
        (u.id==='integral'?link('compute/science/areas','Numerical extension · Python →')+' · ':'')+link('course/'+id,'Project & transfer assessment →'));
    }
    const key=(id,i)=>'oral-'+id+'-'+i;
    function read(id,i){
      const r=parse(key(id,i));
      if(r&&Number.isSafeInteger(r.at)&&r.at>0&&r.at<8640000000000000-day*7&&typeof r.aid==='boolean'&&['low','medium','high'].includes(r.confidence)&&Array.isArray(r.answers)&&r.answers.length===courses[id].forms[i].length&&r.answers.every(a=>Array.isArray(a)&&Number.isFinite(a[0])&&typeof a[1]==='string'))return r;
    }
    function state(id){
      const a=read(id,0),b=read(id,1);
      return {a,b,i:a?1:0,due:a?a.at+7*day:0,label:b?'Review both submissions':a?Date.now()>=a.at+7*day?'Delayed transfer due':'New case opens '+date(a.at+7*day):'Take the transfer assessment'};
    }
    function overview(c){
      if(!Object.hasOwn(courses,c.id))return ({computation:link('compute/science/samples','Start with Python fundamentals →'),estimation:link('compute/science/grades','Empirical assignment · paired grades →')})[c.id]||'';
      const d=courses[c.id];
      return '<section class="course-work">'+tag('Independent project · '+(c.id==='intro'?'2–4':'3–5')+' hours estimated')+'<h2>'+d.project+'</h2>'+
        details('Project brief and submission',field('thesis-'+c.id,d.brief,8)+details('Review criteria and example',p(d.review))+
          (c.id==='calculuslab'?link('compute/science/areas','Numerical methods notebook →'):link('questions','Compare disciplinary explanations →')))+
        '<p>After all lessons and the project, explain your reasoning on two new cases a week apart. '+link('defense/'+c.id,state(c.id).label+' →')+'</p></section>';
    }
    function history(id,i,r){
      const qs=courses[id].forms[i];
      return box((i?'Delayed':'Initial')+' submission',p(date(r.at)+' · '+(r.aid?'Assisted':'Unaided by self-report')+' · '+r.confidence+' confidence')+
        qs.map(([q,v,k],j)=>{
          const [n,answer]=r.answers[j];
          return '<h3>'+esc(Degree.unit(StudyProgram.courses.find(c=>c.id===id).units[j]).title)+'</h3>'+p(q)+p('You entered '+n+' · '+(accuracy(n,v)?'within tolerance':'recheck the calculation')+' · reference '+v)+p(answer)+details('Compare reasoning after submission',p(k));
        }).join('')+field('feedback-'+id+'-'+i,'Human review · For each case mark supported, revise or insufficient evidence. Require a correct derivation or explicit evidence chain, all requested contrasts, appropriate units and limits. Name a failed assumption.',4));
    }
    function defense(id){
      if(!Object.hasOwn(courses,id))return title('Assessment','Unknown course','Choose one of the courses below.')+link('catalog','Browse courses');
      const c=StudyProgram.courses.find(c=>c.id===id),{a,b,i,label,due}=state(id);
      const active=!b&&Date.now()>=due;
      return link('course/'+id,'← '+c.title)+'<div class="prose">'+title('Cumulative transfer · '+c.title,b?'Review the evidence':i?'Delayed application':'Defend your reasoning','Attempt after the independent project, without notes or help. Report assistance honestly. Only the arithmetic is checked (±.001). A human must assess the argument. Neither submission grants mastery.')+
        (active?'<form id="oral" data-course="'+id+'" data-index="'+i+'">'+p('One submission per case on this device. Finish before leaving this page. Drafts here are not saved. The second form opens seven days after the first.')+
          courses[id].forms[i].map(([q],j)=>box('0'+(j+1)+' · '+Degree.unit(c.units[j]).title,p(q)+num('Numeric answer')+'<label>Explain and justify<textarea name="reason" rows="4" required maxlength="1200"></textarea></label>')).join('')+
          '<label>Confidence<select name="confidence" required><option value="">Choose</option><option>low</option><option>medium</option><option>high</option></select></label><label>Conditions<select required name="aid"><option value="">Choose</option><option value="yes">I used help or knew the case</option><option value="no">New case without assistance</option></select></label><button class="btn primary">Submit & review</button><p role="alert"></p></form>':
          '<h2>'+esc(label)+'</h2>'+(b?history(id,1,b):'')+(a?history(id,0,a):''))+'</div>';
    }
    function submit(f){
      if(f.id==='oral'){
        const id=f.dataset.course,{b,i,due}=state(id);
        if(b||+f.dataset.index!==i||Date.now()<due){render();return true;}
        const data=new FormData(f),argumentsList=data.getAll('reason');
        const answers=data.getAll('value').map((s,j)=>[Number(s),argumentsList[j].trim()]);
        if(answers.some(([x,s])=>!s||!Number.isFinite(x))){f.querySelector('[role=alert]').textContent='Enter a number and explain every step.';return true;}
        store(key(id,i),{at:Date.now(),aid:data.get('aid')==='yes',confidence:data.get('confidence'),answers});
        render();return true;
      }
      if(!f.dataset.coachUnit)return false;
      const id=f.dataset.coachUnit,i=Number(f.dataset.part),d=lessons[id];
      const [q,answer,hint,explanation]=i<0?[d.entry[i===-1?0:3],d.entry[i===-1?1:4],d.entry[2]]:d.steps[i];
      const v=f.elements.value.valueAsNumber,ok=accuracy(v,answer);
      const last=parse('step-'+id),attempt=last?.i===i&&Number.isSafeInteger(last.count)?last.count+1:1;
      store('step-'+id,{i,v,count:attempt});
      f.querySelector('[role=status]').textContent=ok?'Correct. '+(explanation||'Continue when ready.'):'Recheck '+v+'. '+hint+(attempt>1?' '+(explanation||'Review the entry example, then retry.'):'');
      if(i===-1&&!ok)f.closest('.readiness').querySelector('.retry').open=true;
      if(ok&&i>=0&&i<2)f.parentElement.nextElementSibling.open=true;
      return true;
    }
    function tutor(u,m){
      const d=lessons[u?.id];
      if(!d)return;
      const names=Inquiry.modes,r=parse('step-'+u.id);
      m[names[5]]=p(d.entry[2])+p('Check again. '+d.entry[3])+m[names[5]];
      m[names[11]]=p(d.task)+details('Compare after solving',p(d.key))+m[names[11]];
      if(!r||![-2,-1,0,1,2].includes(r.i)||!Number.isFinite(r.v))return;
      const [q,v,h,a]=r.i<0?[d.entry[r.i===-1?0:3],d.entry[r.i===-1?1:4],d.entry[2]]:d.steps[r.i];
      const info=p(q+' Last entry '+r.v+'. Attempts in this step · '+r.count+'.');
      m[names[3]]=info+p(accuracy(r.v,v)?'This number checks out. Can you justify the denominator or units on a different example?':h)+(r.count>1&&a?p(a):'');
      m[names[1]]=info+p(h)+(a?details('Explain directly',p(a)):'');
    }
    function python(id){
      const d=PythonPath[id],log=parse('log-science-'+id),out=log?.[0]?.out;
      const diagnosis=typeof out==='string'&&out.match(/(NameError|TypeError|IndexError|ZeroDivisionError|SyntaxError|ValueError|AssertionError|IndentationError)/);
      const hints={NameError:'Check spelling and run the cell that binds this name first.',TypeError:'Print the type of each input just before the operation.',IndexError:'Compare the requested index with length minus one.',ZeroDivisionError:'Trace the denominator before dividing. What should the empty case return?',SyntaxError:'Inspect the previous line for a missing bracket, quote or colon.',ValueError:'Check the domain and shape of each input.',AssertionError:'Print expected and actual on the smallest failing case.',IndentationError:'Align statements in the block using spaces.'};
      return {'Teach me':d.lesson.map(p).join(''),'Trace the code':p(d.predict)+p('Write the state after each line before running it. Compare the first point of disagreement.'),'Debug my run':p(diagnosis?'Latest stored output mentions '+diagnosis[0]+'. '+hints[diagnosis[0]]:'No recognized exception in the latest saved run. A successful run may still implement the wrong rule.')+p(d.debug),'Prior study':d.need?link('unit/'+d.need,Degree.unit(d.need).title):p(d.lesson[0]),'Test my work':p(d.assignment)+details('Reference checks',p(d.check))};
    }
    function enhance(page){
      if(!['today','transcript'].includes(page))return;
      for(const id of Object.keys(courses)){
        const {a,label}=state(id);
        if(a)document.querySelector('main').insertAdjacentHTML('afterbegin','<p>'+link('defense/'+id,StudyProgram.courses.find(c=>c.id===id).title+' · '+label)+'</p>');
      }
    }
    const report=()=>Object.keys(courses).map(id=>[0,1].map(i=>{
      const r=read(id,i);
      return r?'### '+id+' · '+date(r.at)+' · '+(r.aid?'assisted':'unaided by self-report')+' · '+r.confidence+' confidence\n'+r.answers.map(([x,s],j)=>courses[id].forms[i][j][0]+'\n'+x+' · '+s).join('\n'):'';
    }).join('\n')).join('\n');
    return {prepare,guided,overview,assignment,submit,tutor,python,enhance,report,defense};
  }
  return {lessons,courses,connections,figure,create,accuracy};
})();
