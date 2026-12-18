(() => {
  const {units,courses,papers,version}=StudyProgram;
  const {validate,blank,progress,recommend,correct}=StudyCore;
  const {labs,defaults,parseCSV,confusion}=StudyModels;
  const {density,counts,summary,figure}=StudyFigures;
  const main=document.querySelector('main'), nav=document.querySelector('nav');
  const warning=document.querySelector('#warning'), key='mind-atlas-study-v1';
  const lang=new URLSearchParams(location.search).get('ui');
  const messages={...StudyLocales.en,...(lang==='es'?StudyLocales.es:{})};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const link=(route,label,css='')=>'<a href="#'+route+'" class="'+css+'">'+esc(label)+'</a>';
  const button=(action,label,css='btn')=>'<button type="button" data-action="'+action+'" class="'+css+'">'+esc(label)+'</button>';
  const tag=t=>'<span class="eyebrow">'+esc(t)+'</span>';
  const date=t=>new Date(t).toLocaleString();
  const title=(section,name,copy)=>'<header class="intro">'+tag(section)+'<h1>'+esc(name)+'</h1><p>'+esc(copy)+'</p></header>';
  const box=(name,content)=>'<section class="block"><h2>'+esc(name)+'</h2>'+content+'</section>';
  const details=(name,content)=>'<details><summary>'+esc(name)+'</summary>'+content+'</details>';
  let data=blank(), page, id, course, list, unit, lab, params, cleanup, pending;
  let locked=false, store, importSequence=0;
  window.addEventListener('storage',e=>{
    if(e.key===key||e.key===null) {
      locked=true;
      warning.textContent='Study data changed in another tab. Export your current work before reloading. Autosave paused.';
      warning.hidden=false;
    }
  });
  try {
    store=StudyCore.openStore(localStorage,key);
    data=store.initial;
  } catch {locked=true;warning.hidden=false;}
  function save() {
    if(locked) return;
    try {store.commit(data);warning.hidden=true;}
    catch {warning.hidden=false;}
  }
  const field=(name,label,rows=3)=>'<label>'+esc(label)+'<textarea data-note="'+name+'" rows="'+rows+'" maxlength="16000">'+esc(data.notes[name])+'</textarea></label>';
  const text=name=>data.notes[name]?.trim()||'';
  const pill=(s)=>'<span class="badge">'+esc(s)+'</span>';
  const path=u=>'unit/'+u.id+'/'+course.id;
  const sources=keys=>'<div class="sources">'+keys.map(k=>link('paper/'+k,papers[k][0]+' →')).join('')+'</div>';
  const tools=(items,active,type)=>details(type==='lab'?'Change lab · '+esc(items[active].title):'Change exercise · '+esc(items[active][0]),'<div class="options">'+Object.keys(items).map(k=>link(type+'/'+k,type==='lab'?items[k].title:items[k][0],k===active?'selected':'')).join('')+'</div>');
  const selection=(collection,k)=>Object.hasOwn(collection,k)?k:Object.keys(collection)[0];
  const ui={get:()=>data,link,button,title,tag,esc,box,field,text,details,date,pill,sources};
  const specialization=Specialization.create({...ui,save,render});
  const cues=CueStudy.create({...ui,save,render,download});
  const university=University.create({...ui,save,render,download});
  const inquiry=Inquiry.create({...ui,save,render,download});
  const faculty=Faculty.create({...ui,save,render});
  const mentor=Mentor.create({...ui,inquiry,faculty},()=>({unit,page,course,id,lab,params,mark:()=>{
    const k=unit?'support-'+unit.id:'hint-'+el('diagnostic')?.dataset.id;
    data.notes[k]='used';save();
  }}));
  const depth=Depth.create({...ui,save,render,download,renderLab});
  const campus=Campus.create({...ui,save,download,render});
  const bench=DecisionBench.create({...ui,save,download});
  const compute=ComputeBook.create({...ui,save,render,download});
  const academy=Academy.create(ui);
  const daily=Daily.create(ui);
  let assignment=null;
  const visibleNote=k=>!/^(exposure|outside|draftanswer|draftchance)-/.test(k)&&!['duration','focus','weekly','resume','goal','level','pace','experience'].includes(k)&&!(/^(oral|step|hint|support|log|test|seen|track|spec|desk|attemptlog|iqlog|iqaid)-/.test(k));
  function graph() {
    const nodes=list.map((u,i)=>{
      const st=progress(data,u);
      const deps=Campus.needs(u).map(k=>list.findIndex(item=>item.id===k)+1||esc(Degree.unit(k).title));
      return '<a class="node '+(st.level>1?'retained':st.level?'practiced':'')+'" href="#'+path(u)+'">'+
        '<span class="index">'+String(i+1).padStart(2,'0')+'</span><div>'+tag(u.stage)+'<h3>'+esc(u.title)+'</h3>'+
        '<p>'+esc(u.objective)+'</p><small>'+(deps.length?'Builds on '+deps.join(' + '):'No prerequisites')+' · '+(st.compared?'Compared':'Compare two settings')+' · '+(st.written?'Reasoning saved':'Write a defense')+'</small></div>'+pill(st.status)+'</a>';
    }).join('');
    return '<div class="nodes">'+nodes+'</div>';
  }
  function map() {
    const positions=new Map(), depth={};
    for(const u of list) depth[u.id]=u.requires.length?Math.max(...u.requires.map(k=>depth[k]))+1:0;
    const max=Math.max(...Object.values(depth));
    for(const u of list) {
      const peers=list.filter(x=>depth[x.id]===depth[u.id]);
      positions.set(u.id,[32+386*(depth[u.id]/(max||1)),(peers.indexOf(u)+1)*150/(peers.length+1)]);
    }
    const edges=list.map(u=>u.requires.map(k=>{
      const [x,y]=positions.get(k),[a,b]=positions.get(u.id);
      return '<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="#777c9f" stroke-dasharray="4 4"/>';
    }).join('')).join('');
    return '<svg class="map" viewBox="0 0 450 150" role="group" aria-label="Prerequisite map. Each number opens the corresponding lesson below.">'+edges+
      list.map((u,i)=>{
        const [x,y]=positions.get(u.id),s=progress(data,u);
        return '<a href="#'+path(u)+'" aria-label="'+esc(u.title+', '+s.status)+'"><circle cx="'+x+'" cy="'+y+'" r="19" fill="'+(s.level>1?'#254d4c':s.level?'#245078':'#213438')+'" stroke="'+(s.ready?'#ffd494':'#b0c9c5')+'"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="white">'+(i+1)+'</text></a>';
      }).join('')+'</svg>';
  }
  function overview() {
    const next=recommend(data,list);
    const st=list.map(u=>progress(data,u));
    const count=st.filter(x=>x.level).length;
    return '<div class="academy-bar">'+link('catalog','← All courses')+
      '<div class="actions">'+link('guide','Plan a session')+link('assessment','Check my knowledge')+'</div></div>'+
      '<section class="hero"><div>'+tag('Cognitive science  /  Pathway '+String(courses.indexOf(course)+1).padStart(2,'0'))+
      '<h1>'+esc(course.title).replace('&amp;', '<em>&amp;</em>')+'</h1><p>'+esc(course.subtitle)+'</p>'+
      '<div class="actions">'+(next?link(path(next),progress(data,next).ready?'Review · '+next.title+' →':count?'Continue · '+next.title+' →':'Begin first lesson →','btn primary'):link('exam/'+course.id,'Take the exam →','btn primary'))+
      link('lab/'+list[0].lab,'Open lab','btn')+'</div></div>'+
      '<div class="illustration">'+(list[0].lab==='detect'?density({signal:2.1,cut:1.2},true):list[0].lab==='retention'?Retention.chart(Retention.fit(defaults('retention')),true):course.id==='intro'?Daily.compass():map())+'</div></section>'+
      faculty.overview(course)+
      '<section class="seminar-link">'+tag('Research seminar')+link('research/'+course.id,Seminars[course.id].title+' →')+'</section>'+
      '<div class="layout"><section><div class="heading"><h2>Learning pathway</h2>'+pill(list.length+' lessons')+'</div>'+
      ((CollegeCatalog.dependencies[list[0].id]||[]).map(k=>link('unit/'+k,'Prior study · '+Degree.unit(k).title)).join(' · '))+'<p>Plan roughly '+list.length+'–'+list.length*2+' hours for guided study, plus independent work. Expect a numerical exam and a written defense for human review. Follow the sequence or enter anywhere. Start with a prediction, change one variable and explain what surprised you.</p>'+graph()+
      '<div class="actions">'+link('exam/'+course.id,'Cumulative exam →','btn')+link('project','Design a study →','btn')+'</div></section>'+
      '<aside>'+box('Your knowledge map',map()+'<p>Read left to right. Numbers match the lessons. A branch means you can study either topic first.</p>'+
      '<div class="stat"><b>'+count+'/'+list.length+'</b> practice passes</div><div class="stat"><b>'+st.filter(x=>x.level>1).length+'</b> delayed passes</div><div class="stat"><b>'+st.filter(x=>x.ready).length+'</b> reviews due</div>'+
      details('What counts as evidence?', '<p>Blue marks a correct calculation, green a delayed success on another problem, gold an upcoming task now due. A miss resets the streak. Recommendations also look for two settings and written reasoning. Writing and code are separate evidence. They are not automatically graded for understanding.</p><p>Revisit after 1, 3, 7, 14 and 30 days, or 10 minutes after a miss. Two variants rotate. Early practice preserves the date after a success. These are design choices, not validated mastery thresholds.</p>'))+
      box('Independent problem set','<p>'+esc(Practicum.cases[course.id][0])+' · Commit to a prediction, analyze unfamiliar evidence and revise your argument.</p>'+link('practicum/'+course.id,'Open the case →','btn'))+
      (CollegeCatalog.projects[course.id]?box('Independent project','<p>'+esc(CollegeCatalog.projects[course.id])+'</p>'+field('capstone-'+course.id,'Design, results, limitations and revision',5)+link('compute','Run computations →')+' · '+link('project','Commit a plan →')):'')+box('Beyond the pathway','<div class="sources">'+link('atlas/'+list[0].id,'Knowledge atlas →')+link('history','Historical atlas →')+link('questions','Interdisciplinary questions →')+link('seminar/'+(course.id==='memory'?'memory':'signal'),'Scientific seminar →')+link('recall','Personal recall experiment →')+link('builder/'+list[0].id,'Teaching studio →')+'</div>')+
      box('Explore across disciplines','<p>Trace one question through neurons, perception, machine learning, language, philosophy and social judgment.</p>'+link('lab','Browse all labs →')+'<p><a href="#search">Try a visual search experiment →</a></p><p><a href="../?field">18 field investigations →</a></p>')+
      '<small>Independent draft · v'+version+' · Sources and limits accompany each lesson. No college credit.</small></aside></div>';
  }
  function controls() {
    const categories=lab==='retention'?{
      person:['Published series',['Dros','Ebbinghaus']],hold:['Withhold delay',Retention.labels],
      mode:['Curve fitting',['Manual','Automatic']]
    }:({
      fork:{graph:['Structure of Z',['Common cause','Common effect']]},
      relay:{early:['A at time 1',['Absent','Available']],late:['B at time 2',['Absent','Available']],gate:['Gate rule',['Allow both','A blocks B']],deadline:['Deadline',['Early · 1','Eventual · 2']]},
      holdcurve:{series:['Published series',['Dros','Ebbinghaus']],hold:['Omit observation',Retention.labels],family:['Shape',['Exponential','Shifted power']]},
      resample:{naive:['Sampling unit',['Whole people','Individual rows']]},
    })[lab]||{};
    return '<div class="controls">'+Object.entries(labs[lab].controls).map(([k,[label,lo,hi,step]])=>{
      const attrs=' id="control-'+k+'" data-param="'+k+'"';
      if(categories[k]) return '<label>'+categories[k][0]+'<select'+attrs+'>'+categories[k][1].map((name,i)=>
        '<option value="'+(lo+i)+'"'+(params[k]===lo+i?' selected':'')+'>'+esc(name)+'</option>').join('')+'</select></label>';
      const hidden=lab==='retention'&&params.mode;
      return '<label'+(hidden?' hidden':'')+'>'+esc(label)+'<output for="control-'+k+'">'+params[k]+'</output><input'+attrs+' type="range" min="'+lo+'" max="'+hi+'" step="'+step+'" value="'+params[k]+'"></label>';
    }).join('')+'</div>';
  }
  const settings=p=>Object.entries(p).map(([k,v])=>k+'='+v).join(', ');
  // Saved lab runs store settings. No timestamp reliably identifies the old algorithm.
  const compareLegacy=r=>r.lab==='diffusion'&&r.params.noise===0;
  const describe=r=>{
    const current=summary(r.lab,labs[r.lab].run(r.params));
    if(!compareLegacy(r))return current;
    const old=summary(r.lab,labs[r.lab].legacyRun(r.params));
    return 'Exact grid · '+current+' · Earlier floating-point replay · '+old+
      (old===current?'':' · Rounding changed a boundary crossing. The saved settings do not identify the original algorithm.');
  };
  const csvTools=(r,i)=>(labs[r.lab].run(r.params).rows?button('csv-'+i,compareLegacy(r)?'Current CSV':'Export CSV'):'')+
    (compareLegacy(r)?button('oldcsv-'+i,'Earlier algorithm · CSV'):'');
  function history() {
    const runs=data.runs.map((r,i)=>({...r,i})).filter(r=>r.lab===lab&&(!unit||unit.id===r.unit));
    return runs.slice(-4).reverse().map(r=>'<article class="run"><b>Run '+(r.i+1)+' · '+esc(describe(r))+'</b><p>'+esc(settings(r.params))+'</p>'+
      '<small>'+esc(r.prediction)+'</small><div class="actions">'+button('restore-'+r.i,'Replay')+csvTools(r,r.i)+'</div></article>').join('')||'<p>No saved runs here yet. Changes preview immediately. Record two settings to compare.</p>';
  }
  const isPlotted=k=>labs[k].plot||['retention','replay','membrane','junction','grammar','transmit','selection','policy','sound','xor'].includes(k);
  function renderLab() {
    const m=labs[lab];
    return '<section class="block experiment">'+tag(m.pillar)+'<h2>'+esc(m.title)+'</h2>'+
      '<p>'+esc(m.limit)+'</p><div class="lab-grid"><div id="controls">'+controls()+'</div><div><div id="plot"></div></div></div>'+
      '<div class="actions">'+button('record',messages.run,'btn primary')+button('reset','Reset controls')+(unit?mentor.aid:'')+(lab==='diffusion'?link('bench','Paired experiment →','btn'):'')+(isPlotted(lab)?button('figure','Save plot · SVG'):'')+link('paper/'+m.ref,'Source & limits →')+'</div>'+
      (lab==='detect'?'<div class="replication">'+button('replicate','Repeat 200 samples')+'<div id="repetitions" role="status"></div></div>':'')+
      '<p role="status" id="record-status"></p><div id="history">'+history()+'</div></section>';
  }
  function refreshPlot() {
    const r=labs[lab].run(params);
    const repeat=document.querySelector('#repetitions');
    if(repeat) repeat.textContent='';
    const target=document.querySelector('#plot');
    const open=target.querySelector('details')?.open;
    target.innerHTML='<strong class="readout">'+esc(summary(lab,r))+'</strong>'+figure(lab,params,r);
    mentor.playback(lab,r.rows,target);
    if(open) target.querySelector('details').open=true;
  }
  function labPage() {
    return depth.related('lab',lab)+title('Six disciplines','Laboratories','Change one assumption at a time. Each run records your prediction and settings. The flower classifier and forgetting curves use published measurements. Other models illustrate assumptions.')+
      link('bench','Run a paired decision experiment →','btn')+tools(labs,lab,'lab')+'<div class="sources">'+units.filter(u=>u.lab===lab).map(u=>link('unit/'+u.id,u.title+' →')).join('')+'</div>'+(['retention','replay'].includes(lab)?link('recall','Run a personal recall experiment →'):'')+(lab==='detect'?link('search','Run a personal visual search experiment →'):'')+field('hyp-'+lab,'Prediction · What should change, and why?',2)+renderLab()+
      box('Analyze your own observations','<p>Use an anonymous CSV with header signal,score and one row per observation. Encode signal as 0 or 1. Scores at or above the threshold count as yes. Files stay in memory. Do not include identifying data.</p>'+
      '<label>Local CSV<input id="data-file" type="file" accept=".csv,text/csv"></label><label>Decision threshold<input id="cutoff" type="number" value="0.5" step="any"></label>'+
      button('analyze','Analyze CSV')+'<div id="analysis" role="status"></div>'+field('analysis','Interpretation and dataset provenance'))+
      box('Take it further','<p>Precommit an independent comparison and defend your result against an alternative account.</p>'+link('project','Start a research project →'));
  }
  function quiz(u) {
    const st=progress(data,u);
    const item=u.tasks[st.form];
    return tag(st.status)+'<h2>Retrieve from memory</h2><p>'+esc(item[0])+'</p>'+
      '<form id="quiz" data-form="'+st.form+'"><label>Answer · use a decimal, within 0.0005<input type="number" step="any" required name="value"></label>'+
      '<button class="btn primary">'+messages.check+'</button></form>';
  }
  function scaffolds(u) {
    const steps=Foundations.extensions[u.id]?.derive;
    if(!steps) return '';
    return box('Work through the derivation',steps.map(([label,q,a],i)=>details((i+1)+' · '+label,
      field('derive-'+u.id+'-'+i,q,2)+details('Compare this step','<p>'+esc(a)+'</p>'))).join(''));
  }
  function lesson() {
    const u=unit, i=list.indexOf(u);
    return link('course/'+course.id,'← '+course.title)+depth.related('unit',u.id)+title('Lesson '+(i+1)+' of '+list.length+'  /  '+u.stage,u.title,u.objective)+
      (Campus.needs(u).length?'<p>Builds on '+Campus.needs(u).map(k=>link('unit/'+k+'/'+course.id,units.find(a=>a.id===k).title)).join(' · ')+'</p>':'')+
      '<div class="actions lesson-tools">'+mentor.aid+'<button class="btn" data-jump=".experiment">Experiment ↓</button><button class="btn" data-jump="#practice">Practice ↓</button>'+link('atlas/'+u.id,'Connected ideas')+link('profile/'+u.id,'Evidence by skill')+link('check/'+u.id,'Diagnostic & hints')+(u.id==='transfer'?link('recall','Test your recall →','btn primary'):'')+'</div>'+
      '<div class="prose">'+box('Before you look','<p>'+esc(u.hook)+'</p>'+field('predict-'+u.id,u.predict,2))+
      Primer.render(u.id,ui)+faculty.prepare(u)+'<section class="reading">'+u.ideas.map(([h,p])=>'<h2>'+esc(h)+'</h2><p>'+esc(p)+'</p>').join('')+'<div class="formula">'+esc(u.formula)+'</div>'+
      faculty.guided(u)+scaffolds(u)+inquiry.bridge(u)+mentor.bridge(u)+mentor.readings(u)+details('Terms in this lesson',StudyTerms.filter(t=>t[3]===u.id).map(t=>'<p><b>'+esc(t[0])+'</b> · '+esc(t[1])+'</p>').join(''))+
      '<h2>Try it</h2><p>'+esc(u.challenge)+'</p></section></div>'+renderLab()+
      (u.id==='selection'?box('Compare with observation',link('search','Try a personal visual search →','btn')):u.id==='monitor'?box('Your forecasts',link('assessment','Inspect your calibration →','btn')):'')+
      (u.id==='transfer'?box('Run the personal experiment',link('recall','Assign word pairs →','btn primary')+' '+link('seminar/transfer','Compare rival accounts →')):'')+
      '<div class="prose">'+box('Explain the result','<p>'+esc(u.takeaway)+'</p><p class="caveat">'+esc(u.status)+'</p>'+field('reason-'+u.id,u.write,5)+
      details('Compare with the rubric','<p>'+esc(u.rubric)+'</p>')+sources(u.refs)+mentor.methods(u)+link('code/'+u.code,'Coding exercise · '+StudyExercises[u.code][0]+' →','btn'))+
      faculty.assignment(u)+'<section class="block" id="practice">'+quiz(u)+'</section><div class="actions">'+
      (i+1<list.length?link(path(list[i+1]),messages.next+' · '+list[i+1].title+' →','btn'):link('exam/'+course.id,'Take the cumulative exam →','btn primary'))+
      link('course/'+course.id,'My map')+link('today','Study plan →')+'</div></div>';
  }
  function exam() {
    return title('Cumulative assessment',course.title,'Use a clean sheet to derive each answer. Give proportions as decimals. Only calculations are scored. Keep a defense of one assumption for independent review.')+
      '<div class="actions">'+link('practicum/'+course.id,'Independent problem set','btn')+link('milestone/evidence','Cross-course examinations','btn')+'</div>'+
      (data.exams.some(r=>r.course===course.id)?'<p class="caveat">Repeat exam · same problems. Use a fresh diagnostic for each lesson to check delayed recall.</p>':'')+'<form id="exam" class="prose">'+list.map((u,i)=>box((i+1)+' · '+u.stage,'<label>'+esc(u.tasks[2][0])+'<input type="number" name="'+u.id+'" required step="any"></label>')).join('')+
      field('defense-'+course.id,'Derive one answer and explain when it would fail.')+
      '<button class="btn primary">Submit exam</button></form><section id="exam-result" tabindex="-1"></section>';
  }
  const {grade,score}=ExamForms;
  function examHistory(r) {
    const items=ExamForms.ordered(r);
    const prompt=items && ExamForms.forms[r.form].scenario;
    const answers=r.answers.map((answer,i)=>'<li>'+(items?esc(items[i].task[0])+' · ':'')+answer+'</li>').join('');
    return details(esc(r.course)+' exam · '+date(r.at)+' · '+score(r),
      (r.form?'<p>'+esc(r.form)+(r.source?' · migrated from '+esc(r.source):'')+'</p>':'')+
      (prompt?'<p>'+esc(prompt)+'</p>':'')+'<ol>'+answers+'</ol>'+
      (r.writing?'<p>Submitted writing · '+esc(r.writing)+'</p>':''));
  }
  function library() {
    return title('Read critically','Research library','Original reading guides distinguish findings, methods, theory and open data. The full sources open online. Write a prediction before revealing the guide.')+
      '<label>Search by title, topic or author<input id="search" type="search"></label><div id="books" class="cards">'+Object.entries(papers).map(([k,q])=>'<a href="#paper/'+k+'" class="block">'+tag(q[3])+'<h2>'+esc(q[0])+'</h2><p>'+esc(q[1])+'</p><small>'+(text('critique-'+k)?'Response saved':'Open guide →')+'</small></a>').join('')+'</div><p id="none" hidden>No matches. Try another term.</p>'+
      box('Concept index','<div id="terms">'+StudyTerms.map(([name,definition,question,target,ref])=>
        details(name,'<p>'+esc(definition)+'</p><p>'+esc(question)+'</p>'+link('unit/'+target,'Go to lesson')+' · '+link('paper/'+ref,'Further reading'))).join('')+'</div>');
  }
  function paper() {
    const q=papers[id],pmid=Pathways.resources[id]?.pmid;
    return '<div class="prose">'+link('library','← Library')+title(q[3],q[0],q[1])+'<a target="_blank" rel="noopener noreferrer" href="'+esc(q[2])+'">Open original source online →</a>'+
      (pmid?'<p>The guide uses the abstract. Publisher access varies. <a target="_blank" rel="noopener noreferrer" href="https://europepmc.org/article/MED/'+pmid+'">Europe PMC record · '+pmid+' ↗</a></p>':'')+
      (id==='wolfe'?'<p>'+link('search','Try the visual search adaptation →','btn')+'</p>':'')+field('paper-'+id,q[4])+details('Inspect the claim and its limits','<p>'+esc(q[5])+'</p>')+field('critique-'+id,q[6],5)+
      '<p class="caveat">Original reading guide · content '+version+' · technical checks only. Independent scientific review pending.</p>'+box('Cross-examine','<p>Separate the observation from the authors’ inference. What did the measurement exclude? Name one assumption and an observation that would reverse your judgment.</p>'+
      field('counter-'+id,'Strongest objection and your reply')+Object.keys(labs).filter(k=>labs[k].ref===id).map(k=>link('lab/'+k,labs[k].title+' →','btn')).join('')+link('project','Take to project →','btn')+'<div class="sources">'+units.filter(u=>u.refs.includes(id)).map(u=>link('unit/'+u.id,u.title+' →')).join('')+'</div>')+'</div>';
  }
  function codePage() {
    const [name,instruction,starter,solution,tests]=StudyExercises[id];
    return depth.related('code',id)+title('Computational studio','Code & models','Implement a function in JavaScript. Each run starts fresh in a disposable worker. Only the visible examples are tested. Review any imported code before running it.')+
      link('compute','Open Python & JavaScript notebook →','btn')+tools(StudyExercises,id,'code')+'<div class="layout"><section class="block"><h2>'+esc(name)+'</h2><p>'+esc(instruction)+'</p>'+
      '<label>JavaScript · implement solve<textarea id="editor" maxlength="16000" autocapitalize="off" spellcheck="false" rows="12">'+esc(data.code[id]??starter)+'</textarea></label>'+
      '<div class="actions">'+button('run-code','Run tests →','btn primary')+button('stop-code','Stop')+button('starter','Restore starter')+'</div>'+
      '<pre id="output" role="status">Ready. Your edits save locally.</pre>'+
      details('Run a case of your own','<p>Enter a JSON list of arguments for solve. Use numbers and nested arrays. A custom result has no answer key. Save a copy with the exact source, input and output for your report.</p>'+
        '<label>Arguments<textarea data-note="args-'+id+'" maxlength="5000" rows="2">'+esc(data.notes['args-'+id]??JSON.stringify(tests[0][0]))+'</textarea></label>'+
        button('custom','Run my case')+'<pre id="custom-result" role="status">Waiting for a case.</pre><div id="cell-file"></div>')+'</section><aside>'+
      box('Test cases',tests.map(([args,v])=>'<pre>solve('+esc(JSON.stringify(args).slice(1,-1))+')\n→ '+esc(JSON.stringify(v))+'</pre>').join('')+
      details('Show a worked implementation','<pre>'+esc(solution)+'</pre>'))+
      box('New to programming?','<p>A function names a rule. Its parameters receive the inputs. Use const for a fixed binding and let for a changing one. An array stores values starting at index 0. A loop repeats a step. return sends the result back to the caller.</p><p>Trace the first test by hand, then change one line at a time.</p>')+'</aside></div>'+
      '<div class="sources">'+units.filter(u=>u.code===id).map(u=>link('unit/'+u.id,'Return to '+u.title+' →')).join('')+'</div>'+field('debug-'+id,'Explain why your algorithm works and give an input that would break it.');
  }
  // A sandboxed, opaque-origin frame creates a disposable worker. Send only the exercise.
  let cell;
  function runCode(custom=false) {
    cleanup?.();
    const frame=document.createElement('iframe'), output=el(custom?'custom-result':'output');
    const code=el('editor').value;
    let args=null;
    if(custom) {
      el('cell-file').innerHTML='';
      try {
        args=JSON.parse(main.querySelector('[data-note="args-'+id+'"]').value);
        const numeric=(x,d=0)=>Number.isFinite(x)||(Array.isArray(x)&&d<8&&x.every(v=>numeric(v,d+1)));
        if(!Array.isArray(args)||!numeric(args)) throw Error();
      } catch {output.textContent='Enter a list of numeric arguments, for example [1,2].';return;}
    }
    output.textContent='Running…';
    frame.sandbox='allow-scripts';
    frame.hidden=true;
    frame.title='Isolated exercise';
    const runner=function() {
      onmessage=event=>{
        const {code,tests,args}=event.data;
        try {
          const solve=Function('"use strict";\n'+code+'\nreturn solve;')();
          if(args) {
            const result=JSON.stringify(solve(...args),(_,x)=>typeof x==='number'&&!Number.isFinite(x)?String(x):x);
            postMessage(result?.length>1800?'Result exceeds display limit. Try fewer inputs.':'Result · '+result);
            return;
          }
          const same=(a,b)=>Array.isArray(b)?Array.isArray(a)&&a.length===b.length&&a.every((v,i)=>same(v,b[i])):Number.isFinite(a)&&Math.abs(a-b)<1e-6;
          const lines=tests.map(([args,expected],index)=>{
            const value=solve(...args);
            return 'Test '+(index+1)+(same(value,expected)?' passed':' failed')+' · '+String(JSON.stringify(value)).slice(0,300);
          });
          postMessage(lines.join('\n'));
        } catch(err) {postMessage(String(err).slice(0,500));}
      };
    };
    frame.srcdoc=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src data:; connect-src 'none'"><script>
      onmessage=e=>{
        if(e.source!==parent)return;
        const url='data:text/javascript;charset=utf-8,'+encodeURIComponent(${JSON.stringify('('+runner.toString()+')()')});
        const worker=new Worker(url);
        worker.onmessage=m=>{parent.postMessage(m.data,'*');worker.terminate()};
        worker.onerror=()=>parent.postMessage('Worker unavailable. Check your browser settings.','*');
        worker.postMessage(e.data);
      };
    <\/script>`;
    frame.onload=()=>frame.contentWindow?.postMessage({code,args,tests:custom?[]:StudyExercises[id][4]},'*');
    const receive=e=>{
      if(e.source!==frame.contentWindow||typeof e.data!=='string') return;
      output.textContent=e.data.slice(0,2000);
      if(!custom&&code===el('editor').value) {
        const lines=output.textContent.split('\n');
        const pass=lines.length===StudyExercises[id][4].length&&lines.every((line,i)=>line.startsWith('Test '+(i+1)+' passed'));
        data.notes['test-'+id]=pass?'passed':'revisit'; save();
      }
      if(custom) {
        cell={version,id,code,args,output:output.textContent,at:Date.now()};
        el('cell-file').innerHTML=button('cell','Save last case · JSON');
      }
      cleanup();
    };
    const timer=setTimeout(()=>{output.textContent='Stopped after 3 seconds. Check the loop or browser restrictions.';cleanup();},3000);
    cleanup=()=>{clearTimeout(timer);window.removeEventListener('message',receive);frame.remove();cleanup=null;};
    window.addEventListener('message',receive);
    document.body.append(frame);
  }
  function project() {
    const plan=data.plans.at(-1);
    return title('Independent investigation','Research project','Design a simulated study or analyze existing open data. Avoid collecting personal information. Human-participant research needs appropriate supervision, consent and ethics review.')+
      '<div class="layout"><div>'+box('01 · Commit a comparison','<p>Choose a question that crosses two disciplines. For example, can a stricter threshold explain rare misses without changing sensory sensitivity? Specify what stays fixed and which observation would count against you.</p>'+
      field('question','Research question')+field('prediction','Prediction and rival prediction')+field('design','Variables, controls, sample size, seed, analysis and stopping rule',5)+button('commit','Save dated plan','btn primary')+'<p id="plan-status" role="status"></p>')+
      box('02 · Collect and interpret','<p>Record runs from a lab after saving your plan. Use fixed seeds for paired comparisons and new seeds for independent simulations. Reference run numbers and report deviations.</p>'+link('lab','Run an experiment →','btn')+
        field('findings','Report estimates, uncertainty, exclusions and unexpected results',5)+field('limits','What could invalidate the inference?'))+
      box('03 · Defend a conclusion',field('claim','Claim and supporting evidence')+field('objection','Steelman a critic from another discipline')+
        field('reply','Rebuttal, unresolved questions and a discriminating test')+field('references','References, dataset license and acknowledgments')+button('portfolio','Download portfolio'))+'</div><aside>'+
      box('Study record',plan?tag(date(plan.at))+'<h3>'+esc(plan.question)+'</h3><p>'+esc(plan.prediction)+'</p><p>'+esc(plan.design)+'</p><p>Runs since plan · '+(data.runs.length-plan.start)+'</p>'+data.runs.slice(plan.start).map((r,i)=>'<p>#'+(plan.start+i+1)+' · '+esc(describe(r))+'</p>').join(''):'<p>No plan saved. Each commitment creates a separate local record. This is not public preregistration.</p>')+
      box('Memory research brief','<p>Before looking, name the forecasting horizon and loss. Compare both published series, test a rival model and defend the limits of a personal experiment.</p><div class="sources">'+link('lab/retention','Inspect the curves →')+link('recall','Run a personal comparison →')+link('seminar/transfer','Defend the mechanism →')+'</div>')+
      box('Teaching studio',link('builder/fit','Build a paired lab assignment →'))+box('Peer review rubric','<ol><li>Can another student reproduce the result from inputs and assumptions?</li><li>Does the data source warrant this population claim?</li><li>Is the strongest rival addressed?</li><li>Which observation would lead to revision?</li></ol>')+'</aside></div>';
  }
  function portfolio() {
    const lines=['# Mind Atlas · Study portfolio','Local record · course v'+version+' · '+date(Date.now()),'## Research plans'];
    for(const p of data.plans) lines.push('### '+date(p.at)+' · after run '+p.start,p.question,p.prediction,p.design);
    lines.push('## Run log');
    data.runs.forEach((r,i)=>lines.push('### '+(i+1)+'. '+labs[r.lab].title+' · '+date(r.at),r.prediction,settings(r.params),describe(r),labs[r.lab].limit,papers[labs[r.lab].ref][2]));
    for(const r of data.searches) {
      lines.push('## Visual search · '+date(r.at),r.prediction);
      if(r.answers.length===r.n*2) lines.push(SearchStudy.csv(r));
      else lines.push('Incomplete session');
    }
    for(const r of data.recalls) lines.push('## Recall · '+date(r.at),r.prediction,r.end===null?'Incomplete':Recall.csv(r)+'\nExact randomization p = '+Recall.analyze(r).p);
    for(const r of data.checks) lines.push('## Diagnostic · '+date(r.at)+' · '+r.id,Assessment.resolve(r)[0],Assessment.conditions(r),r.explanation,r.answer+' · predicted '+r.confidence+'% · '+(r.helped?'assisted':'unaided'),Assessment.feedback(r));
    lines.push('## Written work');
    lines.push(inquiry.report(),faculty.report());
    for(const [name,v] of Object.entries(data.notes)) if(v.trim()&&visibleNote(name)) lines.push('### '+name,v);
    lines.push('## Calculations');
    for(const r of data.results) {
      const result=ExamForms.practice(r);
      lines.push(date(r.at)+' · '+result.title+' · '+result.prompt+' → '+r.value+' · '+(result.correct?'pass':'revisit')+(r.assisted?' · assisted':''));
    }
    for(const r of data.exams) {
      lines.push(date(r.at)+' · '+r.course+' exam · '+score(r)+' · '+r.answers.join(', '));
      if (r.form) {
        lines.push(r.form+(r.source?' · migrated from '+r.source:''));
        const scenario=ExamForms.forms[r.form].scenario;
        if (scenario) lines.push(scenario);
        ExamForms.ordered(r).forEach((item,i)=>lines.push(item.id+' · '+item.task[0]+' → '+r.answers[i]));
      }
      if (r.writing) lines.push('Submitted writing',r.writing);
    }
    lines.push('## Code drafts · not independently verified');
    for(const [k,v] of Object.entries(data.code)) lines.push('### '+StudyExercises[k][0],v);
    lines.push('## Source register');
    for(const q of Object.values(papers)) lines.push(q[0]+' · '+q[1]+' · '+q[2]);
    return lines.join('\n\n');
  }
  function notebook() {
    let rollback='';
    try {
      if(store?.rollback()) rollback='<p>The first pre-upgrade Study file remains on this device. Use that copy with its original app. Later work stays in your current backup.</p>'+button('rollback','Download pre-upgrade JSON');
    } catch {warning.hidden=false;}
    return title('Local archive','Research notebook','Review your evidence and save a copy before clearing this browser. The field station has its own notebook and separate saved progress.')+
      '<div class="actions">'+link('review','Reader review →','btn')+link('transcript','View transcript →','btn')+link('today','Today →')+'</div><div class="layout"><div>'+box('Written work',Object.entries(data.notes).filter(([k,v])=>v.trim()&&visibleNote(k)).map(([k,v])=>details(k.replaceAll('-',' '),field(k,'Edit note',5))).join('')||'<p>Predictions, critiques and project drafts will appear here as you write.</p>')+
      box('Run log',data.runs.map((r,i)=>details('#'+(i+1)+' · '+labs[r.lab].title+' · '+date(r.at),'<p>'+esc(r.prediction)+'</p><p>'+esc(settings(r.params))+'</p><p>'+esc(describe(r))+'</p>'+button('restore-'+i,'Replay in lab')+csvTools(r,i))).reverse().join('')||'<p>Record a run in a lesson or lab.</p>')+
      box('Calculation history',units.map(u=>{
        const s=progress(data,u);
        return '<p>'+link('unit/'+u.id,u.title)+' · '+s.status+(s.due?' · '+date(s.due):'')+'</p>';
      }).join('')+data.exams.map(examHistory).join(''))+'</div>'+
      '<aside>'+box('Evidence','<div class="sources">'+link('assessment',data.checks.length+' diagnostic attempts →')+link('recall',data.recalls.length+' personal recall sessions →')+'</div>')+box('Your files','<p>Portfolio includes written work, sources, plans, run settings, results and code drafts. The JSON backup restores this entire Study workspace on another device.</p><div class="actions">'+
      button('portfolio','Portfolio · TXT','btn primary')+button('backup','Backup · JSON')+'</div>'+rollback+'<label>Import a study backup<input type="file" id="import" accept=".json"></label>'+
      '<p id="import-status" role="status"></p><div id="confirm"></div>')+
      box('Privacy','<p>Files may contain sensitive notes. Keep them private. Import replaces study work only after confirmation. Review imported code before running it.</p><a href="../?field">Return to field station →</a>')+'</aside></div>';
  }
  function render(options) {
    compute.stop();
    cleanup?.();
    pending=null;cell=null;
    if(el('mentor').open)el('mentor').close();
    const [route,k,c,section]=location.hash.slice(1).split('/');
    const pages={
      cues:cues.view,bridge:()=>university.bridge(k),review:university.review,specialize:()=>specialization.view(k),schools:university.schools,preparation:university.prep,school:()=>university.school(k),
      research:()=>university.coursePage(k),reading:()=>university.reading(k),response:()=>university.response(k,c),
      pathway:()=>university.pathway(k),downloads:university.downloads,
      defense:()=>faculty.defense(k),academy:inquiry.home,inquiry:()=>inquiry.read(k),trial:()=>inquiry.trial(k),paths:mentor.paths,work:()=>depth.view(k,c,section),standards:depth.standards,campus:campus.campus,program:campus.program,contribute:campus.contribute,challenge:campus.challenge,profile:()=>campus.profile(k),coverage:campus.coverage,bench:bench.view,compute:()=>compute.view(k,c),practicum:()=>Practicum.render(k,ui),today:()=>daily.today()+university.queue(),catalog:daily.catalog,questions:daily.questions,transcript:daily.transcript,milestone:()=>daily.milestone(k),...Object.fromEntries(Object.entries(academy).map(([name,fn])=>[name,()=>fn(k)])),builder:()=>Builder.render(k,ui,assignment),recall:()=>Recall.render(data.recalls,ui),search:()=>SearchStudy.render(data.searches,button,esc),course:overview,unit:lesson,lab:labPage,exam,library,paper,code:codePage,project,notebook};
    page=Object.hasOwn(pages,route)?route:'today';
    unit=page==='unit'?units.find(u=>u.id===k):null;
    if(!unit&&page==='unit') page='course';
    course=courses.find(x=>x.id===(unit?c:k)&&(!unit||x.units.includes(unit.id)))||
      courses.find(x=>unit&&x.units.includes(unit.id))||courses[0];
    list=course.units.map(key=>units.find(u=>u.id===key));
    id=page==='paper'?selection(papers,k):page==='code'?selection(StudyExercises,k):k;
    lab=unit?.lab||(page==='work'&&Object.hasOwn(Workshops,k)?Workshops[k].lab:selection(labs,k));
    params={...(data.params[lab]||defaults(lab))};
    if(unit&&(data.notes.resume!==unit.id||!text('seen-'+unit.id))) {data.notes['seen-'+unit.id]='opened';data.notes.resume=unit.id;save();}
    const active=({cues:'lab',bridge:'catalog',review:'today',specialize:'catalog',research:'catalog',reading:'catalog',response:'catalog',schools:'catalog',school:'catalog',pathway:'catalog',defense:'catalog',paths:'catalog',work:'campus',standards:'campus',program:'today',challenge:'campus',coverage:'campus',contribute:'campus',profile:'today',bench:'lab',compute:'code',practicum:'catalog',course:'catalog',questions:'catalog',milestone:'catalog',transcript:'today',guide:'today',assessment:'today',check:'today',history:'atlas',seminar:'seminar',inquiry:'academy',trial:'academy',builder:'project',recall:'lab',search:'lab',unit:'catalog',exam:'catalog',paper:'library'})[page]||page;
    nav.innerHTML=['academy','catalog','lab','atlas','seminar','today'].map(k=>'<a href="#'+k+'"'+(active===k?' aria-current="page"':'')+'>'+({academy:'Academy',catalog:'Courses',lab:'Labs',atlas:'Knowledge Atlas',seminar:'Seminar',today:'My study'}[k])+'</a>').join('');
    main.dataset.page=page;
    // Do not expose a new form just because the previous answer was submitted.
    main.innerHTML=page==='check'?academy.check(k,options?.afterCheck):pages[page]();
    if((page==='check'&&!options?.afterCheck)||el('mix'))save();
    inquiry.enhance(page,unit,course);faculty.enhance(page);
    if(el('assignment')) Builder.levels(el('assignment'),assignment);
    if(el('round')) el('round').innerHTML=SearchStudy.round(data.searches.at(-1));
    if(el('plot'))refreshPlot();
    document.title=main.querySelector('h1').textContent+' · Mind Atlas';
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
    if(unit&&section==='experiment') {
      const exp=main.querySelector('.experiment');
      exp.tabIndex=-1;exp.focus({preventScroll:true});exp.scrollIntoView();
    }
  }
  function download(name,value,type='text/plain') {
    const a=document.createElement('a');
    a.download='mind-atlas-'+name;
    a.href=URL.createObjectURL(new Blob([value],{type}));
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  const el=id=>document.getElementById(id);
  function updateControls() {
    data.params[lab]={...params};
    save();
    el('controls').innerHTML=controls();
    refreshPlot();
  }
  main.addEventListener('input',e=>{
    const node=e.target;
    const {note,param}=node.dataset;
    if(node.dataset.shape){node.closest('.sequence').querySelector('.derivation').innerHTML=Faculty.figure(node.dataset.shape,+node.value);return;}
    if(node.id==='parse-index'){
      el('rank').textContent=node.value;
      el('parsed').innerHTML=Instruments.tree(labs.chart.run(params),Number(node.value)-1);
      return;
    }
    if(node.id==='unknown-count')return ResearchEthics.update(node);
    if(node.id==='standard-search')return depth.search(node.value);
    if(node.id==='catalog-search') {daily.search(node.value);return;}
    if(node.dataset.aid) {
      const key='outside-'+node.dataset.aid;
      if(node.checked)data.notes[key]='yes';
      else delete data.notes[key];
      save();return;
    }
    if(note) {
      data.notes[note]=node.value;
      if(note.startsWith('debate-')){
        const branch=main.querySelector('[data-branch="'+note+'"] span');
        if(branch)branch.textContent=node.value||'Add a statement';
      }
    }
    else if(param) {
      params[param]=Number(node.value);
      data.params[lab]={...params};
      if(lab==='retention'&&param==='mode') for(const k of ['half','amplitude','exponent']) el('control-'+k).parentElement.hidden=!!params.mode;
      if(node.tagName==='INPUT') node.previousElementSibling.textContent=node.value;
      refreshPlot();
    } else if(node.closest('#assignment')) {el('paired').innerHTML='';el('assignment-status').textContent='';return;}
    else if(node.id==='editor'){delete data.notes['test-'+id];data.code[id]=node.value;}
    else if(node.id==='search') {
      let matches=0;
      for(const a of el('books').children) {
        a.hidden=!papers[a.hash.split('/')[1]].join(' ').toLowerCase().includes(node.value.trim().toLowerCase());
        if(!a.hidden) matches++;
      }
      for(const item of el('terms').children) {
        item.hidden=!item.textContent.toLowerCase().includes(node.value.trim().toLowerCase());
        if(!item.hidden) matches++;
      }
      el('none').hidden=!!matches;
      return;
    } else return;
    save();
  });
  main.addEventListener('submit',e=>{
    e.preventDefault();
    const form=e.target;
    if(cues.submit(form)||specialization.submit(form)||university.submit(form)||university.experiment(form))return;
    if(faculty.submit(form)||inquiry.submit(form))return;
    if(form.id==='defend')return depth.submit(form);
    if(['mix','curriculum'].includes(form.id))return campus.submit(form);
    if(form.id==='contrast') return bench.submit(form);
    if(form.id==='goals') {
      Object.assign(data.notes,Object.fromEntries(new FormData(form)));save();render();
      el('goal-status').textContent='Your plan has been updated.';return;
    }
    if(form.id==='integrated') {
      const m=Degree.milestones.find(x=>x.id===form.dataset.id);
      const out=el('case-result');
      if(!text('case-'+m.id)) {out.textContent='Write a defense before submitting.';form.querySelector('textarea').focus();return;}
      const r=ExamForms.attempt(m.id,m.tasks.map((_,i)=>form.elements['q'+i].valueAsNumber),data.notes['case-'+m.id]||'');
      data.exams.push(r);data.notes['submitted-'+m.id+'-'+data.exams.length]=text('case-'+m.id);save();
      el('case-rubric').hidden=false;
      out.innerHTML='<h3>Calculations · '+score(r)+'</h3>'+m.tasks.map((t,i)=>'<p>'+(grade(r)[i]?'Correct':'Revisit')+' · '+esc(t[2])+'</p>').join('')+'<p>Defense saved for human review. A repeat uses the same case.</p>';
      out.focus();return;
    }
    if(form.id==='assignment') {
      const a=Builder.read(form),v=form.elements.prediction.value.trim();
      if(!Builder.valid(a)||!v) {el('assignment-status').textContent='Write the prompt and prediction and choose two different valid settings.';return;}
      const runs=Builder.runs(a,v);
      data.runs.push(...runs);save();
      el('assignment-status').textContent='Two runs saved to the notebook.';
      el('paired').innerHTML=runs.map((r,i)=>box('Condition '+(i?'B':'A'),'<p>'+esc(describe(r))+'</p><small>'+esc(settings(r.params))+'</small>')).join('')+
        link('notebook','Review and replay →')+field('assignment-'+data.runs.length,'Contrast both results. What is still uncertain?');
      return;
    }
    if(form.id==='diagnostic') {
      const {answer,confidence}=form.elements,k=form.dataset.id;
      const r=Assessment.submit(data,k,answer.valueAsNumber,confidence.valueAsNumber,
        form.elements.aided.checked||!!form.querySelector('details[open]'));
      save();render({afterCheck:true});
      const out=el('feedback');
      out.innerHTML=box(Assessment.correct(r)?'Calculation holds':'Try a different approach','<p>'+esc(Assessment.feedback(r))+'</p><p>Confidence '+r.confidence+'% · '+(r.helped?'assisted':'unaided')+' · '+esc(Assessment.record(data,k).state)+' · next delay ends '+date(r.at+Assessment.week)+'</p>'+
        link('unit/'+k,'Work through the lesson →')+'<p>'+link('assessment','Next recommended check →')+'</p>');
      out.focus();return;
    }
    if(form.id==='recall-plan') {
      const prediction=form.elements.prediction.value.trim();
      if(!prediction) {form.elements.prediction.focus();return;}
      data.recalls.push({at:Date.now(),seed:crypto.getRandomValues(new Uint32Array(1))[0]||1,prediction,delay:+form.elements.delay.value,studied:0,practice:[],start:null,scores:[],end:null});
      save();render();return;
    }
    if(form.id==='recall-step') {
      Recall.advance(data.recalls.at(-1),form.elements.response?.value||'');
      save();render();el('response')?.focus();return;
    }
    if(form.id==='configure') {
      const v=Object.fromEntries(new FormData(form));
      if(!v.prediction.trim()) {form.elements.prediction.focus();return;}
      data.searches.push({at:Date.now(),seed:crypto.getRandomValues(new Uint32Array(1))[0]||1,answers:[],
        n:+v.n,rare:+v.rare,size:+v.size,prediction:v.prediction});
      save();render(); el('round').scrollIntoView({block:'center'});return;
    }
    if(form.id==='quiz') {
      const index=Number(form.dataset.form);
      const value=Number(form.elements.value.value);
      const supported=text('support-'+unit.id)==='used';
      data.results.push({at:Date.now(),id:unit.id,form:index,value,...(supported?{assisted:true}:{})});
      delete data.notes['support-'+unit.id];
      save();
      const st=progress(data,unit), pass=correct(unit,index,value);
      el('practice').innerHTML='<div role="status" tabindex="-1">'+tag(st.status)+'<h2>'+(pass?'That calculation holds.':'Revisit the calculation.')+'</h2><p>'+esc(unit.tasks[index][2])+'</p><p>Your answer '+value+' · target '+unit.tasks[index][1]+'. '+(supported?'Guided practice recorded. Use another form without help to advance.':'Next check '+date(st.due)+'.')+'</p>'+
        (st.compared&&st.written?'':'<p>For the full investigation, record two different settings and defend your conclusion.</p>')+
        button('practice','Practice again')+'</div>';
      el('practice').firstChild.focus();
    } else if(form.id==='exam') {
      const r=ExamForms.attempt(course.id,list.map(u=>form.elements.namedItem(u.id).valueAsNumber),data.notes['defense-'+course.id]||'');
      data.exams.push(r);
      save();
      el('exam-result').innerHTML=box('Calculations · '+score(r),grade(r).map((ok,i)=>'<p>'+(ok?'Correct':'Revisit')+' · '+link(path(list[i]),list[i].title)+' · '+esc(list[i].tasks[2][2])+'</p>').join('')+'<p>Repeat attempts reuse these questions. Explain each step to someone else before claiming mastery.</p>');
      el('exam-result').focus();
    }
  });
  main.addEventListener('change',async e=>{
    if(e.target.closest('#contrast')&&e.target.name==='variable')return bench.levels(e.target.form);
    if(e.target.id==='variable') {Builder.levels(el('assignment'));return;}
    if(e.target.id==='assignment-load') {
      const file=e.target.files[0];if(!file) return;
      const out=el('load-status');
      try {
        if(file.size>20000) throw Error();
        const a=JSON.parse(await file.text());
        if(!out.isConnected) return;
        if(!Builder.valid(a)) throw Error();
        assignment=a;
        if(location.hash==='#builder/'+a.unit) render();else location.hash='builder/'+a.unit;
      } catch {out.textContent='Invalid assignment. Existing work kept.';}
      return;
    }
    if(e.target.id!=='import') return;
    const file=e.target.files[0], target=el('import-status'), confirm=el('confirm'), seq=++importSequence;
    pending=null;
    confirm.textContent='';target.textContent='';
    if(!file) return;
    try {
      if(file.size>20000000) throw Error();
      const parsed=validate(JSON.parse(await file.text()));
      if(!target.isConnected || seq!==importSequence) return;
      if(locked) {target.textContent='Storage is locked. Export current work and reload before importing.';return;}
      pending=parsed;
      const unknown=parsed.exams.filter(r=>!r.form).length;
      target.textContent=parsed.runs.length+' runs, '+parsed.results.length+' answers, '+parsed.exams.length+' exams. '+
        (unknown?unknown+' exams will be preserved without a score because their original forms are unavailable. ':'')+
        'Back up your current work before replacing it.';
      confirm.innerHTML=button('replace','Replace study data');
    } catch {if(seq===importSequence) target.textContent='Invalid or incompatible backup. No changes made.';}
  });
  main.addEventListener('click',async e=>{
    if(e.target.dataset.pack)return university.install(e.target.dataset.pack);
    if(e.target.dataset.table)return university.exportRuns(e.target.dataset.table);
    const branch=e.target.closest('[data-branch]');
    if(branch){main.querySelector('[data-note="'+branch.dataset.branch+'"]').focus();return;}
    const tile=e.target.closest('[data-tile]');
    if(tile&&lab==='segment'){
      const i=Number(tile.dataset.tile),seq=PathModels.unpack(params.stream);
      seq[i]=(seq[i]+1)%3;
      params.stream=PathModels.pack(seq);
      updateControls();
      main.querySelector('[data-tile="'+i+'"]').focus({preventScroll:true});
      return;
    }
    if(e.target.closest('#tutor summary')) {
      const k=el('diagnostic').dataset.id;
      data.notes['hint-'+k]='used';save();
    }
    const action=e.target.closest('button')?.dataset.action;
    if(!action) return;
    if(action.startsWith('depth-'))return depth.action(action);
    if(action==='next-diagnostic')return render();
    if(action==='graph-export')return campus.exportGraph();
    if(page==='bench')return bench.action(action);
    if(page==='compute')return compute.action(action);
    if(action==='stop-code'&&cleanup){cleanup();el('output').textContent='Stopped.';if(el('custom-result'))el('custom-result').textContent='Stopped.';}
    if(action.startsWith('unseal-')||action.startsWith('compare-')) {
      const first=action.startsWith('unseal-'),k=action.split('-')[1],src=(first?'caseplan-':'attempt-')+k;
      if(!text(src)) {el('case-message').textContent='Write your reasoning before revealing the next section.';main.querySelector('textarea').focus();return;}
      data.notes[(first?'commitment-':'answer-')+k]=text(src);
      delete data.notes[src];save();render();main.querySelector('textarea').focus();return;
    }
    if(action.startsWith('time-')) {
      data.notes.duration=action.slice(5);save();render();
      main.querySelector('[aria-pressed=true]').focus();return;
    }
    if(action==='plan-session'||action==='resume-recall') {render();return;}
    if(action==='assignment-file') {
      const a=Builder.read(el('assignment'));
      if(!Builder.valid(a)) {el('assignment-status').textContent='Enter a question and two distinct settings within range.';return;}
      download('assignment.json',JSON.stringify(a,null,2),'application/json');return;
    }
    if(action==='case-report')download('written-assessments.txt',university.report(),'text/plain');
    if(action==='figure') download(lab+'.svg',el('plot').querySelector('svg').outerHTML,'image/svg+xml');
    if(action.startsWith('recallcsv-')) download('recall.csv',Recall.csv(data.recalls[Number(action.slice(10))]),'text/csv');
    if(action==='yes'||action==='no') {
      const r=data.searches.at(-1);
      r.answers.push(Number(action==='yes')); save();
      if(r.answers.length===2*r.n) {
        render();el('search-records').scrollIntoView();return;
      }
      el('round').innerHTML=SearchStudy.round(r);
      el('round').querySelector('[data-action="'+action+'"]').focus({preventScroll:true});
    }
    if(action.startsWith('searchcsv-')) download('visual-search.csv',SearchStudy.csv(data.searches[+action.slice(10)]),'text/csv');
    if(action==='replicate') el('repetitions').innerHTML=StudyFigures.intervals(params);
    if(action==='practice') {el('practice').innerHTML=quiz(unit);el('practice').querySelector('input').focus();}
    if(action==='reset') {params=defaults(lab);updateControls();}
    if(action==='record') {
      const prediction=text(unit?'predict-'+unit.id:'hyp-'+lab);
      if(!prediction) {el('record-status').textContent='Write your prediction first.';main.querySelector('[data-note]').focus();return;}
      data.runs.push({at:Date.now(),lab,params:{...params},unit:unit?.id||'',prediction});
      save();
      el('record-status').textContent='Recorded run '+data.runs.length+'. '+describe(data.runs.at(-1));
      el('history').innerHTML=history();
    }
    if(action.startsWith('restore-')) {
      const r=data.runs[Number(action.slice(8))];
      data.params[r.lab]={...r.params}; save();
      if(page==='notebook') location.hash='lab/'+r.lab;
      else {params={...r.params};updateControls();el('controls').scrollIntoView();}
    }
    if(action.startsWith('oldcsv-')){
      const i=Number(action.slice(7)),r=data.runs[i];
      if(r&&compareLegacy(r)){
        const model=labs[r.lab];
        download('run-'+(i+1)+'-earlier.csv',model.csv+'\n'+model.legacyRun(r.params).rows.map(x=>x.join(',')).join('\n'),'text/csv');
      }
    }
    if(action.startsWith('csv-')) {
      const r=data.runs[Number(action.slice(4))];
      download('run-'+(Number(action.slice(4))+1)+'.csv',(labs[r.lab].csv||'signal,score')+'\n'+labs[r.lab].run(r.params).rows.map(x=>x.join(',')).join('\n'),'text/csv');
    }
    if(action==='commit') {
      const [question,prediction,design]=['question','prediction','design'].map(text);
      if(!question||!prediction||!design) {el('plan-status').textContent='Complete all three fields.';return;}
      data.plans.push({question,prediction,design,at:Date.now(),start:data.runs.length});save();render();
      el('plan-status').textContent='Plan recorded. Earlier versions remain in the portfolio.';
    }
    if(action==='portfolio') download('portfolio.txt',portfolio());
    if(action==='backup') download('study.json',JSON.stringify(data),'application/json');
    if(action==='rollback') {
      try {
        const previous=store.rollback();
        if(!previous) throw Error();
        download('pre-upgrade.json',previous,'application/json');
      } catch {el('import-status').textContent='Pre-upgrade file unavailable.';}
    }
    if(action==='replace'&&pending) {
      if(locked) {el('import-status').textContent='Storage is locked. No changes made.';return;}
      try {data=store.replace(pending);}
      catch {el('import-status').textContent='Storage changed or unavailable. Existing data kept.';return;}
      warning.hidden=true;
      render();
      el('import-status').textContent='Study backup restored.';
    }
    if(action==='run-code') runCode();
    if(action==='custom') runCode(true);
    if(action==='cell'&&cell) download('case-'+id+'.json',JSON.stringify(cell,null,2),'application/json');
    if(action==='starter') {cleanup?.();el('editor').value=StudyExercises[id][2];delete data.code[id];delete data.notes['test-'+id];save();el('output').textContent='Starter restored.';}
    if(action==='analyze') {
      const out=el('analysis');
      try {
        const file=el('data-file').files[0], cut=el('cutoff').valueAsNumber;
        if(!file||file.size>1000000||!Number.isFinite(cut)) throw Error('Choose a CSV under 1 MB and enter a finite threshold.');
        const r=confusion(parseCSV(await file.text()),cut);
        out.innerHTML=counts(r)+'<p>Assumes independent observations and a fixed threshold. Do not interpret repeated responses as independent participants.</p>';
      } catch(err) {out.textContent=err.message;}
    }
  });
  window.addEventListener('keydown',e=>{
    if(el('mentor').open)return;
    if(!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&el('round')&&/^[yn]$/i.test(e.key)) {
      const answer=e.key.toLowerCase()==='y'?'yes':'no';
      el('round').querySelector('[data-action="'+answer+'"]').click();
    }
  });
  window.addEventListener('hashchange',()=>{if(location.hash==='#content') main.focus();else render();});
  render();
  if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('../worker.js').then(reg=>{
    const notice=()=>{
      if(!reg.waiting||!reg.active||el('upgrade'))return;
      const banner=document.createElement('p');
      banner.id='upgrade';banner.className='wrap';banner.setAttribute('role','status');
      banner.textContent='Update ready. Back up your work, close all Mind Atlas tabs and installed windows, then reopen to use the new version.';
      main.before(banner);
    };
    const watch=()=>reg.installing?.addEventListener('statechange',notice);
    notice();watch();reg.addEventListener('updatefound',watch);
  }).catch(()=>{});
})();
