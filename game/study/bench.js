// Same random innovations across conditions, independent simulated paths across pairs.
(() => {
  const model=StudyModels.labs.diffusion;
  const {mean,variance,plot}=Instruments;
  const choices={drift:'Drift',bound:'Boundary',noise:'Noise'};
  const outcomes={upper:'Upper by deadline · proportion',time:'Capped time · seconds'};
  const fmt=x=>Number(x.toFixed(5));
  function analyze(p,q,metric) {
    if(!Object.hasOwn(outcomes,metric)||p.seed!==q.seed||p.n!==q.n||
      Object.keys(choices).filter(k=>p[k]!==q[k]).length!==1) throw RangeError('Change exactly one variable.');
    const a=model.run(p),b=model.run(q);
    let up=0,down=0;
    const rows=a.trials.map(([i,x,t],j)=>{
      const [,y,s]=b.trials[j];
      if(x===1&&y!==1)down++;
      if(y===1&&x!==1)up++;
      return [i,x,t,y,s,metric==='upper'?Number(y===1)-Number(x===1):s-t];
    });
    const ds=rows.map(r=>r[5]),delta=mean(ds),se=Math.sqrt(variance(ds)/p.n);
    // Conditional exact binomial test on discordant pairs under exchangeability.
    let term=2**(-up-down),tail=term;
    for(let i=1;i<=Math.min(up,down);i++){term*=(up+down-i+1)/i;tail+=term;}
    return {a,b,rows,delta,se,up,down,probability:Math.min(1,2*tail)};
  }
  const valid=s=>{
    if(!s||!Object.hasOwn(choices,s.variable)||typeof s.hypothesis!=='string'||!Number.isSafeInteger(s.at))return false;
    try {analyze(s.p,{...s.p,[s.variable]:s.value},s.metric);return true;}catch{return false;}
  };
  function create({get,box,link,details,field,title,button,esc,date,save,download}) {
    const el=id=>document.getElementById(id);
    const select=(key,label,options,value)=>'<label>'+label+'<select name="'+key+'">'+Object.entries(options).map(([k,v])=>'<option value="'+k+'"'+(k===value?' selected':'')+'>'+v+'</option>').join('')+'</select></label>';
    function numeric(k,name,value,label) {
      const [text,min,max,step]=model.controls[k];
      return '<label>'+esc(label||text)+' ('+min+' to '+max+')<input type="number" required name="'+name+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></label>';
    }
    function load(i) {
      try {const s=JSON.parse(get().notes['spec-'+i]);return valid(s)?s:null;} catch{return null;}
    }
    const log=()=>Object.keys(get().notes).filter(k=>/^spec-\d+$/.test(k)).reverse().map(k=>{
      const i=k.slice(5),s=load(i);
      return s?'<p>'+button('replaybench-'+i,date(s.at)+' · '+choices[s.variable]+' '+s.p[s.variable]+' → '+s.value)+'</p>':'';
    }).join('')||'<p>No experiments yet.</p>';
    function view(){
      return title('Experimental Science Laboratories','Decisions under pressure','Run a paired simulation. Keep the same random evidence in both conditions and change one assumption. Each pair is a new simulated path.')+
        '<div class="actions">'+link('unit/drift','Study drift diffusion')+link('unit/paired','Derive the interval')+link('lab/diffusion','Inspect a single path')+'</div>'+
        '<div class="layout"><section class="block"><h2>Study protocol</h2><form id="contrast">'+
        field('hypothesis-bench','Prediction and plausible alternative',2)+select('variable','Change one factor',choices,'bound')+
        '<div id="intervene">'+numeric('bound','value',1.5,'Intervention · boundary')+'</div>'+select('metric','Primary outcome',outcomes,'upper')+
        '<h3>Control & shared settings</h3><div class="pairinputs">'+Object.entries(StudyModels.defaults('diffusion')).map(([k,v])=>numeric(k,k,v)).join('')+'</div>'+
        '<button class="btn primary">Run paired experiment</button></form><p role="status" id="bench-error"></p></section><aside>'+
        box('Model contract','<p>'+model.limit+'</p><p>Compare B minus A. Each setting uses the same 300 normal draws per pair, discarding any after a crossing. Repeating the seed reproduces a run. Mixing seeds or changing several parameters would break the comparison.</p>'+link('paper/diffusionpaper','Read the model review →'))+
        box('Reproduce a run','<div id="bench-log">'+log()+'</div>')+'</aside></div><div id="bench-out" tabindex="-1"></div>';
    }
    function levels(form) {
      const k=form.elements.variable.value;
      el('intervene').innerHTML=numeric(k,'value',({bound:1.5,drift:1,noise:.5})[k],'Intervention · '+choices[k]);
    }
    function results(s,i,exportCSV=false) {
      const {p,variable,value,metric}=s,q={...p,[variable]:value};
      const {a,b,rows,delta,se,up,down,probability}=analyze(p,q,metric);
      const header='pair,A_choice,A_capped_seconds,B_choice,B_capped_seconds,B_minus_A';
      if(exportCSV)return download('trials-'+i+'.csv',header+',metric,drift_A,bound_A,noise_A,drift_B,bound_B,noise_B,seed\n'+rows.map(r=>[...r,metric,p.drift,p.bound,p.noise,q.drift,q.bound,q.noise,p.seed].join(',')).join('\n'),'text/csv');
      const trace=rows.reduce((a,[j,,,,,d])=>{a.push([j,((a.at(-1)?.[1]||0)*(j-1)+d)/j,0]);return a;},[]);
      const report=(r,name)=>[name,fmt(r.upper),fmt(r.rt),r.timeout];
      const elOut=el('bench-out');
      elOut.innerHTML=box('Paired estimate · '+outcomes[metric],'<p>'+esc(s.hypothesis)+'</p><p>'+choices[variable]+' '+p[variable]+' → '+value+' · '+p.n+' matched trials · seed '+p.seed+'</p>'+
        '<div class="lab-grid"><div>'+Retention.table(['Condition','Upper','Capped s','Timeouts'],[report(a,'A'),report(b,'B')])+
        '<p><b>Difference '+fmt(delta)+' · SE '+fmt(se)+'</b></p><p>'+(se&&p.n>=40&&(metric==='time'||up+down>=20)?'Approximate 95% normal interval ['+fmt(delta-1.96*se)+', '+fmt(delta+1.96*se)+'].':'Interval withheld. Too few pairs, sparse discordance or no observed variation.')+'</p></div><div>'+plot(trace,'Pairs',['Running difference','Zero'])+'</div></div>'+
        (metric==='upper'?'<p>Gains '+up+' · losses '+down+'. '+(up+down?'Exact two-sided McNemar p = '+probability.toPrecision(4)+' under equally likely discordance directions.':'No discordant pairs to test.')+'</p>':'')+
        '<p>SE uses sample SD of within-pair differences divided by √n. The interval uses ±1.96 SE when n ≥ 40, variation is present and binary results have at least 20 discordances. These are display heuristics. Inspect the paired distribution. A stopped path is not an eventual choice, and exploring many settings weakens confirmatory claims.</p>'+
        details('Inspect trials · 1 upper, −1 lower, 0 timeout',Retention.table(header.split(','),rows))+
        '<div class="actions">'+button('trials-'+i,'Export trials · CSV')+button('specification-'+i,'Save protocol · JSON')+'</div>'+
        field('analysis-'+i,'What changes if slow paths are excluded? Give a rival mechanism and a test.',4));
      elOut.focus();
    }
    function submit(form){
      const values=Object.fromEntries(new FormData(form)),{variable,metric}=values;
      const p=Object.fromEntries(Object.keys(model.controls).map(k=>[k,+values[k]])),at=Date.now();
      const s={version:StudyProgram.version,p,variable,value:+values.value,metric,hypothesis:get().notes['hypothesis-bench']?.trim(),at};
      if(!s.hypothesis||!valid(s)){el('bench-error').textContent='Write a prediction and choose a different intervention value.';return;}
      let i=at;
      while(Object.hasOwn(get().notes,'spec-'+i))i++;
      const raw=JSON.stringify(s);
      if(raw.length>16000){el('bench-error').textContent='Shorten the prediction to fit the saved record.';return;}
      get().notes['spec-'+i]=raw;save();el('bench-error').textContent='';el('bench-log').innerHTML=log();results(s,i);
    }
    function action(key) {
      const [what,i]=key.split('-'),s=load(i);
      if(!s)return;
      if(what==='specification')return download('protocol-'+i+'.json',JSON.stringify(s,null,2),'application/json');
      if(what==='replaybench'){
        const f=el('contrast');
        f.elements.variable.value=s.variable;levels(f);
        for(const [k,v] of Object.entries({...s.p,value:s.value,metric:s.metric}))f.elements[k].value=v;
        f.querySelector('textarea').value=s.hypothesis;get().notes['hypothesis-bench']=s.hypothesis;save();
      }
      results(s,i,what==='trials');
    }
    return {view,submit,action,levels};
  }
  globalThis.DecisionBench={create,analyze};
})();
