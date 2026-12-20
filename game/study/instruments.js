// All trajectories are synthetic. Model functions are shared by the reader and independent lab.
(() => {
  const {labs,random}=StudyModels;
  const round=x=>+x.toFixed(4);
  const series=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  function plot(rows,xname,names) {
    const ys=rows.flatMap(r=>r.slice(1,3)),lo=Math.min(0,...ys),hi=Math.max(0.001,...ys);
    const start=rows[0][0],end=rows.at(-1)[0],X=v=>64+350*(v-start)/(end-start||1),Y=v=>177-139*(v-lo)/(hi-lo);
    const label=(x,y,t,color='#e3e1f5')=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="14" text-anchor="middle">'+t+'</text>';
    const body=[hi,(hi+lo)/2,lo].map(v=>label(30,Y(v)+4,+v.toPrecision(3))+'<path stroke="#484867" d="M61 '+Y(v)+'h357"/>').join('');
    return '<svg viewBox="0 0 448 224" role="img" xmlns="http://www.w3.org/2000/svg" aria-label="'+names.join(' versus ')+' by '+xname+'"><rect width="448" height="224" rx="15" fill="#111327"/>'+body+
      names.map((name,j)=>{
        const col=['#87eddb','#ffbd86'][j];
        return label(115+211*j,21,(j?'┄ ':'━ ')+name,col)+'<polyline fill="none" stroke="'+col+'" stroke-width="3" stroke-dasharray="'+(j?'5 4':'none')+'" points="'+rows.map(r=>X(r[0])+','+Y(r[j+1])).join(' ')+'"/>';
      }).join('')+label(65,205,round(start))+label(237,205,xname)+label(411,205,round(end))+'</svg>';
  }
  function register(id,title,pillar,ref,controls,limit,headers,fn,labels,describe,extra,legacy) {
    function checked(p,compute) {
      for(const [k,[,min,max,step]] of Object.entries(controls)) {
        const v=p[k],i=(v-min)/step;
        if(!Number.isFinite(v)||v<min||v>max||Math.abs(Math.round(i)-i)>1e-6) throw RangeError(k);
      }
      const r=compute(p);
      if(!r.rows.every(a=>a.every(Number.isFinite))) throw RangeError('Unstable trajectory');
      return r;
    }
    labs[id]={title,pillar,ref,controls,limit,run:p=>checked(p,fn),summary:describe,csv:headers.join(','),plot:true,
      figure:(p,r)=>(extra?extra(r,p):'')+plot(r.rows,headers[0],labels)+'<details><summary>Read values and units</summary>'+Retention.table(headers,r.rows)+'</details>'};
    if(legacy) labs[id].legacyRun=p=>checked(p,legacy);
  }
  register('curve','Reading a changing rate','Calculus','calculus',{
    a:['Initial rate · events/s',2,20,1,10],b:['Acceleration term · events/s³',0,4,.25,1],t:['Tangent time · s',0,4,.25,2],h:['Forward step · s',.05,1,.05,.5]},
    'Illustrative rate r(t) = a + bt². The tangent is a local prediction and can turn negative. Cumulative expected count integrates the curve from zero.',
    ['seconds','rate_per_s','tangent_per_s','expected_count'],({a,b,t,h})=>{
      const f=x=>a+b*x*x,d=2*b*t;
      return {d,secant:(f(t+h)-f(t))/h,total:a*t+b*t**3/3,rows:series(81,i=>[i/20,f(i/20),f(t)+d*(i/20-t),a*i/20+b*(i/20)**3/3])};
    },['Rate','Tangent'],r=>'Derivative '+round(r.d)+' vs forward slope '+round(r.secant)+' events/s² · expected count to tangent time '+round(r.total));
  const entropy=p=>[p,1-p].reduce((s,x)=>x?s-x*Math.log2(x):s,0);
  const pct=(label,d)=>[label+' · %',0,100,5,d];
  register('channel','A noisy binary channel','Information theory','information',{prior:pct('Input A',25),flip:pct('Symmetric flip',10)},
    'Independent flips with probability e. Output A has probability q = e + p(1 − 2e). The information shared is H(q) − H(e) bits per use. Curves sweep the input share at the chosen flip rate.',
    ['input_percent','input_bits','shared_bits','output_A'],({prior,flip})=>{
      const e=flip/100,rows=series(21,i=>{const p=i/20,q=(flip*20+i*(100-2*flip))/2000;return [i*5,entropy(p),entropy(q)-entropy(e),q];});
      return {rows,point:rows[prior/5]};
    },['Input uncertainty','Mutual information'],r=>'Selected input '+r.point[0]+'% · output A '+round(r.point[3])+' · shared '+round(r.point[2])+' bits');
  register('projection','A two-input linear learner','Linear algebra & AI','linear',{
    x:['Feature x',-3,3,.5,2],y:['Feature y',-3,3,.5,1],a:['Initial weight A',-2,2,.5,1],b:['Initial weight B',-2,2,.5,0],
    target:['Target response',-5,5,1,4],eta:['Learning rate',0,.12,.01,.1]},
    'Fit one example by gradient descent on half squared error. Inputs and weights are dimensionless. Both traces show pre-update values. A fit cannot establish generalization.',
    ['iteration','prediction','target','loss','w1','w2','gradient1','gradient2'],({x,y,a,b,target,eta})=>({rows:series(21,i=>{
      const z=x*a+y*b,d=z-target,r=[i,z,target,d*d/2,a,b,d*x,d*y];a-=eta*d*x;b-=eta*d*y;return r;
    })}),['Prediction','Target'],r=>'Initial loss '+round(r.rows[0][3])+' · final loss '+round(r.rows.at(-1)[3])+' · weights '+r.rows.at(-1).slice(4,6).map(round).join(', '));
  register('solver','Passive membrane solver','Computational neuroscience','passive',{
    tau:['Time constant · ms',2,20,1,5],h:['Step size · ms',1,5,1,2],base:['Start · mV',-90,-50,5,-70],drive:['Steady voltage · mV',-80,-30,5,-50]},
    'Passive, constant current. Euler uses V ← V + h(S − V)/τ. Compare with the analytical solution. For h ≥ 2τ the numerical deviation fails to decay even though the physical model is stable. No spike generator.',
    ['ms','Euler_mV','exact_mV','absolute_error_mV'],({tau,h,base,drive})=>{
      let v=base;
      return {rows:series(1+Math.floor(40/h),i=>{
        const exact=drive+(base-drive)*Math.exp(-i*h/tau),r=[i*h,v,exact,Math.abs(v-exact)];
        v+=h*(drive-v)/tau;return r;
      })};
    },['Euler · mV','Exact · mV'],r=>'Peak absolute error '+round(Math.max(...r.rows.map(t=>t[3])))+' mV');
  register('association','Growth and competition','Computational neuroscience','hebbian',{
    a:['Input A',0,1,.1,.8],b:['Input B',0,1,.1,.3],rate:['Learning rate',0,.2,.01,.1],initial:['Initial A weight',0,1,.1,.5]},
    'One repeated input, two linear units initially identical with second weight .5. Pure Hebb adds ηzx. Oja adds ηz(x − zw). Here x and w are vectors and z = w·x. No biological time scale.',
    ['trial','Hebb_norm','Oja_norm','Hebb_response','Oja_response','Oja_w1','Oja_w2'],({a,b,rate,initial})=>{
      let h=[initial,.5],o=h.slice();
      const x=[a,b],dot=w=>w[0]*a+w[1]*b;
      return {rows:series(31,i=>{
        const z=dot(h),v=dot(o),r=[i,Math.hypot(...h),Math.hypot(...o),z,v,...o];
        h=h.map((w,j)=>w+rate*z*x[j]);o=o.map((w,j)=>w+rate*v*(x[j]-v*w));return r;
      })};
    },['Hebb length','Oja length'],r=>'Final weight lengths '+r.rows.at(-1).slice(1,3).map(round).join(' vs '));
  const mean=xs=>xs.reduce((a,b)=>a+b,0)/xs.length;
  const variance=xs=>{const m=mean(xs);return xs.reduce((s,x)=>s+(x-m)**2,0)/(xs.length-1);};
  function diffusion({drift,bound,noise,n,seed},legacy=false) {
    const uniform=random(seed),trials=[],dt=.01;
    // A noiseless step is an integer number of thousandths of evidence.
    // Repeated addition used to miss exact crossings, even at the deadline.
    // Keep drawing innovations on every tick for paired trials and legacy replay.
    const exact=noise===0&&!legacy;
    const step=Math.round(10*drift),threshold=exact?Math.round(10*bound)/10:bound;
    let rows=[];
    for(let i=0;i<n;i++) {
      let x=0,choice=0,t=0;
      if(i===0) rows.push([0,0,0]);
      for(let j=1;j<=300;j++) {
        const z=Math.sqrt(-2*Math.log(uniform()))*Math.cos(2*Math.PI*uniform());
        if(!choice) {
          t=j*dt;
          if(exact)x=step*j/1000;
          else x+=drift*dt+noise*Math.sqrt(dt)*z;
          choice=x>=threshold?1:x<=-threshold?-1:0;
          if(!i) rows.push([t,x,drift*t]);
        }
      }
      trials.push([i+1,choice,t]);
    }
    return {rows,trials,upper:mean(trials.map(t=>+(t[1]===1))),timeout:trials.filter(t=>!t[1]).length,rt:mean(trials.map(t=>t[2]))};
  }
  register('diffusion','Evidence to a decision','Cognitive psychology','diffusionpaper',{
    drift:['Drift · units/s',-2,2,.1,.6],bound:['Boundary magnitude',.2,2,.1,1],noise:['Noise · units/√s',0,2,.1,1],n:['Trials',20,400,20,100],seed:['Seed',1,1000,1,42]},
    'Gaussian drift diffusion from zero, 10 ms steps, symmetric bounds, 3 s deadline. The first trial is shown with unbounded noiseless drift. Grid crossings bias latency upward. Timeouts count as 3 s and never as upper choices.',
    ['seconds','trial_one','free_drift'],diffusion,['First path','Free drift'],r=>'Upper by deadline '+round(r.upper)+' · mean capped time '+round(r.rt)+' s · '+r.timeout+' timeouts',undefined,p=>diffusion(p,true));
  register('strata','The composition of a sample','Causal inference','design',{
    a:pct('Experienced among trained',20),b:pct('Experienced among controls',80),low:['Novice control success · %',10,40,5,30],high:['Experienced control success · %',50,85,5,70],gain:['Training gain · points',-10,15,5,10]},
    'Imaginary binary responses. Both strata share an additive training gain. Solid sweeps the trained group mix with fixed controls. Dashed standardizes both groups to the same mix. Causal interpretation requires comparability within strata and support in both conditions.',
    ['experienced_percent','raw_points','standardized_points','trained_percent','control_percent'],({a,b,low,high,gain})=>{
      const f=x=>low+(high-low)*x/100;
      const rows=series(21,i=>[i*5,f(i*5)+gain-f(b),gain,f(i*5)+gain,f(b)]);
      return {rows,point:rows[a/5]};
    },['Raw difference','Standardized'],r=>'Selected mix '+r.point[0]+'% · raw '+round(r.point[1])+' vs adjusted '+r.point[2]+' points');
  register('walk','Influence on a ring','Social networks','networks',{
    size:['Communities',4,12,1,8],share:pct('Neighbor influence',60),start:pct('Initial local estimate',90),anchor:pct('Other estimates',10)},
    'A deterministic opinion model. Each node keeps 1 − s of its estimate and weights each neighbor by s/2 simultaneously. Indices wrap around. Links are stipulated, without individual data.',
    ['round','origin_percent','opposite_percent','mean_percent','range_points'],({size,share,start,anchor})=>{
      let a=series(size,i=>i?anchor:start);
      const s=share/100;
      const states=[],rows=series(21,t=>{
        states.push(a);
        const r=[t,a[0],a[Math.floor(size/2)],mean(a),Math.max(...a)-Math.min(...a)];
        a=a.map((v,i)=>(1-s)*v+s*(a[(i+1)%size]+a[(i+size-1)%size])/2);
        return r;
      });
      return {rows,states};
    },['Origin · %','Across ring · %'],r=>'Final mean '+round(r.rows.at(-1)[3])+'% · range '+round(r.rows.at(-1)[4])+' points',
    r=>'<div class="lattice" role="img" aria-label="Each row is one successive round. Brighter cells indicate higher estimates on a fixed zero to one hundred scale.">'+r.states.map((a,t)=>'<div>'+a.map((v,i)=>'<i title="Round '+t+', node '+i+', '+round(v)+'%" style="opacity:'+(.08+.0092*v)+'"></i>').join('')+'</div>').join('')+'</div>');
  // Unrank trees directly in the chart. Each split occupies leftCount × rightCount ranks.
  function tree(r,rank) {
    const n=r.rows.length,count=k=>r.rows[k-1][3];
    if(!Number.isInteger(rank)||rank<0||rank>=count(n))throw RangeError('Tree index');
    const width=416/n,Y=d=>18+24*d;
    let lines='',nodes='';
    function draw(len,start,depth,index) {
      const x=16+(start+len/2)*width,y=Y(depth);
      const symbol=len===1?'w':'S'+len;
      nodes+='<text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" font-size="13" fill="#f7f5ff">'+symbol+'</text>';
      if(len===1)return {x,y,brackets:'w'};
      for(let k=1;k<=Math.min(len-1,r.limit);k++){
        const m=count(len-k),block=count(k)*m;
        if(index>=block){index-=block;continue;}
        const a=draw(k,start,depth+1,Math.floor(index/m)),b=draw(len-k,start+k,depth+1,index%m);
        for(const child of [a,b])lines+='<path d="M'+x+' '+(y+7)+'L'+child.x+' '+(child.y-10)+'" stroke="#88dfd6"/>';
        return {x,y,brackets:'('+a.brackets+' '+b.brackets+')'};
      }
    }
    const root=draw(n,0,0,rank);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 '+(24*n+12)+'" role="img" aria-label="Binary parse '+(rank+1)+'">'+lines+nodes+'</svg><p class="formula">'+root.brackets+'</p>';
  }
  register('chart','A chart for binary trees','Computational linguistics','parsing',{
    words:['Number of tokens',2,10,1,5],limit:['Largest allowed left child · tokens',1,10,1,5]},
    'Construct a finite grammar with lexical rule S₁ → w and Sᵢ₊ⱼ → Sᵢ Sⱼ for i up to the chosen limit. One category per length. Count ordered trees for a fixed sequence of identical tokens. The plot uses log₂ counts.',
    ['tokens','restricted_bits','full_bits','restricted_count','full_count','split_checks'],({words,limit})=>{
      const a=[0,1],b=[0,1];
      for(let n=2;n<=words;n++) {
        a[n]=b[n]=0;
        for(let k=1;k<n;k++) {
          if(k<=limit)a[n]+=a[k]*a[n-k];
          b[n]+=b[k]*b[n-k];
        }
      }
      return {limit,rows:series(words,i=>[i+1,Math.log2(a[i+1]),Math.log2(b[i+1]),a[i+1],b[i+1],i*(i+1)*(i+2)/6])};
    },['Restricted · bits','Full · bits'],r=>'Root trees '+r.rows.at(-1)[3]+' of '+r.rows.at(-1)[4]+' · '+r.rows.at(-1)[5]+' full chart split checks',
    r=>'<label>Inspect a permitted parse · <output id="rank">1</output><input type="range" min="1" max="'+r.rows.at(-1)[3]+'" value="1" id="parse-index"></label><div id="parsed">'+tree(r,0)+'</div>');
  register('utility','Which action should win?','Philosophy of decision','rational',{
    p:pct('Chance of high payoff',50),high:['High payoff',2,100,2,64],safe:['Certain payoff',1,40,1,25],power:['Utility exponent',.25,2,.25,.5]},
    'Choose between a sure payoff and a lottery paying high or zero. Utility u(x) = x raised to the chosen exponent. Assumes stated probabilities and comparison by expected utility. A normative model, with no behavioral fit.',
    ['chance_percent','lottery_utility','certain_utility','expected_payoff'],({p,high,safe,power})=>{
      const rows=series(21,i=>[i*5,i*high**power/20,safe**power,i*high/20]);return {rows,point:rows[p/5]};
    },['Lottery','Certain'],r=>'At '+r.point[0]+'% · expected utilities '+r.point.slice(1,3).map(round).join(' vs '));
  globalThis.Instruments={tree,plot,entropy,mean,variance};
})();
