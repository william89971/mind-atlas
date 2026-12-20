// Companion instruments. Parameter ranges are teaching choices. All examples here are synthetic.
(() => {
  const {labs,random}=StudyModels;
  const {mean,plot}=Instruments;
  const series=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const fmt=x=>+x.toFixed(4);
  const lab=(id,title,pillar,ref,controls,limit,columns,compute,describe,figure)=>{
    const run=p=>{
      for(const [k,[,lo,hi,step]] of Object.entries(controls)){
        const v=p[k],r=(v-lo)/step;
        if(!Number.isFinite(v)||v<lo||v>hi||Math.abs(r-Math.round(r))>1e-7)throw RangeError(k);
      }
      const result=compute(p);
      if(!result.rows.every(r=>r.length===columns.length&&r.every(Number.isFinite)))throw Error('Malformed observations');
      return result;
    };
    labs[id]={title,pillar,ref,controls,limit,csv:columns.join(','),run,summary:describe,plot:true,
      figure:(p,r)=>figure(r,p)+'<details><summary>Inspect every observation</summary>'+Retention.table(columns,r.rows)+'</details>'};
  };
  const seed=['Seed',1,1000,1,71];
  const rate=(drive,tau,pause)=>drive<=10?0:1000/(pause-tau*Math.log1p(-10/drive));
  lab('frequency','From current to spike rate','Neuroscience','firemath',{
    drive:['Steady depolarization · mV',5,30,1,20],tau:['Time constant · ms',5,30,1,10],pause:['Clamp after spike · ms',0,10,1,5],step:['Observation step · ms',.25,2,.25,1]},
    'Constant drive, rest and reset at 0 mV relative to rest. Threshold 10 mV. Compare continuous crossings with a sampled detector using the exact subthreshold solution. Clamp time is exact in both. The graph sweeps drive. Rates describe steady repetition.',
    ['drive_mV','exact_Hz','grid_Hz'],({drive,tau,pause,step})=>{
      const rows=series(31,d=>{
        // Propagate the exact passive update, sampling threshold only on the grid.
        let v=0,k=0;
        if(d>10)while(v<10&&k<1000){v=d+(v-d)*Math.exp(-step/tau);k++;}
        return [d,rate(d,tau,pause),k?1000/(k*step+pause):0];
      });
      return {rows,chosen:rows[drive]};
    },r=>'At '+r.chosen[0]+' mV · exact '+fmt(r.chosen[1])+' Hz · sampled '+fmt(r.chosen[2])+' Hz',
    (r,p)=>plot(r.rows,'Steady drive · mV',['Exact Hz','Sampled Hz'])+
      '<p>First 40 ms · voltage resets at each event. Vertical jumps represent resets. Compare the tabulated rates for precise timing.</p>'+
      plot(series(401,i=>{
        const t=i/10;
        return [t,...r.chosen.slice(1).map(hz=>{
          const period=hz?1000/hz:Infinity,elapsed=t%period;
          return elapsed>=period-p.pause?0:p.drive*(1-Math.exp(-elapsed/p.tau));
        })];
      }),'Time · ms',['Exact mV','Sampled mV']));
  function signs(values){
    const obs=Math.abs(values.reduce((a,b)=>a+b,0));
    let tail=0;
    for(let i=0;i<2**values.length;i++){
      const total=values.reduce((s,d,j)=>s+((i>>j)&1?d:-d),0);
      if(Math.abs(total)>=obs)tail++;
    }
    return tail/2**values.length;
  }
  lab('conflict','Where does interference change?','Cognitive psychology','serial',{
    effect:['Extra cost in context B · ms',-80,100,5,40],fatigue:['Drift per block · ms',0,50,5,15],balanced:['Reverse order for alternate people · 0 off, 1 on',0,1,1,1],noise:['Uniform jitter radius · ms',0,70,5,30],size:['Simulated participants',4,12,2,8],seed},
    'Invented participant means. Fixed blocks A-neutral, A-conflict, B-conflict, B-neutral or their reverse. Conflict adds 60 ms in A. B adds 20 ms to both baselines. Jitter is independent per cell. Sign flips assume independent symmetric contrasts under a zero null. Order bias can invalidate that assumption.',
    ['participant','cost_A_ms','cost_B_ms','interaction_ms','AN','AC','BN','BC','reverse'],p=>{
      const rand=random(p.seed);
      const rows=series(p.size,i=>{
        const reverse=p.balanced*(i%2),baseline=480+Math.floor(rand()*121);
        const cell=(offset,index)=>baseline+offset+(reverse?3-index:index)*p.fatigue+Math.floor(rand()*(2*p.noise+1))-p.noise;
        const a=cell(0,0),b=cell(60,1),c=cell(20,3),d=cell(80+p.effect,2);
        return [i+1,b-a,d-c,d-c-b+a,a,b,c,d,reverse];
      });
      const diff=rows.map(r=>r[3]);
      return {rows,delta:mean(diff),prob:signs(diff),a:mean(rows.map(r=>r[1])),b:mean(rows.map(r=>r[2]))};
    },r=>'Costs A '+fmt(r.a)+' ms · B '+fmt(r.b)+' ms · interaction '+fmt(r.delta)+' ms · two-sided sign-flip p '+r.prob.toPrecision(3),
    r=>plot([[0,mean(r.rows.map(x=>x[4])),mean(r.rows.map(x=>x[6]))],[1,mean(r.rows.map(x=>x[5])),mean(r.rows.map(x=>x[7]))]],'0 neutral → 1 conflict',['Context A · ms','Context B · ms'])+'<p>Compare slopes. The intercepts include participant baselines and time in the sequence.</p>');
  const sigmoid=t=>1/(1+Math.exp(-t));
  function forward(x,w,v,target){
    const h=sigmoid(w*x),y=sigmoid(v*h),d=(y-target)*y*(1-y);
    return {h,y,loss:(y-target)**2/2,dv:d*h,dw:d*v*h*(1-h)*x};
  }
  lab('chain','Trace a gradient','Computer science & AI','deep',{
    x:['Input x',-3,3,.25,1],w:['Hidden weight w',-4,4,.25,0],v:['Output weight v',-4,4,.25,2],target:['Target',0,1,1,1],step:['Learning rate',0,4,.1,1],epsilon:['Finite difference radius',.001,.101,.01,.001]},
    'One scalar feature, sigmoid hidden and output units, no biases. Simultaneous descent on half squared error for one repeated example. Finite differences probe the initial hidden weight. A low loss on one item says little about transfer.',
    ['update','hidden','prediction','loss','w','v','dL_dw','dL_dv'],({x,w,v,target,step,epsilon})=>{
      const loss=a=>forward(x,a,v,target).loss;
      const check=(loss(w+epsilon)-loss(w-epsilon))/(2*epsilon);
      return {check,rows:series(51,i=>{
        const r=forward(x,w,v,target),row=[i,r.h,r.y,r.loss,w,v,r.dw,r.dv];
        w-=step*r.dw;v-=step*r.dv;return row;
      })};
    },r=>'Initial ∂L/∂w '+r.rows[0][6].toFixed(7)+' · numerical '+r.check.toFixed(7)+' · final loss '+fmt(r.rows.at(-1)[3]),
    (r,p)=>plot(r.rows,'Simultaneous updates',['Hidden activity','Prediction'])+'<p>At update zero, x = '+p.x+' → hidden '+fmt(r.rows[0][1])+' → prediction '+fmt(r.rows[0][2])+'. The loss gradient travels in the reverse direction.</p>');
  const bits=(mask,n)=>series(n,i=>series(n,j=>(mask>>(n*i+j))&1));
  function truth(a){
    const local=a.every(row=>row.some(Boolean)),shared=a[0].some((_,j)=>a.every(row=>row[j]));
    return [Number(local),Number(shared)];
  }
  lab('witness','Which witness counts?','Philosophy','quantifiers',{
    mask:['Relation number · binary encoding',0,511,1,273],size:['People and candidate regions',2,3,1,3]},
    'Each cell is one stipulated relation between a person and a region. Bits run left to right, starting at the low bit, then top to bottom. For size two only the lowest four bits count. A finite countermodel can refute general validity. A bounded search alone cannot establish it.',
    ['relation','each_has_one','one_serves_all','counterexample'],p=>{
      const rows=series(2**(p.size**2),i=>{const [a,b]=truth(bits(i,p.size));return [i,a,b,a*(1-b)];});
      return {rows,selected:rows[p.mask%rows.length],matrix:bits(p.mask,p.size)};
    },r=>'Each has a region · '+(r.selected[1]?'yes':'no')+' | shared region · '+(r.selected[2]?'yes':'no')+' | countermodels '+r.rows.filter(a=>a[3]).length+' of '+r.rows.length,
    r=>'<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Person to region relation. See the matrix below." viewBox="0 0 410 205">'+
      r.matrix.map((row,i)=>row.map((v,j)=>v?'<path d="M105 '+(36+i*63)+'L305 '+(36+j*63)+'" stroke="#8ceada" stroke-width="3"/>':'').join('')).join('')+
      r.matrix.map((_,i)=>'<g fill="#f1efff" font-size="18"><text x="12" y="'+(42+i*63)+'">Person '+(i+1)+'</text><text x="318" y="'+(42+i*63)+'">Area '+(i+1)+'</text></g>').join('')+'</svg>'+
      Retention.table(['person',...r.matrix.map((_,j)=>'area '+(j+1))],r.matrix.map((row,i)=>[i+1,...row]))+'<p>1 means related. Change one edge by adding or subtracting the power of two for that cell.</p>');
  // Artificial novel stems. Labels are generated by a stated classroom convention.
  const stems=['dap','teg','nɪs','fɪk','pɑm','vɛʃ','bæt','nɔd','dʌz','gɛp','lum','pɪtʃ'];
  const classes=['s','z','ɪz'];
  const label=s=>/[szʃʒ]$/.test(s)?2:/[ptkfθ]$/.test(s)?0:1;
  lab('plural','A test on unfamiliar stems','Linguistics','allomorph',{
    train:['Training types in displayed order',3,9,1,6],seen:['Repeat each known type in evaluation',0,5,1,0],override:['Last item uses exceptional zero plural · 1 yes',0,1,1,0],priority:['Test sibilance first · 1 yes',0,1,1,1]},
    'Synthetic IPA-like transcriptions. Training labels are supplied. Memorization defaults to [z] on unseen types. The feature rule is hand-specified. Testing voicelessness first misclassifies voiceless sibilants. Code 0 = [s], 1 = [z], 2 = [ɪz], 3 = zero.',
    ['type','label','lookup','rule','tested_copies'],p=>{
      const rows=stems.map((s,i)=>{
        const gold=p.override&&i===11?3:label(s);
        const rule=!p.priority&&/[sʃ]$/.test(s)?0:label(s);
        return [i+1,gold,i<p.train?gold:1,rule,i<p.train?p.seen:1];
      });
      const score=(j,f)=>rows.reduce((s,r)=>s+f(r)*Number(r[j]===r[1]),0)/rows.reduce((s,r)=>s+f(r),0);
      return {rows,scores:[2,3].map(k=>[score(k,r=>r[4]),score(k,r=>Number(r[0]>p.train))])};
    },r=>'Lookup and rule · evaluation accuracy '+r.scores.map(a=>fmt(a[0])).join(' / ')+' · new types only '+r.scores.map(a=>fmt(a[1])).join(' / '),
    (r,p)=>plot([[0,...r.scores.map(a=>a[0])],[1,...r.scores.map(a=>a[1])]],'0 mixed → 1 new types',['Lookup accuracy','Rule accuracy'])+
      Retention.table(['Stem','Split','Observed','Lookup','Rule'],r.rows.map(([i,...a])=>[stems[i-1],i<=p.train?'Train':'New',...a.slice(0,3).map(v=>classes[v]??'∅')])));
  lab('bottleneck','When a convention disappears','Anthropology','drifttext',{
    n:['New learners per generation',4,80,4,12],prior:['Initial source share A · %',0,100,5,50],rounds:['Generations',5,60,5,20],copies:['Independent histories',20,400,20,100],seed},
    'Unbiased transmission with replacement. Every learner copies a fresh draw from the previous generation. The initial share is a source probability. No innovation, preference, network ties or migration. The graph shows disagreement for two draws with replacement.',
    ['generation','mean_disagreement','theory','mean_A','first_A','fixed_fraction'],({n,prior,rounds,copies,seed})=>{
      const rng=random(seed),p=prior/100;
      let paths=series(copies,()=>p);
      return {rows:series(rounds+1,t=>{
        if(t)paths=paths.map(q=>{let k=0;for(let i=0;i<n;i++)if(rng()<q)k++;return k/n;});
        return [t,mean(paths.map(q=>2*q*(1-q))),2*p*(1-p)*(1-1/n)**t,mean(paths),paths[0],mean(paths.map(q=>Number(q===0||q===1)))];
      })};
    },r=>'Last mean A '+fmt(r.rows.at(-1)[3])+' · first history A '+fmt(r.rows.at(-1)[4])+' · fraction fixed at either extreme '+fmt(r.rows.at(-1)[5]),
    r=>plot(r.rows,'Generation',['Mean disagreement','Exact expectation'])+plot(r.rows.map(a=>[a[0],a[4],a[3]]),'Generation',['One history · A','Mean A']));
  globalThis.ResearchModels={rate,signs,forward,bits,truth,label};
})();
