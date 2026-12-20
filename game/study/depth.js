// Workshop progress records observed work. The first two forms are distinct, after that every form is a repeat.
(() => {
  const entries=Object.entries(Workshops);
  const stages={read:'Study',lab:'Experiment',build:'Implement',assess:'Defend',project:'Investigate'};
  const hours=['2–3','3–5','4–7','3–5'];
  const phases=['Question & commitments','Reconstruction','Challenge the model','Report & defense'];
  const bridge={neuro:[2,1],psych:[3,1],computation:[4,4],mind:[5,0],language:[6,2],culture:[7,2]};
  // Other objectives exercised in a supporting role. A link makes no completion claim.
  const supporting={
    neuro:[[0,0],[0,1],[0,5],[1,8]],
    psych:[[0,8],[1,0],[1,1],[1,5],[3,4]],
    computation:[[0,2],[0,4],[1,9],[4,0],[4,3]],
    mind:[[0,6],[2,4],[2,7],[5,2],[6,4]],
    language:[[1,8],[4,3],[6,1],[6,5]],
    culture:[[0,8],[1,0],[1,9],[7,0],[7,6]]
  };
  function index(){
    return entries.map(([id,w])=>({id,objective:w.aim,entry:w.needs.split(' '),connects:w.links.split(' '),readings:w.refs.split(' '),model:w.lab,program:w.code,brief:w.project,baseline:bridge[id],supporting:supporting[id],status:'guided application, open defense unreviewed'}));
  }
  const anchor=k=>'work/'+k+'/';
  function history(data,k){
    try{
      const a=JSON.parse(data.notes['attemptlog-'+k]);
      return a.filter(r=>Number.isSafeInteger(r?.at)&&r.at>0&&r.at<8640000000000000&&[0,1].includes(r.form)&&Array.isArray(r.values)&&r.values.length===3&&r.values.every(Number.isFinite)&&Number.isFinite(r.confidence));
    }catch{return [];}
  }
  const score=(w,r)=>w.tests.map((t,i)=>Math.abs(t[r.form][1]-r.values[i])<=.0005);
  const due=(data,k)=>{const a=history(data,k);return a.length===1&&Date.now()>=a[0].at+7*StudyCore.day;};
  function banner(data,{link,esc}){
    const revisit=entries.find(([k])=>due(data,k));
    const k=revisit?.[0]||data.notes['desk-focus'],s=data.notes['desk-stage'];
    const selected=Object.hasOwn(Workshops,k);
    const destination=revisit?'assess':Object.hasOwn(stages,s)?s:'read';
    const step=destination==='read'&&['0','1','2','3'].includes(data.notes['desk-part'])?'/'+data.notes['desk-part']:'';
    return '<div class="depthbar"><span>'+link('work','Research workshops')+' · '+link('standards','Skills & gaps')+'</span>'+
      (selected?link(anchor(k)+destination+step,(revisit?'Due · ':'Resume · ')+Workshops[k].name+' →'):'<small>Derive, test and defend a model</small>')+'</div>';
  }
  function create(ui){
    const {get,link,esc,title,box,tag,button,field,details,date,text,pill,save,render,download,sources,renderLab}=ui;
    const go=(r,t)=>link(r,t,'btn primary');
    const lessons=keys=>keys.split(' ').map(k=>link('unit/'+k,Degree.unit(k).title)).join(' · ');
    const info=k=>{
      const w=Workshops[k],runs=get().runs.filter(r=>r.lab===w.lab),attempts=history(get(),k);
      const count=new Set(runs.map(r=>JSON.stringify(r.params))).size;
      return [count+' settings recorded',text('test-'+w.code)==='passed'?'Public examples passed':'Code unconfirmed',attempts.length?score(w,attempts[0]).filter(Boolean).length+'/3 first calculations':'Assessment available',w.project.filter((_,i)=>text('brief-'+k+i)).length+'/4 project drafts'].join(' · ');
    };
    function related(kind,id){
      return entries.filter(([,w])=>kind==='unit'?w.needs.split(' ').includes(id):w[kind]===id).map(([k,w])=>'<p>'+link(anchor(k)+(kind==='code'?'build':kind==='lab'?'lab':'read'),'Workshop · '+w.name+' →')+'</p>').join('');
    }
    function standards(){
      return title('Competency audit','What can you demonstrate?','Each row names an exit task, starting resources in 0.10 and work still needed at that baseline. Follow a workshop to investigate a selected gap. No department has full degree coverage.')+
        '<div class="actions">'+go('work','Browse workshops')+link('paths','Research pathways')+link('coverage','Lesson evidence')+button('depth-audit','Download audit · JSON')+'</div>'+
        '<label>Filter competencies<input id="standard-search" type="search" placeholder="Try covariance, memory or consent"></label><p role="status" id="matches"></p>'+
        AcademicStandards.map(([name,ref,rows],i)=>'<section class="block auditgroup"><h2>'+esc(name)+'</h2><p>'+esc(ref)+'</p>'+rows.map(([target,prior,gap,transfer],j)=>{
          const pair=entries.find(([k])=>bridge[k][0]===i&&bridge[k][1]===j);
          const connected=entries.filter(([k])=>supporting[k].some(([a,b])=>a===i&&b===j));
          const applied=connected.map(([k,w])=>link('work/'+k,w.name));
          applied.push(...Pathways.related(i,j).map(k=>link('unit/'+k,Degree.unit(k).title)));
          if(i===1&&[0,2,7].includes(j)||i===6&&j===6||i===7&&j===6)applied.push(link('work/ethics','Who gets counted?'));
          const evidence=prior?prior.split(' ').map(x=>[Degree.unit(x),StudyCore.progress(get(),Degree.unit(x))]):[];

          return '<details class="standard"><summary>'+esc(target)+' · '+(prior?'Partial foundation':'Gap at baseline')+'</summary><p>'+esc(gap)+'</p>'+
            (prior?'<p>Starting points · '+lessons(prior)+'</p>':'')+
            (pair?'<p>'+link('work/'+pair[0],'New guided investigation · '+pair[1].name)+'</p>':'')+
            (applied.length?'<p>Related applications · '+applied.join(' · ')+'</p>':'')+
            (evidence.length?'<p>'+evidence.map(([u,v])=>esc(u.title)+' · '+esc(v.status)+(v.compared?' · comparison recorded':'')+(v.written?' · explanation drafted':'')).join('<br>')+'</p>':'')+
            field('audit-'+i+'-'+j,transfer,3)+'</details>';
        }).join('')+'</section>').join('');
    }
    function search(input){
      let n=0;
      for(const g of document.querySelectorAll('.auditgroup')){
        for(const d of g.querySelectorAll('.standard')){
          d.hidden=!(g.querySelector('h2').textContent+' '+d.textContent).toLowerCase().includes(input.trim().toLowerCase());
          if(!d.hidden)n++;
        }
        g.hidden=!g.querySelector('.standard:not([hidden])');
      }
      document.getElementById('matches').textContent=n+' competencies shown';
    }
    function visual(w){
      const m=StudyModels.labs[w.lab],p=StudyModels.defaults(w.lab),r=m.run(p);
      return m.figure(p,r).match(/<svg[\s\S]*?<\/svg>/)?.[0]||'';
    }
    function home(){
      return title('Independent study  /  Research workshops','From a claim to a test','Choose a problem. Derive its model, inspect the evidence, write an implementation and defend an independent investigation.')+
        '<div class="actions">'+link('standards','Find gaps in your training →')+link('compute/science','Scientific Python →')+link('work/ethics','Research ethics case →')+link('program','My program →')+'</div>'+
        '<div class="workgrid">'+entries.map(([k,w])=>'<section class="block workcard">'+tag(w.field)+'<h2>'+link('work/'+k,w.name)+'</h2><p>'+esc(w.aim)+'</p><div class="sample" aria-hidden="true">'+visual(w)+'</div><small>'+esc(info(k))+'</small><div class="actions">'+go('work/'+k,'Begin workshop →')+link(anchor(k)+'project','Project brief')+'</div></section>').join('')+'</div>'+
        box('Plan your time','<p>Budget 5–8 hours per workshop for the guided work, including calculations and programming. A separate independent project has four deliverables totaling an estimated 12–20 hours. These are planning ranges. No duration or score establishes expertise.</p>'+link('standards','Explore the curriculum audit →'));
    }
    function assessment(k,w){
      const attempts=history(get(),k),i=attempts.length,j=i%2,first=attempts[0];
      const feedback=attempts.map((r,n)=>{
        const ok=score(w,r),label=n===0?'First attempt':n===1?(r.at-first.at>=7*StudyCore.day?'Delayed alternate':'Early alternate'):'Repeated form';
        return details(label+' · '+ok.filter(Boolean).length+'/3 · '+date(r.at),'<p>Predicted success '+r.confidence+'% · form '+(r.form+1)+'</p>'+w.tests.map((t,z)=>{
          const [q,y,h]=t[r.form];
          return '<p>'+esc(q)+'</p><p><b>'+(ok[z]?'Correct':'Revisit')+'</b> · '+r.values[z]+' → '+(+y.toFixed(6))+'<br>'+esc(h)+'</p>';
        }).join('')+'<p>'+esc(text('argument-'+k+'-'+n))+'</p><p><b>Model reasoning</b> · '+esc(w.answer)+'</p>'+field('revision-'+k+'-'+n,'Which premise needs support? Revise your answer in your own words.'));
      }).reverse().join('');
      const next=first&&i===1?'Try the second form on or after '+date(first.at+7*StudyCore.day)+'. An early attempt uses that form now.':i>=2?'Both forms have been used. Further attempts count as familiar practice.':'Budget 45–60 minutes. Submit all three answers and your defense together.';
      return '<div class="prose">'+box('Independent assessment','<p>'+next+' Use decimals within 0.0005. Only the three calculations are scored. Written reasoning requires review.</p><form id="defend" data-key="'+k+'">'+
        w.tests.map((t,z)=>'<label>'+(z+1)+' · '+esc(t[j][0])+'<input type="number" step="any" required name="n'+z+'"></label>').join('')+
        field('draft-'+k,w.defense,5)+'<label>Expected percentage correct<input name="certainty" required type="number" min="0" max="100"></label><button class="btn primary">Submit for comparison</button><p id="defense-error" role="status"></p></form>')+
        '<div id="verdict" tabindex="-1">'+(feedback?box('Review attempts',feedback):'')+'</div></div>';
    }
    function submit(form){
      const k=form.dataset.key,attempts=history(get(),k),i=attempts.length;
      if(!text('draft-'+k)){document.getElementById('defense-error').textContent='Include a written defense.';return;}
      const entry={at:Date.now(),form:i%2,values:[0,1,2].map(z=>form.elements['n'+z].valueAsNumber),confidence:form.elements.certainty.valueAsNumber};
      // Separate records keep long responses out of bounded note strings.
      const raw=JSON.stringify([...attempts,entry]);
      if(raw.length>16000){document.getElementById('defense-error').textContent='This assessment log is full. Export a copy before continuing in a new profile.';return;}
      const n=get().notes;
      n['attemptlog-'+k]=raw;n['argument-'+k+'-'+i]=text('draft-'+k);delete n['draft-'+k];
      save();render();
      const out=document.getElementById('verdict');out.querySelector('details').open=true;out.focus();
    }
    function action(key){
      if(key==='depth-ethics'){
        if(!text('ethics-memo')){document.getElementById('memo-status').textContent='Write a decision before comparison.';return;}
        get().notes['ethics-commit']=text('ethics-memo');save();render();
        document.querySelector('[data-note=ethics-revision]').focus();return;
      }
      if(key==='depth-audit')return download('academic-audit.json',JSON.stringify({baseline:'0.10.0',groups:AcademicStandards,updates:index(),pathways:Pathways.targets},null,2),'application/json');
      const k=key.slice(6),w=Workshops[k];if(!w)return;
      const d=get(),lines=['# '+w.name,w.aim,info(k),'## Sources',...w.refs.split(' ').map(id=>StudyProgram.papers[id].slice(0,3).join(' · '))];
      w.project.forEach((q,i)=>lines.push('## '+phases[i],q,text('brief-'+k+i)));
      lines.push('## Study notes',...w.chapters.flatMap(([title,,,,,question],i)=>[title,question,text('recap-'+k+i)]),text('crit-work-'+k),text('hyp-'+w.lab),text('interpretation-'+k),text('review-work-'+k));
      for(const r of d.runs.filter(x=>x.lab===w.lab))lines.push(date(r.at),r.prediction,JSON.stringify(r.params),StudyModels.labs[w.lab].summary(StudyModels.labs[w.lab].run(r.params)));
      lines.push('## Code',d.code[w.code]||'No code draft',text('debug-'+w.code));
      history(d,k).forEach((a,i)=>lines.push('## Defense '+(i+1),JSON.stringify(a),w.defense,text('argument-'+k+'-'+i),text('revision-'+k+'-'+i)));
      download('report-'+k+'.txt',lines.join('\n\n'));
    }
    function view(k,s,part){
      if(k==='ethics')return ResearchEthics.view(ui);
      if(!Object.hasOwn(Workshops,k))return home();
      const w=Workshops[k],root=anchor(k),n=get().notes;
      if(!Object.hasOwn(stages,s))s='read';
      const j=['1','2','3'].includes(part)?Number(part):0;
      if(n['desk-focus']!==k||n['desk-stage']!==s||n['desk-part']!==String(j)){
        n['desk-focus']=k;n['desk-stage']=s;n['desk-part']=String(j);save();
      }
      const head=link('work','← Research workshops')+'<header class="workhead">'+tag(w.field)+'<h1>'+esc(w.name)+'</h1><p>'+esc(w.aim)+'</p></header>'+
        '<div class="worksteps">'+Object.entries(stages).map(([key,v],i)=>'<a href="#'+root+key+'"'+(key===s?' aria-current="step"':'')+'><small>0'+(i+1)+'</small> '+v+'</a>').join('')+'</div>';
      if(s==='assess')return head+assessment(k,w);
      if(s==='lab')return head+box('Before you run','<ol>'+w.protocol.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol>'+field('hyp-'+w.lab,'Predict the result before changing the controls.',2))+renderLab()+
        box('Interpret both runs',field('interpretation-'+k,'Quote two settings and measurements. Explain a discrepancy and distinguish a model prediction from an empirical finding.',4)+go(root+'build','Implement the mechanism →')+' · '+link('compute/science/'+k,'Analyze these data in Python →'));
      if(s==='build')return head+'<div class="layout"><div>'+box(StudyExercises[w.code][0],'<p>'+esc(StudyExercises[w.code][1])+'</p><p>Trace one example by hand before coding. Run the supplied cases, then use your own inputs. Passing the visible examples is a local check.</p>'+go('code/'+w.code,'Open the editable assignment →')+
        '<p>'+esc(info(k))+'</p>'+field('debug-'+w.code,'Describe your boundary test, predicted result and one failed version.',4))+
        box('Port the model','<p>Reimplement the same function in Python without consulting the JavaScript reference. Use identical inputs and compare outputs. State a tolerance and an explanation for any disagreement.</p>'+link('compute','MicroPython')+' · '+link('compute/science/'+k,'Analyze your runs with NumPy →'))+
        go(root+'assess','Test transfer →')+'</div><aside>'+box('Read critically',sources(w.refs.split(' '))+field('crit-work-'+k,'What did the source actually establish? Name a difference from this implementation.',4))+'</aside></div>';
      if(s==='project')return head+box('Independent investigation','<p>Use the supplied synthetic evidence or your own simulations. Keep personally identifying data out of this workspace. Record a plan before examining the final comparison.</p><p>'+esc(info(k))+'</p><div class="actions">'+link('work/ethics','Ethics case →')+link('project','Dated research plan →')+link(root+'lab','Collect runs →')+link('compute/science/'+k,'Analyze in Python →')+'</div>')+
        '<div class="workgrid">'+w.project.map((q,i)=>box((i+1)+' · '+phases[i],tag(hours[i]+' h estimate')+'<p>'+esc(q)+'</p>'+field('brief-'+k+i,'Deliverable '+(i+1)+' · methods, evidence and reasoning',7))).join('')+'</div>'+
        box('Review the independent work','<p>Review each criterion separately. Mark it missing, partial or defensible and quote a passage. State the target and units, justify assumptions, verify the calculation, document data and code, compare a rival and limit generalization. A defensible submission supports each claim with inspectable evidence and survives a changed input.</p>'+field('review-work-'+k,'Record a critique, a revision and remaining uncertainty. This is self-review.',4)+button('depth-'+k,'Export report · TXT','btn primary')+' '+link('notebook','Back up everything →'));
      const [name,p1,p2,eq,p3,q,answer]=w.chapters[j];
      return head+'<div class="layout"><article class="reading">'+tag('Part '+(j+1)+' / 4')+'<h2>'+esc(name)+'</h2><p>'+esc(p1)+'</p><p>'+esc(p2)+'</p><div class="formula">'+esc(eq)+'</div><p>'+esc(p3)+'</p>'+
        box('Pause & retrieve',field('recap-'+k+j,q,3)+details('Compare reasoning','<p>'+esc(answer)+'</p>'))+
        '<div class="actions">'+(j?link(root+'read/'+(j-1),'← Previous'):'')+go(root+(j===3?'lab':'read/'+(j+1)),j===3?'Open the experiment →':'Next · '+w.chapters[j+1][0]+' →')+'</div></article><aside>'+
        box('Study sequence','<p>'+esc(w.question)+'</p><div class="sources">'+w.chapters.map(([name],i)=>link(root+'read/'+i,(i+1)+' · '+name+(text('recap-'+k+i)?' · draft':''),j===i?'currentpart':'')).join('')+'</div>')+
        box('Prepare & connect','<p>Prerequisites</p>'+lessons(w.needs)+'<p>Across disciplines</p>'+lessons(w.links))+
        box('Evidence & limits',sources(w.refs.split(' '))+'<p>'+esc(StudyModels.labs[w.lab].limit)+'</p>')+'</aside></div>';
    }
    return {view,related,standards,submit,search,action};
  }
  globalThis.Depth={create,index,banner,history,due,score};
})();
