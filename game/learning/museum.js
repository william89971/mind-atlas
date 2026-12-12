(() => {
  const {byId, samePredictions} = window.AtlasField;
  const {routes,cards} = window.AtlasCatalog;
  const concepts = window.AtlasLearning;
  const chapters = window.AtlasChapters;
  const escape = text => String(text ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
  const date = at => new Date(at).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});
  const attr = (key,value) => ' data-'+key+'="'+escape(value)+'"';
  const btn = (key,value,label,style='secondary',extra='') => '<button type="button" class="button '+style+'"'+attr(key,value)+extra+'>'+label+'</button>';
  const labels = ['A higher','About equal','B higher'];
  const title = id => concepts[id].title;
  function make({store,review,source,relayCard}) {
    const routeIndex = () => routes.findIndex(r => r[2].includes(store.focus));
    const runs = id => store.entries[id] || [];
    const latest = id => runs(id).at(-1);
    const studied = id => runs(id).some(r => r.studies.some(t => t.counts)) || !!store.legacy[id];
    const unlocked = () => Object.keys(byId).filter(studied);
    function level(id) {
      const r=review.recordOf(id);
      if (r?.recalledAt) return 'Recalled later';
      if (r?.appliedAt) return 'Applied';
      return studied(id) ? 'Investigated' : runs(id).some(r=>r.studies.some(t=>Number.isInteger(t.pick))) ? 'Predicted' : latest(id) ? 'Exploring' : 'Unexplored';
    }
    function reference(id) {
      const [, ,example,misconception,limit] = cards[id];
      return '<details class="panel folio"><summary>Concept field guide</summary><h3>'+title(id)+'</h3><p>'+concepts[id].principle+
        '</p><h4>Worked example</h4><p>'+example+'</p><h4>Common confusion</h4><p>'+misconception+'</p><h4>Where the model stops</h4><p>'+
        limit+'</p><p>'+source(chapters[byId[id].chapterIndex],id)+'</p></details>';
    }
    function atlas(s) {
      const id=store.focus, entry=byId[id], chap=chapters[entry.chapterIndex], [related,bridge]=cards[id];
      const path=routeIndex(), [pathName,description,ids]=routes[path];
      const due=Object.keys(byId).filter(i => review.recordOf(i)?.dueAt <= Date.now()).sort((a,b)=>review.recordOf(a).dueAt-review.recordOf(b).dueAt)[0];
      const next=ids.find(i=>!studied(i)) || related;
      const record=review.recordOf(id);
      const milestones=[['Investigated',runs(id).find(r=>r.studies.some(t=>t.counts))?.at],['Applied',record?.appliedAt],['Recalled later',record?.recalledAt]];
      const stamps=milestones.filter(([,at])=>at).map(([label,at])=>'<li>'+label+' · '+date(at)+'</li>').join('');
      const resumed = ['lab','relay'].includes(s.screen) || s.mission?.outcome?.provisional;
      const fresh = !Object.keys(store.entries).length && !s.cleared.length && !review.recordOf('psych-1') && !resumed;
      const hero=fresh ? '<section class="exhibit hero" data-ga-art-stage data-ga-world><div class="hero-copy"><span class="kicker">Opening experiment · Memory</span><h1>What survives<br><em>a week?</em></h1><p>Two crews practice for the same 30 minutes. Which will remember more seven days later?</p><div class="arrival">'+
        ['One long session','About the same','Three short sessions'].map((l,i)=>btn('arrive',i,l)).join('')+'</div><small>Make a prediction to enter the lab, or <a href="#research-library">start with real research</a>.</small></div></section>' :
        '<section class="exhibit hero" data-ga-art-stage data-ga-world><div class="hero-copy"><span class="kicker">Your field station</span><h1>Mind <em>Atlas</em></h1><p>'+
        (resumed ? 'Your investigation is ready where you left it.' : due ? 'A concept you practiced is ready for a delayed check.' : 'Follow the next idea on your selected pathway.')+'</p><div class="actions">'+
        (resumed ? btn('ui','resume','Resume '+(s.active ? byId[s.active].title : 'Signal Relay'),'primary') : due ? btn('transfer',due,'Recall '+title(due),'primary') : btn('open',next,'Investigate '+title(next),'primary'))+'</div></div></section>';
      const node = (i,index) => btn('concept',i,'<span class="node-point" aria-hidden="true">'+(index+1)+'</span><span class="node-body"><small>'+chapters[byId[i].chapterIndex].name+'</small><strong>'+title(i)+'</strong><small>'+level(i)+'</small></span>',
        'route-node',' aria-pressed="'+(id===i)+'" style="--lens:'+chapters[byId[i].chapterIndex].color+'"');
      return hero+window.AtlasTeaching.library()+'<section class="atlas-section"><header class="section-heading"><h2>Knowledge atlas</h2><p>Choose a question to follow through the six disciplines.</p></header><div class="route-tabs">'+
        routes.map((r,i)=>btn('path',i,r[0],'route-tab',' aria-pressed="'+(path===i)+'"')).join('')+'</div>'+
        '<div class="atlas-layout"><section class="map-pane"><span class="kicker">Learning pathway</span><h3>'+pathName+'</h3><p>'+description+'</p><div class="route-map" aria-label="Concepts on this pathway">'+ids.map(node).join('')+'</div></section>'+
        '<article class="specimen" style="--lens:'+chap.color+'"><span class="kicker">'+chap.name+' · '+level(id)+'</span><h2>'+title(id)+'</h2><p>'+entry.question+'</p>'+btn('open',id,'Enter experiment →','primary')+
        (stamps?'<ul class="milestones">'+stamps+'</ul>':'')+'<div class="bridge"><span class="kicker">Connection to '+chapters[byId[related].chapterIndex].name+'</span><p>'+bridge+'</p>'+btn('concept',related,title(related)+' →','text-button')+'</div>'+reference(id)+'</article></div>'+
        '<details class="by-discipline"><summary>Browse by discipline</summary><div class="chapter-grid">'+chapters.map((c,i)=>'<div class="panel"><h3>'+c.name+'</h3>'+Object.values(byId).filter(e=>e.chapterIndex===i).map(e=>btn('concept',e.id,title(e.id),'mission')).join('')+'</div>').join('')+'</div></details></section>'+relayCard(s);
    }
    function reading(entry,result) {
      const r=window.AtlasInstruments.sampleReading(entry,result);
      const leader=entry.models[r.leader].name, runner=entry.models[r.runner].name;
      const choices=[
        r.kind==='leader' ? 'The counts fit '+leader+' better than '+runner+'.' : 'The difference between A and B singles out '+leader+'.',
        r.kind==='same' ? 'Even a large A–B gap fits all three models equally well here.' : 'These counts give only weak separation between '+leader+' and '+runner+'.',
        'The direction of the A–B gap alone establishes which intervention will work.'
      ];
      const answer=r.kind==='leader' ? 0 : 1;
      const explanation = r.kind==='same' ? 'All three models assign identical probabilities to both conditions. Even a large observed difference cannot separate them here.' :
        r.kind==='uncertain' ? 'The observed counts are less than three times as likely under '+leader+' as under '+runner+'. This sample leaves them close. A study where the two predict different patterns can help.' :
        'The counts are at least three times as likely under '+leader+' as under the next model, '+runner+'. This is relative support within the three simulated accounts. Another sample can change it.';
      const strongest=entry.tests[result.index].rates[r.leader].map(p=>Math.round(p*100)+'%').join(' and ');
      const alternative=entry.tests[result.index].rates[r.runner].map(p=>Math.round(p*100)+'%').join(' and ');
      const comparison='For A and B, '+leader+' predicts '+strongest+'. '+runner+' predicts '+alternative+'.';
      return {choices,answer,explanation,comparison};
    }
    function study(entry,mission,index,run,legal) {
      const t=entry.tests[index], res=mission.evidence.find(e=>e.index===index), log=run?.studies.find(e=>e.index===index);
      const pred=log?.pick, first=entry.id==='psych-1' && index===0;
      const runButton=(size,label) => btn('ga-action','study-'+index+'-'+size,label,size==='standard'?'primary':'secondary',Number.isInteger(pred)&&legal.has('study-'+index+'-'+size)?'':' disabled');
      const noteBox=run?'<label class="note-label">My explanation<textarea data-note="'+entry.id+'" data-run="'+store.activeRun+'" maxlength="1600">'+escape(run.text)+'</textarea></label><small>Saved in your research notebook.</small>':'';
      const arms='<div class="conditions">'+t.arms.map((a,i)=>'<div><b>'+('AB'[i])+'</b>'+a+'</div>').join('')+'</div>';
      let task='';
      if (!res) {
        task=arms+'<p>'+t.method+'</p><span class="kicker">Your prediction · '+entry.metric+'</span><div class="modes">'+labels.map((l,i)=>btn('predict',i,l,'segment',' aria-pressed="'+(pred===i)+'"')).join('')+'</div><div class="actions">'+
          runButton('standard',first?'Run the seven-day test →':'Run study →')+'</div><small>'+window.AtlasField.samples.standard+' simulated trials per condition · '+t.cost+' credit'+(t.cost===1?'':'s')+' · '+mission.credits+' available</small>'+
          '<details class="bench-detail"><summary>Compare models and sample sizes</summary><p>These are illustrative event rates for A and B. Each candidate makes a different set of assumptions.</p>'+
          entry.models.map((m,i)=>'<p><b>'+m.name+'</b> · '+t.rates[i].map(x=>Math.round(x*100)+'%').join(' → ')+'<br>'+m.signature+'</p>').join('')+
          runButton('extended','Run 36 trials per condition · '+(t.cost+1)+' credits')+'</details>';
      } else {
        const a=reading(entry,res), delta=(res.counts[1]-res.counts[0])/res.n;
        const observed=Math.abs(delta)<=.10?1:delta>0?2:0;
        const explanation=log?.claim;
        const support=window.AtlasField.posterior(entry,mission.evidence);
        const [firstModel,secondModel]=[0,1,2].sort((a,b)=>support[b]-support[a]);
        const candidates=entry.tests.map((test,i)=>({i,gap:test.rates[firstModel].reduce((n,p,j)=>n+Math.abs(p-test.rates[secondModel][j]),0)/test.cost}))
          .filter(({i})=>!samePredictions(entry.tests[i]) && legal.has('study-'+i+'-standard')).sort((a,b)=>b.gap-a.gap);
        const nextIndex=candidates[0]?.i ?? -1;
        task='<div class="data-result" data-ga-feedback><span class="kicker">Simulated observations · '+entry.metric+'</span>'+t.arms.map((arm,i)=>'<div class="count-line"><span>'+arm+'</span><strong>'+res.counts[i]+' / '+res.n+'</strong><i style="--count:'+100*res.counts[i]/res.n+'%"></i></div>').join('')+
          '<p>'+(Number.isInteger(pred)?'You predicted <b>'+labels[pred]+'</b>. ':'')+'Observed <b>'+labels[observed]+'</b>. “About equal” means a gap of at most ten percentage points in this display.</p>'+
          '<p>'+a.comparison+'</p><div class="concept-lesson"><span class="kicker">The idea behind the experiment</span><h3>'+title(entry.id)+'</h3><p>'+window.AtlasTeaching.ideas[entry.id]+'</p></div>'+
          '<h3>What do these counts support?</h3><div class="claim-list">'+[0,1,2].map(i=>{const k=(i+index+entry.chapterIndex)%3;return btn('claim',k,a.choices[k],'choice',' aria-pressed="'+(explanation===k)+'"')}).join('')+'</div>'+
          (Number.isInteger(explanation)?'<div class="reason" role="status"><strong>'+(explanation===a.answer?'Supported by these counts':'Revisit that interpretation')+'</strong><p>'+a.explanation+'</p><p>Controlled comparison · '+t.method+'</p>'+noteBox+'</div>'+
          '<div class="actions">'+(nextIndex>=0?btn('test',nextIndex,'Compare the leading models →','primary'):'')+btn('transfer',entry.id,'Apply the idea →')+btn('reading',chapters[entry.chapterIndex].id,'Inside the research →')+'</div>':'')+'</div>';
      }
      return '<section class="panel laboratory" data-ga-world><span class="kicker">'+(res?'Interpret the evidence':'Prediction & experiment')+'</span><h2>'+t.title+'</h2>'+task+'</section>';
    }
    function notes(s,filter) {
      const ids=Object.keys(byId).filter(id=>latest(id)||store.legacy[id]||review.recordOf(id));
      const editor=(id,r,i)=>'<label class="note-label">My explanation<textarea maxlength="1600" data-note="'+id+'" data-run="'+i+'">'+escape(r.text)+'</textarea></label>';
      const entries=id=>{
        const rec=review.recordOf(id), legacy=store.legacy[id], list=runs(id);
        return '<article class="panel notebook-entry"><span class="kicker">'+chapters[byId[id].chapterIndex].name+' · '+level(id)+'</span><h2>'+title(id)+'</h2><p>'+byId[id].question+'</p>'+
          (legacy?'<p>Earlier field finding · '+byId[id].models[legacy.model].name+' · '+legacy.tests.length+' studies filed.</p>':'')+
          list.map((r,i)=>'<section class="book-run"><h3>Investigation '+(i+1)+' · '+(r.imported?'Earlier edition':date(r.at))+'</h3>'+r.studies.map(t=>{
            const test=byId[id].tests[t.index];
            return '<div class="book-study"><b>'+test.title+'</b><p>'+test.arms.join(' / ')+'</p><p>Prediction · '+(labels[t.pick]||'Unrecorded in earlier version')+(t.counts?' · Observed '+t.counts.join(' vs ')+' of '+t.n+' per group':' · Awaiting sample')+'</p>'+
              (Number.isInteger(t.claim)?'<p>My interpretation · '+reading(byId[id],t).choices[t.claim]+'</p>':'')+'</div>';}).join('')+editor(id,r,i)+'<details><summary>Compare my explanation</summary><p>'+concepts[id].principle+'</p><ul>'+concepts[id].checks.map(c=>'<li>'+c+'</li>').join('')+'</ul></details></section>').reverse().join('')+
          (rec?'<section class="book-run"><h3>Application & retrieval</h3>'+[...(rec.pastApplications||[]),...rec.history].reverse().map(h=>'<p>'+date(h.at)+' · '+concepts[id].scenarios[h.variant].setting+' · '+(h.right?'Supported choice':'Needs revision')+'<br>'+concepts[id].scenarios[h.variant].options[h.answer].label+(h.note?'<br>“'+escape(h.note)+'”':'')+'</p>').join('')+'<p>'+review.stateLabel(id,Date.now())+'</p></section>':'')+
          '<div class="actions">'+btn('open',id,'Reopen experiment')+(studied(id)||rec?btn('transfer',id,'Practice transfer'):'')+'</div></article>';
      };
      return '<section class="studio-page"><header><span class="kicker">Personal research record</span><h1>Research notebook</h1><p>Your predictions, observations and revisions stay together on this device.</p></header>'+
        (ids.length?'<label class="filter">Show concept <select id="note-filter"><option value="">All entries</option>'+ids.map(id=>'<option value="'+id+'"'+(filter===id?' selected':'')+'>'+title(id)+'</option>').join('')+'</select></label><div class="journal-grid">'+ids.filter(id=>!filter||id===filter).map(entries).join('')+'</div>':
          Object.keys(store.readings).length?'':'<div class="panel"><h2>Your first entry begins with a prediction.</h2><p>Make one in the opening memory experiment. It will appear here before you see the result.</p>'+btn('ui','home','Open the atlas →','primary')+'</div>')+'</section>';
    }
    return {atlas,study,notes,reference,unlocked,level};
  }
  window.AtlasMuseum={make};
})();
