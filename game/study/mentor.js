// Offline academic assistance uses authored material and the learner's current experiment.
(() => {
  const {units,papers}=StudyProgram;
  const {unit,course}=Degree;
  const extensions={
    dotread:['columns','Why preserve the order?','A left sensor reads 2 and a right sensor reads 5. Weights (1,−1) return −3. Swap both labels and weights and the result stays −3. Swap just the readings and it becomes 3. A matrix stacks multiple such readouts.','Design two readouts that recover the sum and the right-minus-left difference. Can you recover the original readings?','The rows are (1,1) and (−1,1). Half the sum of the outputs recovers the right sensor. Half their difference recovers the left.'],
    localize:['readout','Can a readout locate a representation?','Imagine two sensors receiving a common signal. Both predict movement equally well. Turning one off might leave behavior unchanged if the second suffices. A signal useful for a decoder need not be necessary for the organism.','Give two explanations of a successful readout before movement and one separating intervention.','An instruction cue and motor preparation could both predict movement. Reverse the cue-to-action mapping. A channel tracking the same cue despite a changed action challenges a strict action account.'],
    slope:['slices','What does a partial slope hold still?','Write error as (x+y)². Fix y at 2. Increasing x from 1 to 1+h changes 9 to 9+6h+h². Divide the difference by h and let h approach zero. That slice has slope 6.','What if y decreases by h as x increases by h?','The sum stays at 3. The change along this joint direction is zero despite the steep single-coordinate slope.'],
    gradient:['shrink','When training misses a direction','A sensor only observes w+v. Adding 1 to w while subtracting 1 from v preserves the measurement. This flat direction lets many parameter pairs reach the same training error.','For w+v=4, compare the sum of squares at (4,0) and (2,2). Which does a small positive penalty prefer?','16 versus 8. Write w=2+h and v=2−h. The sum of squares is 8+2h². The equal split is best among exact fits. The penalized optimum can also give up some fit.'],
    fit:['reconstruct','When a test becomes training','Two curves tie on six observations. You choose the better one on a seventh point and report that error. The seventh outcome has now influenced the chosen model. Treat it as validation evidence.','What would a fresh delay test? What would a fresh participant test?','A delay probes prediction at another time for that individual. A participant probes transport across individuals. Specify the target before choosing the split.'],
    paired:['resampling','Whose variability counts?','Two participants improve by 2 and 8 ms. Store the second observation three times. The row mean becomes 6.5 but the participant mean remains 5. Copying both equally restores the mean while still overstating the number of independent units.','Resample two people with replacement. What are the means of the four ordered draws?','2, 5, 5 and 8. Sampling the pair of measurements together preserves the within-person link.'],
    standardize:['backdoor','Whose population?','Suppose a program improves success by .20 for novices and zero for veterans. If novices are one quarter of a target population, the weighted improvement is .25 × .20 = .05.','Could a different mix double the effect without any change in either stratum?','Yes. A target with equal shares would average .10. Interpreting the differences as effects still requires a defensible design.'],
    logicform:['collide','Challenge an adjustment rule','Someone argues that every variable predicting both exposure and success should be controlled. To refute the universal rule one coherent counterexample suffices. Let two fair independent coins represent exposure and success. Record whether either is heads.','Given a positive record and a tails exposure, what follows about success? What if exposure is heads?','Success must be heads in the first case. It is still equally likely either way in the second. Conditioning created an association. This does not establish which variables play this role in a real study.'],
    control:['habituate','The missing comparison','Attention declines from 8 to 4 seconds and returns to 6 after a stimulus change. The simple rebound is 2 seconds. A matched unchanged group might rebound too, especially after a stopping rule selected a short look.','If the comparison group goes from 4 to 5, what is the difference of changes?','(6−4)−(5−4)=1 second. Give a reason why groups might differ even before the manipulation.'],
    phonology:['boundaries','Who chose the units?','Imagine three tokens heard as ba di ba. Merge ba and pa as one category in a second stream pa go ba di. After merging, the category predicts di only half the time. Before merging, ba uniquely predicts di in this tiny stream.','How could a segmentation result depend on your transcription?','Merging changes the denominator and extends evidence across acoustic forms. Test the same recordings under competing category assignments.'],
    conventions:['copyroutes','Visibility can mimic preference','A is practiced by 5 of 20 people. Their demonstrations are shown three times as often. A learner choosing randomly among demonstrations sees A on 15 of 30 occasions.','Which control would separate influence of content from opportunity?','Equalize exposure per person, vary which model shows which practice, and measure adoption conditional on actual exposure.']
  };
  const cases={
    columns:['A map sends (1,0) to (3,2) and (0,1) to (−2,1). Recover the input that lands at (1,3).','Adding the columns gives (1,3). Input (1,1) is unique because the signed area factor is 7.'],
    readout:['Four cardinal rates equal 12 Hz. Silence west. Is the decoded direction evidence of an eastward stimulus?','The horizontal sum becomes 12 and the vertical sum stays zero. A broken channel suffices to explain the direction.'],
    slices:['For L=(u+2v)², predict the change from (1,1) to (1.02,.99).','The inner sum stays at 3. Partial slopes 6 and 12 give .12−.12=0, exact here.'],
    pathslope:['For f(x)=x²+x² at x=3, treat the copies as two paths. What derivative arrives at x?','Each sends 2x=6. Shared inputs accumulate both contributions, giving 12.'],
    shrink:['For loss ((w−6)²+2w²)/2 derive the optimum.','Derivative w−6+2w vanishes at w=2. Positive curvature 3 makes this the minimum.'],
    reconstruct:['Fit amplitude to one training point Q=.3 at shape .5. Predict a test point with shape .2.','Amplitude .6 gives prediction .12. With only one training point a flexible shape is poorly constrained.'],
    resampling:['For a sample of two scores 0 and 6 list the possible bootstrap means and probabilities.','0, 3, 6 with probabilities .25, .5, .25. Two orders give the middle value.'],
    backdoor:['Mix two strata in a 3 to 1 ratio. Within-stratum effects are .08 and −.12. Compute the contrast.','(.24−.12)/4=.03. Reversing the target weights would change the sign.'],
    preempt:['Suppose both paths complete at the same time. Can an earlier deadline single out one?','No. Here the timing defense fails. You would need a different reason to privilege a path.'],
    collide:['Two independent fair coins. Among trials with at least one head, what fraction have two heads?','HH, HT, TH are equally likely. Only one of three qualifies.'],
    habituate:['Response fractions .8 and .5. Swap them. What happens to the repeat and to full recovery on trial 2?','Repeat remains 4 s. Complete recovery gives 5 s then 8 s because only general decline remains.'],
    boundaries:['In go di go ba go di, compare P(di after go) and P(go after di) without smoothing.','2/3 versus 1. The last di offers no transition.'],
    copyroutes:['A has share .2 and tutor weight 2. Triple every tutor weight. What changes?','Nothing. Relative weights are unchanged. The probability is .4/1.2=1/3.'],
    inheritance:['With faithful copying and A share .5, what parent weight gives expected share .8?','A needs four times the weight of B since 4/(4+1)=.8. A tutor bias could produce the same change.']
  };
  const notebooks='readout shrink reconstruct resampling backdoor habituate boundaries inheritance'.split(' ');
  function create(ui,context){
    const {link,esc,box,details,tag,field,title,get}=ui;
    const dialog=document.getElementById('mentor');
    const p=x=>'<p>'+esc(x)+'</p>';
    const refs=keys=>keys.map(k=>link('unit/'+k,unit(k).title)).join(' · ');
    const aid='<button type="button" class="btn ask" data-mentor>Study help</button>';
    function bridge(u){
      const e=extensions[u.id];
      if(!e)return '';
      const [key,name,idea,q,a]=e;
      return box(name,p(idea)+field('bridge-'+u.id,q,2)+details('Test your reasoning',p(a))+link('unit/'+key,'Apply this idea · '+unit(key).title+' →'));
    }
    function readings(u){
      const ids=u.refs.filter(k=>Pathways.resources[k]);
      if(!ids.length)return '';
      return details('Further study · optional online sources',ids.map(k=>{
        const [name,by,url,kind,,,task]=papers[k];
        return '<article>'+tag(kind)+'<h3>'+esc(name)+'</h3>'+p(by)+p(Pathways.resources[k].focus)+(Pathways.resources[k].pmid?p("Abstract reviewed. Publisher access may be restricted. See the guide for an alternate record."):"")+p(task)+link('paper/'+k,'Offline guide')+' · <a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Open online ↗</a></article>';
      }).join(''));
    }
    function methods(u){
      const k=notebooks.find(id=>unit(id).lab===u.lab);
      return k?link('compute/science/'+k,'Analyze recorded data · NumPy →','btn'):'';
    }
    function paths(){
      return title('Integrated study','Three routes into research','Choose a question. Build the foundations in order or enter at any investigation. Each route ends in a new case and a research proposal.')+
        '<p>'+link('course/intro','First time here? Start with the foundations →')+'</p>'+
        Object.keys(Pathways.courses).map((k,i)=>{
          const c=courseRecord(k),first=unit(c.units[0]);
          return '<section class="block route"><div>'+tag('0'+(i+1)+'  /  '+first.stage)+'<h2>'+esc(c.title)+'</h2>'+p(c.subtitle)+
            '<h3>Prepare</h3>'+refs(Campus.needs(first))+p('Allow 2–4 hours per investigation plus 6–10 hours for the project and defense. Planning estimates exclude prerequisites.')+
            link('course/'+k,'Open course →','btn primary')+'</div><div>'+
            c.units.map((id,j)=>'<a class="route-step" href="#unit/'+id+'"><span>0'+(j+1)+'</span><div><strong>'+esc(unit(id).title)+'</strong><small>'+esc(Assessment.record(get(),id).state)+'</small></div></a>').join('')+
            details('Research assignment',p(CollegeCatalog.projects[k])+link('practicum/'+k,'Open an independent case')+' · '+link('exam/'+k,'Cumulative exam'))+'</div></section>';
        }).join('')+box('Defend a claim across all three routes',p('Decide whether a neural decoder can establish a universal language mechanism. Bring your own assumptions and a rival account.')+link('milestone/synthesis','Take the synthesis case →','btn primary'));
    }
    const courseRecord=k=>StudyProgram.courses.find(c=>c.id===k);
    function open(){
      const {page,id,lab,params,unit:current,course:c,mark}=context();
      const [,,step,part]=location.hash.slice(1).split('/');
      const secure=['cues','response','defense','trial','exam','practicum','challenge','milestone','recall','search'].includes(page)||page==='work'&&step==='assess';
      const w=page==='work'&&Object.hasOwn(Workshops,id)?Workshops[id]:page==='compute'&&Object.hasOwn(Workshops,step)?Workshops[step]:null;
      const u=current||(['profile','check','atlas','seminar'].includes(page)?unit(id):page==='course'?unit(c.units[0]):page==='compute'?unit(step):units.find(a=>page==='lab'?a.lab===lab:page==='code'?a.code===id:page==='paper'&&a.refs.includes(id)));
      const diagnostic=page==='check'&&!!document.querySelector('#diagnostic:not([hidden])');
      const investigation=ui.inquiry.mentorStage(page,id,step);
      const close='<button class="btn" id="close-help" type="button" autofocus>Close</button>';
      const heading=document.querySelector('main h1').textContent;
      const start='<div class="heading">'+tag('Academic mentor  /  Offline')+close+'</div><h2 id="help-name">'+esc(Inquiry.chapters[investigation-1]?.name||w?.name||u?.title||heading)+'</h2>';
      let modes={};
      const needs=w?w.needs.split(' '):u?Campus.needs(u):[];
      const glossary='<label>Find a term<input type="search" id="find-term" placeholder="Type a term or part of its definition"></label><div id="term-results"></div>';
      if(!secure&&(u||w)){
        const a=u&&Pathways.lessons[u.id],e=u&&extensions[u.id];
        const chapter=w?.chapters[Number(part)]||w?.chapters[0];
        const m=StudyModels.labs[w?.lab||u.lab];
        const derive=u&&Foundations.extensions[u.id]?.derive;
        const idea=u?.ideas.find(([h])=>/example|work|case/i.test(h))?.[1];
        const extra=u&&cases[u.id];
        const layers=(...items)=>items.map(([name,body])=>details(name,p(body))).join('');
        modes={
          'In plain language':p(chapter?.[1]||a?.intuition||u.ideas[0][1]),
          'Mechanism':p(chapter?.[2]||a?.mechanism||u.ideas[1][1])+p(chapter?.[3]||u.formula),
          'Foundations':(u?Primer.render(u.id,ui):'')+p('Trace the idea back to these starting points. Opening a lesson leaves this page.')+refs(needs.length?needs:['crossroads']),
          'Definitions':glossary,
          'Worked case':p(chapter?.[4]||a?.worked||e?.[2]||idea||u.ideas.at(-1)[1]),
          'Derivation':derive?derive.map(([name,q,step],i)=>details((i+1)+' · '+name,p(q)+details('Compare step',p(step)))).join(''):p(chapter?.[3]||u.formula)+p(chapter?.[2]||u.ideas[1][1]),
          'Hints':layers(['1 · State the prediction',w?.question||u.predict],['2 · Choose a contrast',w?.aim||u.challenge],['3 · Check the assumption',m.limit]),
          'Another view':compare(m,w?.lab||u.lab,lab,params),
          'More practice':extra?p(extra[0])+details('Compare after solving',p(extra[1])):e?p(e[3])+details('Compare after solving',p(e[4])):chapter?p(chapter[5])+details('Compare after solving',p(chapter[6])):p(u.write)+details('Self-review',p(u.rubric)),
          'Extend':p(chapter?.[4]||a?.boundary||u.status)+p(papers[m.ref][6])+link('paper/'+m.ref,'Read the source guide →')
        };
      }else if(!secure){
        const guide={compute:'Run the first cell before editing the model. Running a later cell replays earlier cells in order. If execution stalls, press Stop. Save a copy with the document export.',notebook:'Export a backup before replacing data. Notes and answers are local to this browser. Restore study work and Field Station saves separately.',project:'Choose a prediction two models disagree about. Define one unit of observation, a comparison, a stopping rule and a possible disconfirmation before collecting any data.',library:'Choose a source, predict the answer to its question and write down a possible weakness before opening the guide. Full texts require internet access.',bench:'Keep a common seed while changing one parameter. Compare paired outcomes before trying new seeds.'};
        modes={'Get oriented':p(guide[page]||'Start with a question you care about. Write a prediction, record two contrasting settings and explain what would weaken your claim. A calculation alone is only one piece of evidence.')+link('course/intro','Begin with foundations')+' · '+link('paths','Research pathways')+' · '+link('assessment','Check prior knowledge'),'Definitions':glossary,'Resume':link('today','Open your study plan')+' · '+link('notebook','Back up your drafts')};
      }
      if(!secure&&page==='compute'&&Object.hasOwn(PythonPath,step))modes=ui.faculty.python(step);
      else if(page==='bridge'&&Object.hasOwn(Bridges,id)){
        const a=Bridges[id];
        modes={'Review prerequisites':refs(a.needs),'Ask for a hint':p(a.hint),'Inspect the example':p(a.example),'Show the reasoning':p(a.solution)};
      }else if(page==='pathway'&&Object.hasOwn(UniversityCatalog.programs,id)){
        const [,schools,needs,,rubric]=UniversityCatalog.programs[id];
        modes={'Review prerequisites':refs(needs.split(' ')),'Compare methods':schools.split(' ').map(k=>p(UniversityCatalog.schools[k].limit)+link('school/'+k,UniversityCatalog.schools[k].lesson)).join(''),'Check the argument':p(rubric)};
      }else if(page==='specialize'&&Specialization.read(id)){
        const a=Specialization.read(id);
        modes={'Foundations':refs(a.needs),'Next question':p(a.stages.find((s,i)=>!ui.text('specialization-v1-'+id+'-'+i+'-saved'))?.hint||'Test the central claim of your project under a changed assumption.'),'Project criteria':p(a.rubric)};
      }else if(page==='reading'&&University.section(id)){
        const a=University.section(id);
        modes={'Get oriented':p(a.teach),'Consider a rival':p(a.predict),'Work an example':p(a.worked),'Check my reasoning':p(a.repair),'Review the lesson':link('unit/'+id,unit(id).title)};
      }else if(page==='school'&&Object.hasOwn(UniversityCatalog.schools,id)){
        const a=UniversityCatalog.schools[id];
        modes={'Explain the model':p(a.concept),'Work an example':p(a.worked),'Question an assumption':p(a.limit),'Predict a result':p(a.predict)};
      }else if(!secure&&investigation)modes=ui.inquiry.context(investigation,glossary);
      else if(!secure&&page==='seminar')modes=ui.inquiry.seminar(id);
      else if(!secure&&(w||u)){
        const r=u&&Assessment.record(get(),u.id),last=r?.last;
        const missing=needs.filter(k=>{
          const a=Assessment.record(get(),k);
          return !a.last||a.last.helped||a.repeat||a.ambiguous||!Assessment.correct(a.last);
        });
        const m=StudyModels.labs[w?.lab||u.lab];
        const prior=last?p('Diagnostic '+r.attempts.length+' · '+r.state+' · '+last.confidence+'% confidence. You entered '+last.answer+'.')+
          p(Assessment.resolve(last)[0])+p(Assessment.feedback(last))+
          (r.errors.length>1?p('A predicted distractor has matched '+r.errors.length+' responses. Check the reasoning against the worked case before attempting another form.'):''):'';
        const typed=diagnostic?document.querySelector('#diagnostic [name=answer]')?.valueAsNumber:NaN;
        let signal='';
        if(Number.isFinite(typed)){
          const [,target,d,problem]=Assessment.next(get(),u.id).item;
          signal=p(Math.abs(target-d)>.00102&&Math.abs(typed-d)<.00051?'One possible error · '+problem:'Check your setup before submitting. '+u.predict);
        }
        const explanation=u&&(ui.text('explain-'+u.id)||ui.text('reason-'+u.id)||ui.text('predict-'+u.id));
        const challenge=(explanation?p('Your words · “'+explanation.slice(0,300)+'”'):'')+
          p(w?.question||u.write)+p(m.limit)+details('Compare with the standard',p(w?.aim||u.rubric));
        const prep=(missing.length?p('No clear unaided diagnostic yet for '+unit(missing[0]).title+'.')+p(unit(missing[0]).ideas[0][1]):'')+modes.Foundations;
        const attempt=u&&get().results.filter(x=>x.id===u.id).at(-1);
        if(attempt&&!StudyCore.correct(u,attempt.form,attempt.value)){
          signal+=p('Last practice · '+u.tasks[attempt.form][0])+p('Your answer was '+attempt.value+'. '+u.tasks[attempt.form][2]);
        }
        const practice=modes['More practice'];
        let tryStep='';
        if(current){
          const index=StudyCore.progress(get(),current).form;
          const [question]=current.tasks[index];
          tryStep='<form data-rehearsal="'+index+'"><label>Rehearse the current calculation · assisted. '+esc(question)+'<input name="response" type="number" required step="any"></label><button class="btn">Check my approach</button><div role="status"></div></form>';
        }
        const session=page==='compute'?p('Run through the first cell. Compare the printed array shape with the column labels before applying the rule.'):page==='code'?p(StudyExercises[id][1]):'';
        const responses=[
          session+modes['In plain language']+modes.Mechanism,
          (last&&r.errors.includes(last)?p('Check this possible source of the previous difficulty. '+Assessment.resolve(last)[3]):'')+modes.Hints,
          challenge,signal+prior+(prior?'':modes.Mechanism)+prep,
          p(w?.question||u.predict)+p(w?.aim||u.challenge)+details('Inspect the limits',p(m.limit)),
          prep,modes['In plain language']+modes['Worked case'],modes.Extend+p(m.limit),
          modes['Worked case']+tryStep+modes['Another view'],modes['Another view'],
          session+p(w?.question||u.hook)+p(w?.aim||u.challenge)+link('lab/'+(w?.lab||u.lab),'Investigate with the model →'),
          practice,glossary,modes.Derivation];
        modes=Object.fromEntries(Inquiry.modes.map((name,i)=>[name,responses[i]]));
        ui.faculty.tutor(u,modes);
      }else if(!secure&&(page==='project'||page==='inquiry'&&id==='project')){
        modes={'Plan the contrast':p('Write two predictions for the same held-out case. If both models predict the same outcome, change the order or cue before collecting anything.'),
          'Audit the inference':p('Which cases share a speaker or learner? Count independent units. Explain why another recording window cannot replace another person.'),
          'Review the argument':p('State the narrowest supported claim, then name an observation that could make the rival stronger.')+link('inquiry/project','Review criteria')};
      }
      dialog.innerHTML=start+(secure?p('During tests and timed activities, content hints are unavailable. Follow the prompts in order. Give proportions as decimals, keep intermediate precision and explain assumptions in your own words. Opening help does not pause timing.'):
        p(Inquiry.chapters[investigation-1]?.aim||w?.aim||u?.objective||'Choose a kind of support.')+p('Authored guidance. I can check specified calculations and show counterarguments. I cannot judge free writing or certify understanding.')+(diagnostic?p('Choosing a topic marks this diagnostic attempt as assisted.'):page==='unit'?p('Help counts as guided practice on this lesson. Try a diagnostic later without support.'):'')+
        '<div class="actions">'+Object.keys(modes).map(name=>'<button type="button" class="btn" aria-pressed="false">'+name+'</button>').join('')+'</div><div id="support" tabindex="-1"></div>');
      dialog.querySelector('#close-help').onclick=()=>dialog.close();
      for(const b of dialog.querySelectorAll('.actions button')) b.onclick=()=>{
        if(diagnostic||current)mark();
        for(const x of dialog.querySelectorAll('.actions button'))x.setAttribute('aria-pressed',String(x===b));
        const panel=dialog.querySelector('#support');
        panel.innerHTML='<h3>'+esc(b.textContent)+'</h3>'+modes[b.textContent];
        const input=panel.querySelector('#find-term');
        if(input){
          const index=StudyTerms.slice().sort((a,b)=>Number(b[3]===u?.id)-Number(a[3]===u?.id));
          input.oninput=()=>{
            const found=index.filter(t=>t.slice(0,2).join(' ').toLowerCase().includes(input.value.toLowerCase()));
            panel.querySelector('#term-results').innerHTML=found.slice(0,10).map(t=>'<h4>'+esc(t[0])+'</h4>'+p(t[1])).join('')||p('No term found. Try part of the word.');
          };
          input.oninput();input.focus();
        }
        else {panel.focus({preventScroll:true});dialog.scrollTop=Math.max(0,panel.offsetTop-85);}
      };
      dialog.showModal();dialog.scrollTop=0;
    }
    function compare(m,key,current,params){
      const a=key===current?params:get().params[key]||StudyModels.defaults(key);
      const [k,[name,min,max]]=Object.entries(m.controls)[0];
      const b={...a,[k]:a[k]===min?max:min};
      return p('Change just one input. Predict the second readout before revealing it. Settings here are temporary.')+
        [a,b].map((s,i)=>{
          const r=m.run(s),rows=r.rows;
          let chart='';
          if(m.csv&&rows?.length>1&&rows.every(x=>Number.isFinite(x[1]))){
            const series=rows.map(x=>x[1]),lo=Math.min(...series),hi=Math.max(...series);
            const sample=series.filter((_,j)=>j%Math.ceil(series.length/48)===0);
            chart=p('Column 2 · '+m.csv.split(',')[1]+' by row. Range '+lo.toPrecision(3)+' to '+hi.toPrecision(3)+(sample.length<series.length?' · sampled at equal row intervals':''))+
              '<div aria-hidden="true" class="bars">'+sample.map(x=>'<i class="seen" style="height:'+(3+95*(x-lo)/(hi-lo||1))+'%"></i>').join('')+'</div>';
          }
          return details((i?'B':'A')+' · '+name+' = '+s[k],p(StudyFigures.summary(key,r))+chart);
        }).join('')+
        p(m.limit);
    }
    dialog.addEventListener('submit',e=>{
      if(!e.target.matches('[data-rehearsal]'))return;
      e.preventDefault();
      const {unit}=context(),form=e.target;
      if(!unit)return;
      const index=Number(form.dataset.rehearsal),[,target,hint]=unit.tasks[index];
      const ok=StudyCore.correct(unit,index,form.elements.response.valueAsNumber);
      form.querySelector('[role=status]').textContent=(ok?'Calculation holds. ':'Revisit this step. ')+hint+
        (!ok&&form.dataset.attempt?' Reference value ≈ '+Number(target.toFixed(5))+'.':'');
      form.dataset.attempt='yes';
    });
    dialog.addEventListener('keydown',e=>{
      if(e.key==='Escape'){e.preventDefault();dialog.close();}
    });
    document.addEventListener('click',e=>{
      if(e.target.closest('[data-mentor]'))open();
      const dest=e.target.closest('[data-jump]')?.dataset.jump;
      if(dest){const target=document.querySelector(dest);target.tabIndex=-1;target.focus();target.scrollIntoView();}
      if(e.target.closest('#mentor a'))dialog.close();
    });
    window.addEventListener('hashchange',()=>dialog.close());
    function playback(key,rows,target){
      const names={basin:[1,'Objective'],looking:[3,'Added looking time · s'],lineages:[1,'Share of A'],segment:[3,'Forward probability']};
      if(!Object.hasOwn(names,key))return;
      const [column,label]=names[key],values=rows.map(r=>r[column]);
      const peak=Math.max(1e-10,...values);
      const pane=document.createElement('div');
      pane.className='sequence';
      pane.innerHTML='<div class="bars" aria-hidden="true">'+values.map(v=>'<i style="height:'+Math.max(2,100*v/peak)+'%"></i>').join('')+'</div>'+
        '<label>'+label+'<input type="range" min="0" max="'+(values.length-1)+'" value="0"></label><output></output><button type="button" class="btn">Play steps</button>';
      target.append(pane);
      const input=pane.querySelector('input'),output=pane.querySelector('output'),control=pane.querySelector('button');
      let timer;
      function show(){
        const i=Number(input.value);
        pane.querySelectorAll('i').forEach((el,j)=>{el.className=j===i?'at':j<i?'seen':'';});
        const note=key==='basin'?' · w '+rows[i][3].toPrecision(3)+' · v '+rows[i][4].toPrecision(3):
          key==='lineages'&&i?' · expected '+rows[i][2].toFixed(3):'';
        output.textContent=StudyModels.labs[key].csv.split(',')[0]+' '+rows[i][0]+' → '+Number(values[i].toPrecision(4))+note;
        input.setAttribute('aria-valuetext',output.textContent);
      }
      function stop(){clearInterval(timer);timer=null;control.textContent='Play steps';}
      input.oninput=()=>{stop();show();};
      control.onclick=()=>{
        if(timer)return stop();
        if(input.value===input.max)input.value='0';
        show();control.textContent='Pause steps';
        timer=setInterval(()=>{
          if(!pane.isConnected||dialog.open)return stop();
          input.stepUp();show();if(input.value===input.max)stop();
        },750);
      };
      show();
    }
    return {bridge,readings,methods,paths,aid,playback};
  }
  globalThis.Mentor={create};
})();
