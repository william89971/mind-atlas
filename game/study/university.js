// Study routes use stable course and unit IDs. Text is always escaped, including imported drafts.
(() => {
  const {courses}=StudyProgram;
  const course=id=>courses.find(c=>c.id===id);
  const week=7*86400000;
  const section=id=>Seminars[Degree.course(id)?.id]?.sections.find(s=>s.unit===id);
  const find=(collection,id)=>Object.hasOwn(collection,id??'')?collection[id]:null;
  const name=(unit,stage)=>'paper-v1-'+unit+'-'+stage;
  function create(ui) {
    const {get,link,title,box,tag,date,esc,field,text,details,save,render,download}=ui;
    const p=s=>'<p>'+esc(s)+'</p>';
    const refs=list=>list.map(([label,url,task])=>`<p><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a><br>${esc(task)}</p>`).join('');
    const unitLink=id=>link('unit/'+id,Degree.unit(id).title);
    const chapters=c=>Seminars[c.id].sections.map(s=>link('reading/'+s.unit,s.title)).join('');
    const nav=items=>'<aside class="margin">'+items+'</aside>';
    function record(id,stage) {
      const raw=text(name(id,stage));
      if(!raw)return null;
      try{
        const x=JSON.parse(raw);
        if(x.unit===id&&x.stage===stage&&x.version===1&&Number.isSafeInteger(x.opened)&&x.opened>0&&
          Number.isSafeInteger(x.at)&&x.at>=x.opened&&x.at<8640000000000000-week&&
          typeof x.answer==='string'&&x.answer.trim()&&['low','medium','high'].includes(x.confidence)&&
          ['independent','assisted','familiar'].includes(x.condition)&&typeof x.resumed==='boolean')return x;
      }catch{}
      return null;
    }
    const label=x=>x.resumed||x.condition!=='independent'?'Practice · reopened, familiar or assisted':'Reported independent · awaiting review';
    function nextCase(id){
      const start=record(id,'initial');
      return 'response/'+id+(start&&Date.now()>=start.at+week?'/delayed':'');
    }
    function progress(id) {
      const initial=record(id,'initial'),delayed=record(id,'delayed');
      if(delayed)return 'Both responses recorded · '+(text(name(id,'initial')+'-review')&&text(name(id,'delayed')+'-review')?'reader notes saved':'review needed');
      if(initial)return Date.now()>=initial.at+week?'Delayed case available':'Return '+date(initial.at+week);
      return text(name(id,'initial')+'-open')?'Resume draft':'Start an independent case';
    }
    function coursePage(id) {
      const c=course(id);
      if(!c)return schools();
      const a=Seminars[id];
      return link('course/'+id,'← '+c.title)+title('Research seminar  /  '+c.title,a.title,a.question)+
        '<div class="folio"><div>'+box('Before you start',p(a.preparation)+(find(Bridges,id)?link('bridge/'+id,'Prepare · '+Bridges[id].title+' →','btn'):'')+p('Work through each original lesson and its experiment, then study the corresponding case. Save your first explanation before inspecting the comparison. Return after seven days to defend a different case.'))+
        a.sections.map((s,i)=>box((i+1)+' · '+s.title,p(Degree.unit(s.unit).objective)+
          '<div class="actions">'+link('unit/'+s.unit+'/'+id,'Original lesson')+link('reading/'+s.unit,'Study the case →','btn primary')+
          link(nextCase(s.unit),progress(s.unit))+'</div>')).join('')+
        box('Research project',p(a.project)+(id==='memory'?link('cues','Try a private cue experiment →','btn'):'')+(id==='signal'?link('downloads','Investigate the original observer table and test rival forecasts →'):'')+field('proposal-v1-'+id,'Prediction, assumptions and an observation that would change your mind')+
          (a.followup?details('Reveal the comparison data after saving your forecast',p(a.followup)):'')+
          field('research-v1-'+id,'Analysis, evidence, rival explanation and limitations',7)+details('Review the project',p(a.rubric))+
          field('revision-v1-'+id,'Reader objections, corrections and remaining uncertainty')+
          link('compute/science','Open scientific notebook →'))+
        box('Read with a question · online',refs(a.sources))+'</div>'+nav(tag('Course evidence')+(id==='memory'?link('cues','Private cue experiment'):'')+link('exam/'+id,'Cumulative calculation exam')+
          link('practicum/'+id,'Independent problem set')+link('notebook','Back up your writing')+
          p('A reader must check the project and both responses for every objective. Submitted writing cannot establish mastery.'))+'</div>';
    }
    function bridge(id){
      const b=find(Bridges,id);
      if(!b)return schools();
      const key='bridge-v1-'+id;
      return link('research/'+id,'← '+course(id).title)+title('Preparation  /  Guided practice',b.title,
        'Read the explanation and work through the example. Save a solution before opening the comparison. This exercise is practice.')+
        '<div class="folio"><article class="bridge-text">'+p(b.teach)+box('Worked example',p(b.example))+
        box('Try a new case',p(b.task)+field(key,'Your approach and reasoning',6)+details('Request a hint',p(b.hint))+
          details('Compare solutions',p(b.solution)+p(b.reader))+field(key+'-revision','What would you change after comparison?',4))+
        box('Sources · online',refs(b.sources))+link('research/'+id,'Return to the research seminar →','btn primary')+
        '</article>'+nav(tag('Supporting lessons')+b.needs.map(unitLink).join('')+link('notebook','Back up your work'))+'</div>';
    }
    function reading(id) {
      const s=section(id);
      if(!s)return schools();
      const u=Degree.unit(id), c=Degree.course(id), needs=Campus.needs(u);
      return link('research/'+c.id,'← '+Seminars[c.id].title)+title('Field notes  /  '+c.title,s.title,u.objective)+
        '<div class="folio"><article class="uni-text">'+p(s.teach)+box('Worked example',p(s.worked))+
        box('Before you investigate',p(s.predict)+field('forecast-v1-'+id,'Predict the result and explain your reasoning',2))+
        box('Run a comparison',p(s.investigate)+link('unit/'+id+'/'+c.id+'/experiment','Original experiment →')+
        field('contrast-v1-'+id,'Record the conditions, result and uncertainty')+details('Check your interpretation',p(s.check))+
        details('Where reasoning can go wrong',p(s.repair))+field('revise-v1-'+id,'What changed your mind?'))+
        '<div class="actions">'+link(nextCase(id),progress(id)+' →','btn primary')+link('research/'+c.id,'Research project')+'</div></article>'+
        nav(tag('Preparation')+unitLink(id)+needs.map(unitLink).join('')+tag('In this seminar')+chapters(c)+link('notebook','Back up your writing'))+'</div>';
    }
    function assessment(id){
      if(id?.startsWith('pathway-')){
        const key=id.slice(8),a=find(programs,key);
        if(!a)return;
        const [delayed,standard]=UniversityCatalog.defenses[key];
        return {title:a[0],independent:a[3],solution:a[4],delayed,standard};
      }
      if(!id?.startsWith('school-'))return section(id);
      const course=Specialization.read(id.slice(7));
      if(course)return {title:course.title,independent:course.project,solution:course.rubric,delayed:course.defense,standard:course.standard};
    }
    function response(id,stage) {
      const s=assessment(id);
      if(!s)return schools();
      stage=stage==='delayed'?'delayed':'initial';
      const initial=record(id,'initial'),later=stage==='delayed',key=name(id,stage);
      const joint=id.startsWith('pathway-'),advanced=id.startsWith('school-'), home=joint?'pathway/'+id.slice(8):advanced?'specialize/'+id.slice(7):'reading/'+id;
      const start=link(home,'← Study notes')+title('Written assessment  /  '+(later?'Delayed':'First')+' case',s.title,
        'Use your own reasoning. State your assumptions and show your work. Declare any assistance. A human reader must judge your explanation.');
      if(later&&(!initial||Date.now()<initial.at+week))return start+p(initial?'A new problem opens '+date(initial.at+week)+'.':'Submit the initial response first.')+link('response/'+id,'First case');
      const item=record(id,stage), problem=later?s.delayed:s.independent;
      if(text(key)&&!item)return start+p('The saved response could not be read. It was preserved. Export your notebook before restoring a known good copy.');
      if(item)return start+'<div class="prose">'+p(problem)+box('Your response',p(item.answer)+p(date(item.at)+' · '+label(item)+' · '+item.confidence+' confidence'))+
        details(later?'Reader criteria':'Compare your solution',p(later?s.standard:s.solution))+
        (Object.hasOwn(ReaderCases,id)?details('Reader practice · constructed example',
          later?p(ReaderCases[id][2]):p('A tempting response · '+ReaderCases[id][0])+p('A stronger argument · '+ReaderCases[id][1])):'')+
        field(key+'-review','Reader, evidence for each judgment and objections',5)+
        field(key+'-revision','Your revision and a prediction that could still fail',4)+link('review','Reader review and export →')+
        (later?link(advanced||joint?home:'research/'+Degree.course(id).id,'Return to the project →'):link('response/'+id+'/delayed',progress(id)+' →','btn'))+'</div>';
      if(!text(key+'-open'))return start+p('Open when ready. Leaving and reopening the task marks it as practice. Your draft remains available.')+
        `<form data-paper="${key}" data-step="open"><button class="btn primary">Open the case</button></form>`;
      if(active!==key){get().notes[key+'-reopened']='yes';save();}
      return start+`<form class="prose" data-paper="${key}" data-step="submit">
        ${text(key+'-reopened')?p('Resumed draft · practice only'):''}${p(problem)}
        ${field(key+'-draft','Your argument and supporting work',7)}
        <label>Confidence<select name="confidence" required><option value="">Choose one</option><option>low</option><option>medium</option><option>high</option></select></label>
        <label>Conditions<select name="condition" required><option value="">Choose one</option><option value="independent">Unaided first attempt</option><option value="assisted">Received help</option><option value="familiar">Previously seen</option></select></label>
        <p>Submission locks your response. You can add review notes afterward.</p>
        <button class="btn primary">Submit for review</button><p role="alert"></p></form>`;
    }
    let active=null;
    function submit(form) {
      if(form.id==='policy'){sensitivity();return true;}
      if(!form.dataset.paper)return false;
      const [,id,part]=location.hash.slice(1).split('/');
      const stage=part==='delayed'?'delayed':'initial', key=name(id,stage),notes=get().notes;
      if(!assessment(id)||key!==form.dataset.paper||text(key))return true;
      if(stage==='delayed'&&!(record(id,'initial')?.at+week<=Date.now()))return true;
      if(form.dataset.step==='open'){
        if(!text(key+'-open')) {
          notes[key+'-open']=String(Date.now()); active=key;
          if(id.startsWith('pathway-')&&stage==='initial'){
            const draft=['hypothesis','methods','argument','defense'].map(k=>text(k+'-v1-'+id.slice(8))).filter(Boolean).join('\n\n');
            if(draft&&draft.length<=15000)notes[key+'-draft']=draft;
            notes[key+'-reopened']='yes';
          }
          if(id.startsWith('school-')&&stage==='initial'){
            const draft=text('specialization-v1-'+id.slice(7)+'-project');
            if(draft){notes[key+'-draft']=draft;notes[key+'-reopened']='yes';}
          }
        }
      }else{
        const opened=Number(text(key+'-open')), at=Date.now();
        const answer=text(key+'-draft'), values=new FormData(form);
        const serialized=JSON.stringify({version:1,unit:id,stage,opened,at,answer,resumed:!!text(key+'-reopened'),
          confidence:values.get('confidence'),condition:values.get('condition')});
        if(!answer||serialized.length>16000||!Number.isSafeInteger(opened)||opened<=0||opened>at){
          form.querySelector('[role=alert]').textContent='Supply a response, check your device clock and keep the answer under 15,000 characters. Your draft is preserved.';
          return true;
        }
        notes[key]=serialized;
        delete notes[key+'-draft'];
      }
      save();render();active=null;return true;
    }
    const {schools:catalog,programs}=UniversityCatalog;
    const entries=Object.entries;
    const core=[
      ['Mathematical reasoning','unit/functions','Recover a rule from observations and check units.'],
      ['Statistics','unit/sampling','Build an interval, then ask which observations are independent.'],
      ['Logic','unit/logicform','Find a counterexample that satisfies every premise.'],
      ['Scientific programming','compute/science/samples','Predict output, run Python, then test a boundary case.'],
      ['Scientific methods','unit/assignment','Separate assignment, receipt and follow-up.'],
      ['Critical reasoning','seminar/signal','Reconstruct a claim before presenting a rival.'],
      ['Academic communication','school/communication','Write and revise an invitation that respects refusal.']
    ];
    const allCases=()=>[...StudyProgram.units.map(u=>u.id),...Object.keys(catalog).map(id=>'school-'+id),...Object.keys(programs).map(id=>'pathway-'+id)];
    function caseReport(id,stage){
      const row=record(id,stage);
      if(!row)return '';
      const item=assessment(id),key=name(id,stage);
      return [item.title+' · '+stage+' · '+key,
        stage==='initial'?item.independent:item.delayed,
        'Opened '+new Date(row.opened).toISOString()+' · submitted '+new Date(row.at).toISOString(),
        'Reported '+row.condition+' · '+row.confidence+' confidence · '+(row.resumed?'reopened or prepared':'one opening'),
        'Response',row.answer,'Comparison for the reader',stage==='initial'?item.solution:item.standard,
        'Reader notes',text(key+'-review')||'None','Revision',text(key+'-revision')||'None'].join('\n\n');
    }
    function report(){
      const cases=allCases().flatMap(id=>['initial','delayed'].map(stage=>caseReport(id,stage))).filter(Boolean);
      return cases.length?['Written assessments · Self-reported work, no verified grades',...cases].join('\n\n————\n\n'):'';
    }
    function review(){
      const rows=allCases().flatMap(id=>['initial','delayed'].map(stage=>({id,stage,r:record(id,stage)})))
        .filter(x=>x.r).sort((a,b)=>b.r.at-a.r.at);
      const awaiting=rows.filter(x=>!text(name(x.id,x.stage)+'-review'));
      const show=({id,stage,r})=>{
        const key=name(id,stage),title=assessment(id).title;
        const state=!text(key+'-review')?'Needs reader notes':text(key+'-revision')?'Revision saved':'Review notes saved';
        return '<article><h3>'+link('response/'+id+(stage==='delayed'?'/delayed':''),title+' →')+'</h3>'+
          p((stage==='initial'?'First submission':'Delayed defense')+' · '+date(r.at)+' · '+state)+
          p('Reported '+r.condition+' · '+r.confidence+' confidence'+(r.resumed?' · practice after reopening or preparation':''))+
          details('Read the record',p(caseReport(id,stage)))+'</article>';
      };
      return link('today','← My study')+title('Local portfolio  /  Written work','Reader review',
        'Bring a reader your first response and a changed problem. Keep the original answer intact. Record their objection, then write a revision.')+
        '<div class="folio"><div>'+box('Review queue',p(awaiting.length+' of '+rows.length+' submissions have no reader notes. A note or revision is not a grade.')+
          (rows.length?'<button class="btn" type="button" data-action="case-report">Export submitted work · TXT</button>'+p('Includes responses, comparison criteria, reader notes and revisions. Inspect private material before sharing.')+
            '<div class="uni-records">'+rows.map(show).join('')+'</div>':link('schools','Choose an investigation →')))+
          queue()+'</div>'+nav(tag('For the reader')+p('Check the reasoning before opening the comparison. Name the decisive step and a possible counterexample. Ask for a new prediction under a changed assumption. Record disagreements and the conditions of any assistance.')+
          link('notebook','Full notebook backup →'))+'</div>';
    }
    function queue(){
      const all=allCases();
      const due=all.filter(id=>record(id,'initial')&&!record(id,'delayed')&&record(id,'initial').at+week<=Date.now());
      const drafts=all.filter(id=>['initial','delayed'].some(stage=>text(name(id,stage)+'-open')&&!record(id,stage)));
      const pending=[...new Set([...due,...drafts])];
      return pending.length?box('Your next written cases',pending.map(id=>p(assessment(id).title)+
        link('response/'+id+(record(id,'initial')?'/delayed':''),progress(id)+' →')).join('')):'';
    }
    function schools(){
      return title('Open university  /  Independent study','Schools & programs','Start with a shared foundation or follow one question across disciplines. These pathways are in development and carry no university credit.')+
        '<div class="actions">'+link('inquiry','Guided investigation','btn primary')+link('preparation','Berkeley preparation →')+link('review','Reader review →')+link('downloads','Offline materials →')+'</div>'+queue()+
        '<div class="school-list">'+entries(catalog).map(([id,s],i)=>`<article>${tag('0'+(i+1)+'  /  School')}<h2>${link('school/'+id,s.title+' →')}</h2>${p(s.question)}</article>`).join('')+'</div>'+
        '<div class="folio"><section><h2>Shared foundations</h2>'+core.map(([name,url,aim])=>'<p>'+link(url,name+' →')+'<br>'+esc(aim)+'</p>').join('')+'</section>'+
        nav(tag('Interdisciplinary projects')+entries(programs).map(([id,[label]])=>link('pathway/'+id,label)).join('')+link('catalog','All original courses →'))+'</div>';
    }
    function prep(){
      return link('schools','← Schools')+title('Independent preparation','Preparing for Berkeley','Use this sequence to practice the skills behind the degree requirements. Consult Berkeley, ASSIST and an adviser about your own courses and admission term.')+
        '<div class="folio"><div>'+box('1 · Quantitative entry',p('Use the rate course to derive a derivative and bound the error of a tangent. Practice statistical thinking by estimating a proportion and testing the consequences of clustered sampling. Compare predictions from two implementations in Python.')+
        link('course/calculuslab','Rates and accumulation')+' · '+link('school/mathematics','Sampling and dependence')+' · '+link('compute/science/samples','Scientific programming'))+
        box('2 · Six ways to explain a mind',p('After the introduction, compare how each discipline explains the same decision. State the observable prediction of each account. Look for a disagreement you could resolve with evidence.')+
        Campus.departments.map(([label,ids,aim])=>p(aim)+link('course/'+ids.split(' ')[0],label+' →')).join(''))+
        box('3 · Defend your reasoning',link('pathway/decision','Human Decision-Making project →')+field('berkeley-portfolio','What can you demonstrate unaided? Which prerequisite or official requirement needs checking?'))+'</div>'+
        nav(tag('Registration resources · online')+refs([['UC Berkeley · Cognitive Science degree requirements','https://cogsci.berkeley.edu/undergraduate-program/major-program/degree-requirements','Check the requirements for your admission term.'],['ASSIST','https://assist.org/','Check official California transfer agreements.']])+link('program','Configure your study plan'))+'</div>';
    }
    function notebook(id){
      const key=({economics:'incidence',strategy:'equilibrium',psychology:'coverage',mathematics:'coverage'})[id];
      return key?link('compute/science/'+key,'Test the model in Python →'):'';
    }
    function school(id) {
      const s=find(catalog,id);
      if(!s)return schools();
      const history=readTrials(id);
      return link('schools','← Schools')+title(s.title,s.lesson,s.question)+
        '<div class="folio"><article class="uni-text">'+p(s.concept)+box('Worked example',p(s.worked))+
        box('Test the model',p(s.predict)+field('propose-v1-'+id,'What do you expect, and why?',2)+
        `<form data-model="${id}"><div class="uni-controls">${s.controls.map(([label,min,max,value],i)=>
          `<label>${esc(label)}<input type="number" min="${min}" max="${max}" step="1" value="${history?.at(-1)?.inputs[i]??value}" name="v${i}" required></label>`).join('')}</div>
          <div class="actions"><button class="btn primary">Record a run</button><button type="button" class="btn" data-table="${id}">Export runs · JSON</button></div>
          <div id="observations" role="status">${showTrials(s,history)}</div></form>`+
          p(s.limit)+field('compare-v1-'+id,'Change one input. Compare two runs and explain what would overturn your prediction.'))+
        box('Independent assignment',p(s.task)+field('school-v1-'+id,'Your analysis and defense',6)+details('Compare after attempting',p(s.key))+field('rebuttal-v1-'+id,'Revise your claim in response to an objection'))+
        box('Specialization',p(Advanced[id].title)+link('specialize/'+id,'Continue to advanced work →','btn primary'))+
        box('Read further · online',refs([s.source])+(id==='strategy'?refs([['YaleCourses · lecture 2 on YouTube','https://www.youtube.com/watch?v=qQ3kFydI_xQ','Rebuild the payoff matrix before watching the analysis.']]):''))+'</article>'+
        nav(notebook(id)+tag('Next in this school')+link('specialize/'+id,Advanced[id].title+' →')+link('response/school-'+id,'Project and delayed defense')+tag('Connected courses')+s.courses.split(' ').map(k=>link('course/'+k,course(k).title)).join('')+
          tag('Projects')+entries(programs).filter(([,a])=>a[1].split(' ').includes(id)).map(([key,[name]])=>link('pathway/'+key,name)).join('')+
          tag('Still to develop')+p(s.gap)+link('downloads','Independent data exercises →'))+'</div>';
    }
    const alertControls=[['Urgent (%)',5,100],['Hit rate (%)',80,100],['False alarm rate (%)',10,100],['Cost of a miss',6,1000]];
    function sensitivity(){
      const out=document.getElementById('policy-result');
      if(!text('hypothesis-v1-decision')){
        out.textContent='Write the rival prediction above before comparing.';
        return;
      }
      const inputs=alertControls.map((_,i)=>document.getElementById('policy-'+i).valueAsNumber);
      const results=UniversityCatalog.alerts(inputs);
      const result=entries(results).map(([k,v])=>k+' · '+fmt(v)).join('\n');
      out.innerHTML='<p class="uni-output">'+esc(result).replaceAll('\n','<br>')+'</p>';
      const key='sensitivity-v1-decision';
      const record=[...inputs].join(', ')+' → '+result;
      const log=[text(key),record].filter(Boolean).join('\n\n');
      if(log.length<=16000){get().notes[key]=log;save();}
      else out.insertAdjacentHTML('beforeend',p('Trial log full. Keep a separate copy of this result.'));
    }
    function decision(){
      return box('When should the policy change?',
        p('Write down what a miss and an interruption cost. Assume each needless interruption costs one unit. Out of 1,000 messages, apply the hit rate only to urgent messages. Apply the false alarm rate only to the rest. Compare costs in the same units. Fractional outputs represent expectations.')+
        '<form id="policy"><div class="uni-controls">'+alertControls.map(([label,v,max],i)=>'<label>'+label+'<input type="number" min="0" max="'+max+'" value="'+esc(text('policy-v1-'+i)||v)+'" step="any" required id="policy-'+i+'" data-note="policy-v1-'+i+'"></label>').join('')+
        '</div><button class="btn">Compare policies</button><div role="status" id="policy-result"></div></form>'+
        (text('sensitivity-v1-decision')?details('Previous trials · urgency, hit rate, false alarm rate and cost','<pre>'+esc(text('sensitivity-v1-decision'))+'</pre>'):'')+
        p('Look for a reversal. Derive its threshold by equating saved misses times their cost with needless interruptions. If alerts cause fatigue, model a declining hit rate and explain which inference fails.')+
        link('unit/habituate','Study habituation →')+' · '+link('reading/assignment','Design a comparison →')+
        field('mechanism-v1-decision','Predict an attention effect. Separate it from a change in response threshold and specify how to test the difference.'));
    }
    function pathway(id){
      const a=find(programs,id);
      if(!a)return schools();
      const [name,areas,needs,project,rubric]=a;
      return link('schools','← Schools')+title('Interdisciplinary capstone',name,project)+
        '<div class="folio"><article>'+box('Before collecting evidence',p('Use supplied or simulated data. Record a prediction before inspecting the contrast. Work involving people requires separate approval and consent.')+
          field('hypothesis-v1-'+id,'Research question, rival prediction and decision rule'))+
        (id==='decision'?decision():'')+box('Build your case',field('methods-v1-'+id,'Methods, exclusions, data provenance and reproducible calculation',6)+link('compute/science','Open scientific notebook →')+
          field('argument-v1-'+id,'Explain where two disciplines agree or conflict. State what the evidence cannot decide.',6))+
        box('Defend a revision',details('Reader criteria',p(rubric))+field('defense-v1-'+id,'Strongest objection, your response and an alternative design',5)+
          p('Ask a reader to test the result under a changed assumption. Save their judgment separately from your first answer. This project is ungraded.')+
          field('reader-v1-'+id,'Reader role, evidence, disagreement and date')+
          p('Lock a concise synthesis for review. This first submission is practice because the rubric includes guidance. A new problem opens after seven days.')+
          link(nextCase('pathway-'+id),progress('pathway-'+id)+' →','btn primary')+link('notebook','Export your portfolio →'))+'</article>'+
        nav(tag('Prior knowledge')+needs.split(' ').map(unitLink).join('')+tag('Investigations')+areas.split(' ').map(k=>link('school/'+k,catalog[k].lesson)).join(''))+'</div>';
    }
    function readTrials(id){
      const raw=text('observations-v1-'+id);
      if(!raw)return [];
      try {
        const list=JSON.parse(raw);
        if(Array.isArray(list)&&list.every(r=>r&&typeof r.prediction==='string'&&Number.isSafeInteger(r.at)&&r.at>=0&&r.at<8640000000000000&&Array.isArray(r.inputs)&&r.inputs.length===catalog[id].controls.length&&
          r.inputs.every((x,i)=>Number.isInteger(x)&&x>=catalog[id].controls[i][1]&&x<=catalog[id].controls[i][2])))return list;
      }catch{}
      return null;
    }
    const fmt=x=>typeof x==='number'?String(+x.toFixed(5)):x;
    function showTrials(s,list){
      if(!list)return p('The saved runs could not be read. Back up the original record before restoring.');
      if(!list.length)return p('Record a prediction before running this constructed example.');
      return list.slice(-2).reverse().map(({at,inputs},i)=>'<section class="uni-output">'+tag((i?'Previous':'Latest')+' · '+date(at))+
        p('Inputs in order · '+inputs.join(', '))+'<dl>'+entries(s.calculate(inputs)).map(([key,v])=>'<dt>'+esc(key)+'</dt><dd>'+esc(fmt(v))+'</dd>').join('')+'</dl></section>').join('')+
        p(list.length+' runs saved. The two latest appear here.');
    }
    function experiment(form){
      const id=form.dataset.model,s=find(catalog,id);
      if(!s)return false;
      const out=form.querySelector('[role=status]'), history=readTrials(id);
      if(!history)return true;
      const prediction=text('propose-v1-'+id);
      if(!prediction){out.textContent='Write your prediction first.';document.querySelector('[data-note="propose-v1-'+id+'"]').focus();return true;}
      const inputs=s.controls.map((_,i)=>form.elements['v'+i].valueAsNumber);
      history.push({at:Date.now(),inputs,prediction});
      const encoded=JSON.stringify(history);
      if(encoded.length>16000){out.textContent='This run exceeds the notebook limit. Export existing runs and shorten your prediction. No previous runs were removed.';return true;}
      get().notes['observations-v1-'+id]=encoded;
      save();out.innerHTML=showTrials(s,history);return true;
    }
    function exportRuns(id){
      const s=catalog[id], rows=readTrials(id);
      if(rows)download(id+'-runs.json',JSON.stringify({version:1,model:s.lesson,assumptions:s.limit,
        controls:s.controls.map(c=>c[0]),runs:rows.map(r=>({...r,outputs:s.calculate(r.inputs)}))},null,2),'application/json');
    }
    const packs={
      psychophysics:['Visual search forecasts','eb81a683518a03a85a9e008a7b233b690ecde9c6671027161a5be53c6e119747'],
      observers:['Historical observers','b7b0ee0e2d1e29316d6912fc333668c19d7e4ef90d7b4e501f78bf97af40a0e2'],
      markets:['Environmental economics','ed018378b1c92301dc980f05a2d6ae220658d6d4f44d631e17e38c7fcc2f9dc2']
    };
    const buttons=()=>entries(packs).map(([key,[name]])=>`<button class="btn" data-pack="${key}">${name}</button>`).join('');
    function downloads(){
      return link('schools','← Schools')+title('Offline library','Take the work with you','The Academy, course seminars, school labs and Field Station install with the core. Choose a data exercise to save and open it, or include all three and scientific Python in one download.')+
        box('Optional materials','<div class="actions">'+buttons()+'<button class="btn primary" data-pack="all">Download everything</button></div>'+
          p('All three data exercises use less than 10 KB. CPython and NumPy use about 16 MB more. Keep this page open while downloading. Already verified files can be reused after interruption.')+
          '<p role="status" id="pack-status"></p>')+
        '<div id="pack-reader"></div>'+link('compute/science','Scientific notebook →')+' · '+link('notebook','Back up your personal work →');
    }
    async function install(key){
      const status=document.getElementById('pack-status'), reader=document.getElementById('pack-reader');
      const controls=[...document.querySelectorAll('[data-pack]')];
      controls.forEach(b=>b.disabled=true);
      status.textContent='Checking files…';
      try{
        const cache=await caches.open('atlas-materials-v1');
        for(const id of key==='all'?Object.keys(packs):[key]){
          const [name,digest]=packs[id];
          const url=new URL('../packs/'+id+'.json?v='+digest,location.href);
          const valid=async r=>r?.ok && Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer())),
              b=>b.toString(16).padStart(2,'0')).join('')===digest;
          let response=await cache.match(url);
          if(!await valid(response)){
            response=await fetch(url,{cache:'no-store'});
            if(!await valid(response))throw Error('Pack integrity');
            await cache.put(url,response.clone());
          }
          if(key==='all')continue;
          const a=await response.json();
          const row=(r,tag)=>'<tr>'+r.map(v=>'<'+tag+'>'+esc(v)+'</'+tag+'>').join('')+'</tr>';
          reader.innerHTML=box(a.title,p(a.source)+p(a.task)+field('pack-v1-'+id,'Prediction and analysis rule')+
            details('Open the data','<table><caption>'+esc(name)+'</caption><thead>'+row(a.columns,'th')+'</thead><tbody>'+a.rows.map(r=>row(r,'td')).join('')+'</tbody></table>'+
              p(a.investigate)+field('analysis-v1-'+id,'Analysis and uncertainty')+details('Compare your result',p(a.answer))+
              p(a.extension)+field('transfer-v1-'+id,'New prediction and interpretation'))+refs([['Source · online',a.url,'Check the underlying assumptions.']]));
          status.textContent=name+' verified and saved on this device.';
        }
        if(key==='all'){
          status.textContent='Data exercises saved. Checking scientific Python…';
          await ComputeBook.cacheScience();
          if(!navigator.serviceWorker?.controller)throw Error('No active core');
          const core=await caches.open('mind-atlas-field-0.15.0-r4');
          const files=await (await core.match('../assets.json')).json();
          for(const path of files)if(!await core.match(new URL('../'+path,location.href)))throw Error('Incomplete core');
          status.textContent='Core files present. All three data exercises and the Python pack verified. Browsers can evict offline files. Keep a separate notebook backup.';
        }
      }catch{
        status.textContent='Could not verify every requested file. Check the connection and available storage, reload the Academy online and retry. Earlier downloads and notebook entries are retained.';
      }finally{controls.forEach(b=>b.disabled=false);}
    }
    return {bridge,review,report,schools,school,prep,pathway,coursePage,reading,response,submit,experiment,exportRuns,queue,downloads,install};
  }
  globalThis.University={create,section};
})();
