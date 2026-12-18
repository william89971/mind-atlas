(() => {
  const {units,papers,courses}=StudyProgram;
  const {plan,weekly,unit,course,sequence,stages,threads,milestones}=Degree;
  const disciplines=['Neuroscience','Psychology','Linguistics','Philosophy','Culture','Computing'];
  function compass() {
    const points=disciplines.map((_,i)=>[240+142*Math.cos(i*Math.PI/3),147+110*Math.sin(i*Math.PI/3)]);
    const path=points.map(([x,y])=>x+','+y).join(' ');
    return '<svg class="compass" viewBox="0 0 480 300" role="group" aria-label="Choose a discipline from the cognitive hexagon">'+
      '<g fill="none" stroke="#a090df" stroke-opacity=".35"><polygon points="'+path+'"/>'+
      points.map(([x,y],i)=>points.slice(i+2).map(([a,b])=>'<path d="M'+x+' '+y+'Q240 147 '+a+' '+b+'"/>').join('')).join('')+'</g>'+
      '<g class="armillary" fill="none" stroke-width="1.15">'+Array.from({length:26},(_,i)=>'<ellipse cx="240" cy="147" rx="'+(78-12*Math.sin(i*.24))+'" ry="'+(20+i*1.7)+'" stroke="'+(i<13?'#b29af6':'#82dcd3')+'" opacity=".66" transform="rotate('+(i*7)+' 240 147)"/>').join('')+'</g>'+
      '<circle cx="240" cy="147" r="7" fill="#fff3d8"/>'+points.map(([x,y],i)=>'<a href="#course/'+sequence[i+1].id+'"><rect x="'+(x-64)+'" y="'+(y-19)+'" width="128" height="38" rx="19"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle">'+disciplines[i]+'</text></a>').join('')+'</svg>';
  }
  function create(ui) {
    const {get,link,button,title,tag,box,esc,field,text,details,date,pill}=ui;
    const task=(route,label)=>link(route,label,'btn');
    const select=(name,label,values,value)=>'<label>'+label+'<select name="'+name+'">'+values.map(([v,l])=>'<option value="'+v+'"'+(String(v)===String(value)?' selected':'')+'>'+esc(l)+'</option>').join('')+'</select></label>';
    function today() {
      const data=get(),p=plan(data),w=weekly(data),u=p.u,c=course(u.id);
      const last=unit(text('resume'));
      const currentRecall=data.recalls.at(-1);
      const currentSearch=data.searches.at(-1);
      const resume=[currentRecall&&currentRecall.end===null&&task('recall','Resume word pairs'),currentSearch&&currentSearch.answers.length<currentSearch.n*2&&task('search','Resume visual search'),
        last&&last!==u&&task('unit/'+last.id,'Resume · '+last.title)].filter(Boolean).join('');
      const goal=select('focus','Course priority',sequence.map(c=>[c.id,c.title]),p.focus.id)+
        select('weekly','Days per week',Array.from({length:7},(_,i)=>[i+1,(i+1)+' days']),w.target)+
        select('level','Target', [['foundation','Understand foundations'],['application','Apply models'],['research','Independent research']],text('level'))+
        select('goal','Learning goal',[['foundations','Build a broad foundation'],['model','Develop coding skills'],['research','Critique evidence']],text('goal'));
      return '<div class="day-heading">'+tag('Academy  /  '+new Date().toLocaleDateString('en',{weekday:'long',month:'long',day:'numeric'}))+
        '<div class="headlinks">'+link('program','My program')+link('transcript','Transcript →')+'</div></div>'+
        '<section class="hero daily"><div>'+tag('Today  ·  '+c.title)+'<h1>'+esc(u.title)+'</h1><p>'+esc(u.objective)+'</p>'+
        '<div class="actions">'+link(p.steps[0][2],p.steps[0][2].startsWith('check/')?'Start check →':'Start session →','btn primary')+task('catalog','Browse courses')+task('paths','Research pathways')+'</div></div>'+
        '<div>'+compass()+'<small>Choose a discipline to explore its course</small></div></section>'+
        (resume?'<div class="actions">'+resume+'</div>':'')+
        Depth.banner(get(),ui)+'<div class="layout"><div>'+box('Your study session','<div class="durations" role="group" aria-label="Session length">'+[5,15,30,60,90,120].map(v=>'<button class="btn" type="button" data-action="time-'+v+'" aria-pressed="'+(p.minutes===v)+'">'+v+' min</button>').join('')+'</div><p>'+esc(p.why)+'</p>'+
        p.steps.map(([mins,label,route],i)=>'<a class="agenda" href="#'+route+'"><span>0'+(i+1)+'</span><b>'+label+'</b><small>'+mins+' min ↗</small></a>').join('')+
        '<p><small>Estimates for planning. Take the time you need. '+link('course/'+c.id,'See this pathway')+'</small></p>')+
        box('Review & prerequisites',p.due.map(r=>'<p>'+link((r.d.ready?'check/':'unit/')+r.u.id,r.u.title)+' · '+(r.d.ready?'delayed diagnostic':'lesson retrieval')+'</p>').join('')+
        (p.due.length?'':'<p>No course reviews due. Lesson practice and inquiry checks have separate schedules.</p>')+
        p.weak.map(r=>'<p>'+link('check/'+r.u.id,r.u.title)+' · revisit independently</p>').join('')+
        p.gaps.map(v=>'<p>Foundation · '+link('unit/'+v.id,v.title)+'</p>').join('')+link('assessment','All checks and confidence →'))+
        box('New to Mind Atlas?','<p>Study how brains, minds and communities work. Start with the introduction or choose a question. Predict an outcome, change one thing in a lab and defend your explanation. Your notes stay in this browser. No account required.</p>'+link('unit/crossroads','Begin the introduction →')+' · '+link('notebook','Save a backup'))+'</div><aside>'+
        box('This week','<div class="stat"><b>'+w.days+' / '+w.target+'</b> active days · weekly goal</div><p><small>Since Monday, counts days with a saved run, check, exam, plan or experiment start. Reading and writing alone are not counted.</small></p>'+
        details('Edit study goals','<form id="goals">'+goal+'<button class="btn primary">Save goals</button></form>')+'<p id="goal-status" role="status"></p>')+
        box('Independent work','<div class="sources">'+link('compute','Computational notebook')+link('bench','Paired experiments')+link('challenge','Mixed assessment')+link('questions','Explore eight big questions')+link('practicum/'+c.id,'Independent problem set')+link('milestone/evidence','Cross-course examination')+link('seminar','Scientific seminar')+link('builder','Teaching studio')+link('history','Historical atlas')+link('notebook','Research notebook')+'</div>')+'</aside></div>';
    }
    const topicLinks=keys=>keys.map(k=>link('unit/'+k,unit(k).title)).join(' · ');
    function catalog() {
      return title('Academic program','Study cognitive science','Start with the introduction, build the six foundations, then pursue the quantitative and research pathways. Enter any course at any time.')+
        '<div class="actions">'+task('paths','Research pathways')+task('work','Research workshops')+task('standards','Skills & gaps')+task('campus','Departments')+task('questions','By research question')+task('milestone/evidence','Integrated exams')+task('transcript','Evidence map')+'</div>'+
        '<label>Find a lesson, concept, method or author<input type="search" id="catalog-search" placeholder="Try synapse, syntax or Marr"></label><p id="catalog-count" role="status"></p>'+
        '<div class="directory">'+sequence.map((c,i)=>'<section class="block">'+tag(String(i+1).padStart(2,'0')+'  /  '+stages[i])+'<h2>'+link('course/'+c.id,c.title+' →')+'</h2><p>'+esc(c.subtitle)+'</p><div class="sources">'+c.units.map(k=>'<a data-topic="'+k+'" href="#unit/'+k+'">'+esc(unit(k).title)+'</a>').join('')+'</div></section>').join('')+'</div>';
    }
    function search(input) {
      let count=0;
      for(const item of document.querySelectorAll('[data-topic]')) {
        const u=unit(item.dataset.topic);
        const words=[course(u.id).title,u.title,u.stage,u.objective,u.ideas,u.formula,StudyModels.labs[u.lab].title,StudyExercises[u.code][0],...u.refs.map(k=>papers[k].slice(0,2)),...StudyTerms.filter(t=>t[3]===u.id)].join(' ').toLowerCase();
        item.hidden=!input.toLowerCase().trim().split(/\s+/).every(v=>words.includes(v));
        if(!item.hidden) count++;
      }
      for(const node of document.querySelectorAll('.directory section')) node.hidden=!node.querySelector('[data-topic]:not([hidden])');
      document.querySelector('#catalog-count').textContent=count?count+' matching lessons':'No matches. Try a different term.';
    }
    function transcript() {
      const data=get();
      return title('Personal record  /  No academic credit','Evidence of learning','Read each row as a record of work. A check is a calculation. Written arguments, code and research require human review.')+
        '<div class="actions">'+button('portfolio','Export full portfolio','btn primary')+task('notebook','Backup & restore')+task('assessment','Review calendar')+'</div>'+
        box('Competency map',sequence.map(c=>{
          const entries=c.units.map(unit).map(u=>({u,s:StudyCore.progress(data,u),d:Assessment.record(data,u.id)}));
          const count=entries.filter(x=>x.s.complete).length;
          return details(c.title+' · '+count+'/'+entries.length+' investigations',entries.map(({u,s,d})=>'<div class="record">'+link('unit/'+u.id,u.title)+'<p>'+s.status+' · '+(s.compared?'Comparison recorded':'Needs comparison')+' · '+(s.written?'Defense drafted':'Needs defense')+'</p>'+
            link('profile/'+u.id,'Evidence by skill')+' · '+link('check/'+u.id,d.state+' · '+d.attempts.length+' diagnostic attempts')+' · '+link('code/'+u.code,data.code[u.code]?'Code draft':'Try implementation')+'</div>').join('')+link('exam/'+c.id,'Take course exam →'));
        }).join('')+'<p>Investigation = practice success, two settings and saved reasoning. A delayed lesson pass uses a different practice form. Independent diagnostic checks have their own seven-day interval.</p>')+
        box('Examinations',data.exams.slice().reverse().map(r=>{
          const m=milestones.find(m=>m.id===r.course),c=courses.find(c=>c.id===r.course);
          const correct=r.answers.filter((a,i)=>Math.abs(a-(m?m.tasks[i]:unit(c.units[i]).tasks[2])[1])<.00051).length;
          return '<p>'+link((m?'milestone/':'exam/')+r.course,(m||c).title)+' · '+correct+'/'+r.answers.length+' calculations · '+date(r.at)+'</p>';
        }).join('')||'<p>No recorded exams yet. '+link('milestone/evidence','Open an integrated case →')+'</p>')+
        box('Research and computational work','<p>'+data.runs.length+' recorded runs · '+data.plans.length+' dated plans · '+Object.keys(data.code).length+' code drafts</p>'+
          sequence.filter(c=>text('commitment-'+c.id)).map(c=>'<p>'+link('practicum/'+c.id,Practicum.cases[c.id][0])+' · '+(text('revised-'+c.id)?'Revision drafted':text('answer-'+c.id)?'Analysis saved':'Prediction saved')+'</p>').join('')+
          data.plans.map(q=>'<p>'+date(q.at)+' · '+esc(q.question)+'</p>').join('')+Object.keys(data.code).map(k=>'<p>'+link('code/'+k,StudyExercises[k][0])+'</p>').join('')+link('project','Continue research →'));
    }
    function questions() {
      return title('Interdisciplinary paths','Eight questions about minds','Follow the linked sequence and write a synthesis. Give two possible mechanisms, a source for each and an observation that would separate them.')+
        details('How to write a comparative brief','<p>Write down a prediction before opening a lab. Compare two settings, keep the inputs and report one numerical contrast with units. Trace a link from implementation through a behavioral measure to a proposed computation. Ask how wording, local practice or a rival definition changes what counts as evidence.</p><p>Use one empirical source and one theoretical source. Distinguish your simulated result from the published observation. State which explanation remains viable. A reviewer should require distinct predictions, a justified comparison, one alternative and an explicit limit before accepting the brief.</p>')+
        '<div class="cards">'+threads.map(([label,q,ids,prompt],i)=>'<section class="block">'+tag(label)+'<h2>'+esc(q)+'</h2><p>'+esc(prompt)+'</p>'+topicLinks(ids.split(' '))+details('Challenge the inference',esc([
          'A decoder detects stimuli on no-report trials. Could it track sensory input alone? Vary report demands while matching inputs.',
          'Compare identical sound streams under two segmentations. Which apparent regularity depends on the analyst?',
          'Two classifiers match accuracy. Build a held-out contrast where one feature reverses. Would a shared error identify a circuit?',
          'If the target becomes rarer, compare changing the response threshold with lowering signal quality. Which false-alarm pattern separates them?',
          'A delayed cue restores a response. Could retrieval context explain what looked like relearning? Use a new cue control.',
          'Equalize who gets seen before inferring prestige copying. Test whether apparent consensus survives removal of the public record.',
          'An infant looks longer after a switch. Compare with an unchanged sequence at the same trial. Check the result under another stopping rule.',
          'Slower decisions coincide with higher accuracy in one group. Hold evidence quality fixed and vary error costs. Would the between-group pattern still identify caution?'
        ][i]))+field('synthesis-'+i,'Compare the evidence and state what remains open.')+'</section>').join('')+'</div>';
    }
    function milestone(k) {
      const m=milestones.find(v=>v.id===k)||milestones[0];
      return '<div class="prose">'+title('Integrated examination','Defend an explanation','Each case is fictional and reusable. The calculations are graded locally. Submit your argument for human feedback independently.')+
        '<div class="actions">'+milestones.map((v,i)=>link('milestone/'+v.id,['01 · Foundations','02 · Mechanisms','03 · Research','04 · Synthesis'][i],v===m?'btn primary':'btn')).join('')+'</div>'+
        box(m.title,'<p>'+esc(m.scenario)+'</p>'+details('Suggested preparation',topicLinks(m.units))+
        '<form id="integrated" data-id="'+m.id+'">'+m.tasks.map(([q],i)=>'<label>'+esc(q)+'<input name="q'+i+'" type="number" step="any" required></label>').join('')+
        field('case-'+m.id,m.defense,6)+'<button class="btn primary">Submit case</button></form><div id="case-result" role="status" tabindex="-1"></div>')+
        '<div id="case-rubric" hidden>'+box('Review the argument','<p>'+esc(m.rubric)+'</p>'+field('revision-'+m.id,'Identify a weak inference and revise the claim.')+task('transcript','My transcript')+' '+link('project','Record a research plan →'))+'</div></div>';
    }
    return {today,catalog,transcript,questions,milestone,search};
  }
  globalThis.Daily={create,compass};
})();
