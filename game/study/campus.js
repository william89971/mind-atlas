// Curriculum graph is independent of the renderer. Cross-course prerequisites supplement local lesson order.
(() => {
  const {sequence,unit,course,milestones}=Degree;
  const {units,version}=StudyProgram;
  const {dependencies,projects}=CollegeCatalog;
  const departments=[
    ['Neuroscience','neuro neuralmath decode','Explain neural signals from ionic gradients to dynamical models. Test a simulation against an analytical solution.','solver','Hodgkin–Huxley dynamics, neuroanatomical localization practical, population recording analysis'],
    ['Cognitive Psychology','psych decisions memory inferences origins','Distinguish response policy, memory and evidence quality using response distributions and controlled comparisons.','diffusion','Longitudinal development, emotion, psychometrics and individual differences'],
    ['Computer Science & AI','computation vectors informationlab decode','Implement learning rules. Check predictions on held-out inputs and prove when an update is stable.','projection','Search algorithms, transformers, cognitive architectures and formal computation'],
    ['Philosophy','mind choice inferences','Construct a countermodel, reconstruct a rival argument and defend a decision rule under explicit premises.','utility','Personal identity, free will and a sustained metaphysics seminar'],
    ['Linguistics','language parsinglab origins','Construct and compare grammars, interpret ambiguity and account for the cost of parsing.','chart','Morphological analysis, bilingual acquisition, neurolinguistics and field phonetics'],
    ['Anthropology & Cultural Cognition','culture collective origins','Separate copying from selection and shared environment. Audit local meanings before comparing groups.','walk','Human evolution, ethnographic field methods and cross-cultural measurement']
  ];
  const centers=[
    ['Mathematics & Quantitative Reasoning','Derive a model from a rate, a probability table or a vector.','course/calculuslab','Calculus','course/informationlab','Probability','course/vectors','Linear algebra'],
    ['Scientific Research Methods','Defend a causal contrast and its unit of analysis.','course/estimation','Research design','course/signal','Signal detection','recall','Randomized recall'],
    ['Computational Modeling Institute','Implement a model, test boundary cases and reproduce a numerical result.','compute','Python notebook','compute/js','JavaScript notebook','code/linearfit','Decoder project'],
    ['Cognitive Science Research Library','Connect a claim to its source and write a critical response.','library','Readings & terms','paper/diffusionpaper','Model review','history','Historical atlas'],
    ['Interdisciplinary Research Center','Use multiple levels of explanation in one investigation.','questions','Research questions','seminar','Debate','project','Research plan'],
    ['Experimental Science Laboratories','Change one variable and explain a difference.','bench','Paired experiment','lab','Model collection','search','Visual search'],
    ['Academic Assessment Center','Calibrate confidence, test transfer and prepare a defense.','assessment','Diagnostics','challenge','Mixed assessment','transcript','Transcript'],
    ['Open Resources & Contributions','Create a portable assignment and inspect its prerequisites.','builder','Teaching studio','coverage','Coverage ledger','contribute','Review workflow']
  ];
  const berkeley='intro calculuslab informationlab computation estimation neuro psych signal mind language culture vectors decisions memory collective parsinglab neuralmath choice decode inferences origins'.split(' ');
  function order(notes) {
    const ids=notes.program==='berkeley'?berkeley:sequence.map(c=>c.id);
    const track=ids.filter(k=>notes['track-'+k]==='yes');
    const focus=ids.includes(notes.focus)?notes.focus:ids[0];
    return [...new Set([focus,...track,...ids])].map(k=>sequence.find(c=>c.id===k));
  }
  const needs=u=>[...u.requires,...(dependencies[u.id]||[])];
  function visit(u,done=new Set(),active=new Set()){
    if(!u||active.has(u.id))throw Error('Missing or cyclic prerequisite');
    if(done.has(u.id))return done;
    active.add(u.id);
    for(const k of needs(u))visit(unit(k),done,active);
    active.delete(u.id);done.add(u.id);return done;
  }
  function graph(data) {
    const record=u=>{
      const r=Assessment.record(data,u.id),s=StudyCore.progress(data,u);
      const independent=!!r.last&&Assessment.correct(r.last)&&!r.last.helped&&!r.repeat&&!r.ambiguous;
      return {id:u.id,course:course(u.id).id,objective:u.objective,stage:u.stage,prerequisites:needs(u),concepts:StudyTerms.filter(t=>t[3]===u.id).map(t=>t[0]),readings:u.refs,lab:u.lab,program:u.code,
        assignment:Practicum.cases[course(u.id).id][0],assessment:u.tasks[2][0],implementation:'implemented',technicalChecks:'registry, reference program and route smoke tests',scientificReview:false,independentEvaluation:false,
        evidence:{practice:s.level,comparison:s.compared,defenseDraft:s.written,freshCalculation:independent,delayed:independent&&r.delayed}};
    };
    return {version,standards:AcademicStandards,pathways:Pathways.targets,workshops:Depth.index(),departments,centers,programs:{berkeley,personal:order(data.notes).map(c=>c.id)},courses:sequence.map(c=>({...c,project:projects[c.id]||Practicum.cases[c.id][6]})),lessons:units.map(record),connections:Academy.connections,examinations:milestones};
  }
  function art(i){
    const paths=Array.from({length:17},(_,j)=>{
      const d=Array.from({length:91},(_,k)=>{
        const t=k/90,u=2*Math.PI*t,y=48+j*2.5;
        return (k?'L':'M')+[i===0?[320*t,y+12*Math.sin(u*2+j*.14)-54*Math.exp(-((t-.54-j*.004)**2)*620)]:
          i===1?[320*t,66+44*Math.sin(u*(1+j*.025)+j*.25)*t]:
          i===2?[320*t,82-j*2.6*Math.tanh((t-.5)*9)-j*2]:
          i===3?[160+100*Math.sin(u+j*.12),58+38*Math.sin(2*u+j*.35)]:
          i===4?[320*t,56+(j-8)*5*Math.abs(Math.cos(u*1.5))]:
          [160+(80+24*Math.cos(5*u+j*.18))*Math.cos(u),57+(40+10*Math.cos(5*u+j*.18))*Math.sin(u)]][0].map(n=>n.toFixed(1)).join(' ');
      }).join('');
      return '<path opacity=".72" stroke="'+(j<9?'#c3a5ff':'#77e9da')+'" d="'+d+'"/>';
    }).join('');
    return '<svg viewBox="0 0 320 114" aria-hidden="true" fill="none">'+paths+'</svg>';
  }
  function create(ui){
    const {get,link,esc,title,box,button,field,text,details,tag,pill,date,save,render,download}=ui;
    const task=(r,l)=>link(r,l,'btn');
    const nav=()=>'<div class="actions">'+task('campus','Departments & centers')+task('program','My program')+task('standards','Skills & gaps')+task('coverage','Coverage')+task('challenge','Mixed assessment')+'</div>';
    const strip=()=>'<div class="actions">'+link('work','Research workshops','btn primary')+link('paths','Research pathways')+link('standards','Skills & gaps')+link('catalog','All courses')+link('program','Plan my studies')+link('compute','Python notebook')+link('bench','Paired experiment')+'</div>';
    function campus() {
      return title('Mind Atlas  /  Independent study','Six ways into the mind','Choose a department or start with a question. Each path links an introduction, a quantitative investigation and a case for independent analysis.')+strip()+
        '<div class="directory schools">'+departments.map(([name,ids,aim,lab],i)=>'<section class="block">'+art(i)+tag('Department  /  0'+(i+1))+'<h2>'+esc(name)+'</h2><p>'+aim+'</p><div class="sources">'+
        ids.split(' ').map(k=>link('course/'+k,sequence.find(c=>c.id===k).title+' →')).join('')+link('lab/'+lab,StudyModels.labs[lab].title+' ↗')+link('work/'+ids.split(' ')[0],Workshops[ids.split(' ')[0]].name+' · workshop →')+link('practicum/'+ids.split(' ')[1],'Independent case →')+'</div></section>').join('')+'</div>'+
        '<h2 class="centerhead">Research & teaching centers</h2><div class="directory">'+centers.map(([name,aim,...routes])=>box(name,'<p>'+aim+'</p><div class="sources">'+routes.map((r,i)=>i%2?'':link(r,routes[i+1]+' →')).join('')+'</div>')).join('')+'</div>';
    }
    function coverage(){
      const g=graph(get());
      return title('Curriculum register  /  '+version,'Coverage & evidence','All instructional materials are drafts. Technical checks cover registration, example calculations and browser routes. Independent scientific review and learner outcome evaluation remain open for every lesson.')+nav()+
        '<p>'+g.courses.length+' courses · '+g.lessons.length+' lessons · '+g.lessons.filter(u=>u.evidence.freshCalculation).length+' latest independent, distinct diagnostic successes. No credential or equivalence is implied.</p>'+button('graph-export','Export competency graph · JSON')+
        box('Implemented course sequences',sequence.map(c=>details(c.title,c.units.map(k=>{
          const u=g.lessons.find(v=>v.id===k);
          return '<article class="record">'+link('unit/'+k,unit(k).title)+'<p>'+esc(u.objective)+'</p>'+pill(u.evidence.freshCalculation?'Independent calculation':'Calculation unconfirmed')+' '+link('profile/'+k,'Review evidence')+'<p>Prerequisites · '+(u.prerequisites.map(x=>link('unit/'+x,unit(x).title)).join(', ')||'None')+'</p></article>';
        }).join(''))).join(''))+box('Partial coverage & planned extensions',departments.map(([n,,,l,f])=>'<p><b>'+esc(n)+'</b> · Partial pathway. Planned work includes '+f+'.</p>').join(''));
    }
    function program(){
      const data=get(),n=data.notes,w=Degree.weekly(data),p=Degree.plan(data),ordered=order(n);
      const all=new Set();
      for(const c of ordered)for(const k of c.units)visit(unit(k),all);
      const upcoming=[...p.due,...p.weak].flatMap(v=>[...visit(v.u)].filter(k=>k===v.u.id||!StudyCore.progress(data,unit(k)).level));
      const queue=[...new Set([p.u.id,...upcoming,...[...all].filter(k=>!StudyCore.progress(data,unit(k)).complete)])];
      const todo=ordered.find(c=>n['commitment-'+c.id]&&!n['revised-'+c.id]);
      const weeks=Array.from({length:4},(_,i)=>{
        const keys=queue.slice(i*w.target,(i+1)*w.target);
        return box('Week '+(i+1),keys.map(k=>'<p>'+link('unit/'+k,unit(k).title)+'<br><small>'+Assessment.record(data,k).state+' · '+StudyCore.progress(data,unit(k)).status+'</small></p>').join('')||link('milestone/independent','Prepare a research defense'));
      }).join('');
      return title('Academic planning','My program','Choose a starting course and electives. Due reviews take priority. The four-week preview schedules one focus per study day and recalculates as evidence arrives.')+nav()+
        '<div class="layout"><div>'+box('Next session','<p>'+esc(p.why)+'</p>'+link(p.steps[0][2],p.u.title+' →','btn primary')+(todo?'<p>'+link('practicum/'+todo.id,'Finish your case · '+todo.title)+'</p>':'')+
          '<p>'+link('today','Session length, frequency and goals →')+'</p>'+field('milestone-goal','My long-term research question',2))+
        box('Four-week preview',weeks)+box('Longer term',ordered.map(c=>'<p>'+link('course/'+c.id,c.title)+' · '+link('exam/'+c.id,'Exam')+' · '+link('practicum/'+c.id,'Case')+'</p>').join('')+link('milestone/independent','Independent defense →'))+'</div><aside>'+
        box('Program settings','<form id="curriculum"><label>Sequence<select name="program"><option value="general">General exploration</option><option value="berkeley"'+(n.program==='berkeley'?' selected':'')+'>Berkeley preparation</option></select></label>'+
          '<label>First priority<select name="focus">'+sequence.map(c=>'<option value="'+c.id+'"'+(p.focus===c?' selected':'')+'>'+esc(c.title)+'</option>').join('')+'</select></label>'+
          '<fieldset><legend>Move electives forward</legend>'+sequence.map(c=>'<label class="elective"><input type="checkbox" name="elective" value="'+c.id+'"'+(n['track-'+c.id]==='yes'?' checked':'')+'>'+esc(c.title)+'</label>').join('')+'</fieldset><button class="btn primary">Save program</button></form>')+
        box('Berkeley preparation','<p>Start with statistical thinking, calculus and programming. Add an overview, discrete mathematics and neuroscience, then build breadth across six distribution areas. The sequence here supplies selected practice, with gaps in discrete proofs, programming and calculus. It confers no credit and has no university affiliation.</p><p><a href="https://cogsci.berkeley.edu/undergraduate-program/major-program/degree-requirements">Official degree requirements ↗</a> · <a href="https://assist.org/">Check articulation ↗</a></p>')+'</aside></div>';
    }
    function profile(k){
      const u=unit(k)||unit('crossroads'),id=u.id,data=get(),s=StudyCore.progress(data,u),d=Assessment.record(data,id);
      const tests=text('test-'+u.code),direct=d.last&&!d.last.helped&&Assessment.correct(d.last)&&!d.ambiguous&&!d.repeat;
      const courseId=course(id).id;
      const exam=data.exams.find(e=>e.course===courseId);
      const transfer=exam && ExamForms.transfer(exam,id);
      const dimensions=[
        ['Exposure',text('seen-'+id)||s.level?'Lesson opened or practiced':'No visit logged','unit/'+id],
        ['Recognition','No separate recognition test','atlas/'+id],
        ['Recall',s.status+' · two rotating practice forms','unit/'+id],
        ['Explanation',s.written?'Defense drafted, review needed':'No lesson defense','unit/'+id],
        ['Mechanism',s.compared?'Two settings recorded, reasoning ungraded':'Compare two settings','unit/'+id+'/'+courseId+'/experiment'],
        ['Quantitative application',d.state+(direct?' · distinct unaided item':''),'check/'+id],
        ['Computation',tests==='passed'?'Linked program passed public examples locally':tests==='revisit'?'Revisit public examples':data.code[u.code]?'Code draft':'No linked attempt','code/'+u.code],
        ['Transfer',!exam?'First course exam still available':transfer===undefined?'No interpretable first exam calculation for this lesson':transfer?'First exam calculation correct':'Revisit the first exam calculation','exam/'+courseId],
        ['Critical evaluation',u.refs.some(key=>text('critique-'+key))?'Linked source critique drafted':'Read a linked source','paper/'+u.refs[0]],
        ['Synthesis',text('revised-'+courseId)?'Course case revised, awaiting review':'Integrate evidence in a course case','practicum/'+courseId]
      ];
      const misses=d.attempts.filter(r=>!r.helped&&!Assessment.correct(r)&&r.confidence>=80);
      return title('Personal evidence record',u.title,'These are different kinds of evidence. Shared programs and source critiques can support several topics. Only the specific numeric responses were scored.')+
        '<div class="layout"><div>'+box('Evidence by capability',dimensions.map(([a,b,r])=>'<div class="record">'+link(r,a+' →')+'<p>'+esc(b)+'</p></div>').join(''))+
        box('Self-review','<p>'+esc(u.write)+'</p><p>'+esc(text('reason-'+id)||'No response yet.')+'</p>'+details('Compare against the criteria','<p>'+esc(u.rubric)+'</p>'+field('selfreview-'+id,'Quote evidence for each criterion. Mark what needs revision and why.',4)))+'</div><aside>'+
        box('What needs attention?',(d.errors.length>=2?'<p>Possible distractor matches on '+d.errors.length+' distinct items. Review the latest one. '+esc(Assessment.resolve(d.errors.at(-1))[3])+'</p>':'')+
        '<p>'+misses.length+' incorrect unaided responses with at least 80% predicted success.</p><p>'+(d.exhausted?'Reader case available':d.ready?'Check again now':d.due?'Next diagnostic · '+date(d.due):'Try a baseline diagnostic')+'</p>'+task('check/'+id,'Open diagnostic')+
        needs(u).map(key=>'<p>'+link('unit/'+key,'Foundation · '+unit(key).title)+' · '+StudyCore.progress(data,unit(key)).status+'</p>').join(''))+
        box('Interpretation','<p>A distinct problem can use a familiar rule. Repeat attempts, visible tests and a written response cannot establish independent mastery. Scheduling and the confidence warning are instructional heuristics.</p>'+link('coverage','All topics →'))+'</aside></div>';
    }
    function challenge(){
      const n=get().checks.length;
      const courses=order(get().notes),start=n%courses.length;
      const chosen=[...courses.slice(start),...courses.slice(0,start)].map((c,i)=>unit(c.units[(n+i)%c.units.length])).filter(u=>Assessment.next(get(),u.id).available>0).slice(0,4);
      return title('Assessment center','Mixed assessment','A closed-hint set drawn from your course priorities. Each answer enters your diagnostic history. Submit the whole set to see solutions. Work without switching pages.')+
        (chosen.length?'<form id="mix" class="prose">'+chosen.map((u,i)=>{
          const d=Assessment.open(get(),u.id);
          return '<section class="block" data-task="'+u.id+'">'+tag(course(u.id).title)+'<h2>Problem '+(i+1)+'</h2><label>'+(d.practice?'Reopened practice · ':'')+esc(d.item[0])+'<input name="answer" required type="number" step="any" data-note="draftanswer-'+u.id+'" value="'+esc(text('draftanswer-'+u.id))+'"></label><label>Confidence · %<input name="confidence" type="number" min="0" max="100" required data-note="draftchance-'+u.id+'" value="'+esc(text('draftchance-'+u.id))+'"></label><label><input type="checkbox" name="aided" data-aid="'+u.id+'"'+(text('outside-'+u.id)==='yes'?' checked':'')+'> I used outside help on this problem.</label>'+field('explain-'+u.id,'Justify your answer for self-review.',2)+'</section>';
        }).join('')+'<button class="btn primary">Submit all answers</button></form><div id="mixresult" tabindex="-1"></div>':link('milestone/independent','Continue to the defense'));
    }
    function submit(form){
      if(form.id==='curriculum'){
        const f=new FormData(form),n=get().notes;
        for(const c of sequence)delete n['track-'+c.id];
        for(const k of f.getAll('elective'))n['track-'+k]='yes';
        n.program=f.get('program');n.focus=f.get('focus');save();render();return;
      }
      const results=Array.from(form.querySelectorAll('[data-task]'),e=>{
        return Assessment.submit(get(),e.dataset.task,e.querySelector('[name=answer]').valueAsNumber,
          e.querySelector('[name=confidence]').valueAsNumber,e.querySelector('[name=aided]').checked);
      });
      save();form.hidden=true;
      const out=document.getElementById('mixresult');
      out.innerHTML=box(results.filter(Assessment.correct).length+' / '+results.length+' calculations',results.map(r=>'<article class="record">'+link('profile/'+r.id,unit(r.id).title)+'<p>'+esc(Assessment.resolve(r)[0])+'</p><p>'+r.answer+' · confidence '+r.confidence+'%'+(r.helped?' · assisted':'')+' · '+esc(Assessment.conditions(r))+'</p><p>'+esc(Assessment.feedback(r))+'</p><p>'+esc(r.explanation)+'</p></article>').join('')+link('assessment','See all attempts →'));out.focus();
    }
    function contribute(){
      return title('Open Educational Resources','Contribute a learning experience','Start with a falsifiable prediction, a primary source or mathematical derivation and an example that defeats a tempting shortcut.')+
        box('Create a portable comparison','<p>Choose a model, vary a single control and share a JSON assignment. Ask another learner to reconstruct both runs and challenge the interpretation.</p>'+task('builder','Teaching studio'))+
        box('Review a contribution',field('review-source','Source and precise claim')+field('review-limit','Which alternative explanation, population or boundary case is missing?')+field('review-test','Independent reference calculation, expected result and proposed test')+button('portfolio','Export my review with portfolio'))+
        '<p><a href="https://github.com/william89971/mind-atlas">Upstream project ↗</a> · Distribution and review instructions accompany the source archive.</p>';
    }
    return {campus,program,challenge,coverage,profile,contribute,submit,exportGraph:()=>download('competencies.json',JSON.stringify(graph(get()),null,2),'application/json')};
  }
  globalThis.Campus={departments,centers,order,visit,needs,graph,create};
})();
