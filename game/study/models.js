// Pure, deterministic models. All counts refer to distinct simulated observations.
(() => {
  function random(seed) {
    let state = seed >>> 0;
    return () => ((state = (Math.imul(1664525, state) + 1013904223) >>> 0) + .5) / 4294967296;
  }
  // Standard normal CDF using the A&S 26.2.17 approximation.
  function phi(x) {
    const a=Math.abs(x), t=1/(1+.2316419*a);
    const tail=Math.exp(-a*a/2)/Math.sqrt(2*Math.PI)*t*
      (.319381530+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));
    return x===0 ? .5 : x>0 ? 1-tail : tail;
  }
  function quantile(p) {
    if (!(p>0 && p<1)) throw RangeError('Quantiles require an interior probability');
    let lo=-9, hi=9;
    for(let i=0;i<48;i++) {
      const m=(lo+hi)/2;
      if(phi(m)<p) lo=m; else hi=m;
    }
    return (lo+hi)/2;
  }
  function wilson(k,n) {
    if(!Number.isInteger(n)||!Number.isInteger(k)||n<1||k<0||k>n) throw RangeError('Invalid counts');
    const z=1.95996398454, p=k/n, scale=1+z*z/n;
    const center=(p+z*z/(2*n))/scale, half=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/scale;
    return [Math.max(0,center-half),Math.min(1,center+half)];
  }
  function confusion(rows,cut) {
    let pos=0,hits=0,falseAlarms=0;
    for(const [signal,value] of rows) {
      if(signal) {pos++; if(value>=cut) hits++;}
      else if(value>=cut) falseAlarms++;
    }
    const neg=rows.length-pos;
    if(!pos||!neg) throw RangeError('Include both signal and noise trials');
    const H=hits/pos, F=falseAlarms/neg;
    const d=quantile((hits+.5)/(pos+1))-quantile((falseAlarms+.5)/(neg+1));
    return {pos,neg,hits,falseAlarms,H,F,d,hitCI:wilson(hits,pos),falseCI:wilson(falseAlarms,neg)};
  }
  const posterior=(prior,hit,falseAlarm)=>prior*hit/(prior*hit+(1-prior)*falseAlarm);
  function detect({seed,n,signal,cut,prior,cost}) {
    const rng=random(seed), rows=[];
    const draw=()=>Math.sqrt(-2*Math.log(rng()))*Math.cos(2*Math.PI*rng());
    for(let i=0;i<n;i++) rows.push([0,draw()],[1,draw()+signal]);
    const h=phi(signal-cut), f=phi(-cut), base=prior/100;
    return {rows, ...confusion(rows,cut),h,f,ppv:posterior(base,h,f),
      risk:base*(1-h)*cost+(1-base)*f,optimal:signal/2+Math.log((1-base)/(base*cost))/signal};
  }
  // Independent pseudo-random Bernoulli experiments at the model hit probability.
  function repeatHits({signal,cut,n,seed}) {
    const truth=phi(signal-cut), rng=random(seed ^ 0x51f21c47);
    const draws=Array.from({length:200},()=>{
      let hits=0;
      for(let i=0;i<n;i++) hits+=Number(rng()<truth);
      const [lo,hi]=wilson(hits,n);
      return {hits,lo,hi,covered:lo<=truth&&hi>=truth};
    });
    return {truth,draws,coverage:draws.filter(x=>x.covered).length};
  }
  function pulses({gap,tau,amp}) {
    let v=0;
    const spikes=[];
    const trace=Array.from({length:31},(_,t)=>{
      v=v*Math.exp(-1/tau)+((t===3||t===3+gap)?amp:0);
      const sample=v;
      if(v>=1) {spikes.push(t);v=0;}
      return sample;
    });
    return {trace,spikes};
  }
  function crowd({seed,weight,bias}) {
    const rng=random(seed);
    const start=Array.from({length:15},()=>40+bias+20*rng());
    const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
    const summary=a=>({mean:mean(a),spread:Math.sqrt(mean(a.map(x=>(x-mean(a))**2))),error:Math.abs(mean(a)-50)});
    const end=start.map(x=>x+(mean(start)-x)*weight/100);
    return {start,end,before:summary(start),after:summary(end)};
  }
  function iris({cut,fold}) {
    const rows=IrisLengths.flatMap((x,i)=>i%5===fold?[[Number(i>=50),x]]:[]);
    const train=IrisLengths.flatMap((x,i)=>i%5!==fold?[[Number(i>=50),x]]:[]);
    return {rows,...confusion(rows,cut),train:confusion(train,cut)};
  }
  const labs={
    detect:{title:'Signal in noise',pillar:'Cognitive psychology',ref:'heeger',
      controls:{signal:['Separation d′',.1,3,.1,1.5],cut:['Decision threshold k',-2,4,.1,1],n:['Trials per group',10,500,10,50],prior:['Target prevalence (%)',1,99,1,20],cost:['Miss cost / false alarm cost',1,20,1,1],seed:['Sample seed',1,999,1,17]},
      run:detect,limit:'Equal-variance Gaussian observer. The sample is balanced by design. Prevalence and costs affect the population calculation only. Holding the seed fixed pairs observations across settings.'},
    pulses:{title:'A leaky neuron',pillar:'Cognitive neuroscience',ref:'neuron',
      controls:{gap:['Pulse gap (ms)',1,20,1,5],tau:['Decay time τ (ms)',1,30,1,10],amp:['Pulse amplitude',.1,1.2,.05,.65]},
      run:pulses,limit:'Between pulses voltage decays by exp(−1/τ) each millisecond. At 1 the model records a spike and resets to zero. No refractory period, ion channels or fitted biology.'},
    iris:{title:'Classify an unseen flower',pillar:'Computer science & AI',ref:'iris',
      controls:{cut:['Petal length cutoff (cm)',3,7,.1,5],fold:['Test fold',0,4,1,0]},run:iris,
      limit:'Empirical UCI Iris measurements. Predict virginica at or above the cutoff. Every fifth row in each species is held out, offset by fold. Repeated tuning on a test fold contaminates it. Flower data do not measure cognition.'},
    word:{title:'Which meaning wins?',pillar:'Linguistics',ref:'tan',
      controls:{prior:['Prior river sense (%)',1,99,1,30],river:['Cue given river (%)',1,99,1,80],money:['Cue given finance (%)',1,99,1,20]},
      run:p=>({probability:posterior(p.prior/100,p.river/100,p.money/100)}),
      limit:'“Bank” has two senses in this invented lexicon. Update on the cue “near water” using Bayes’ rule. A posterior over senses does not model gaze or prove a processing sequence.'},
    rival:{title:'Two rules, one observation',pillar:'Philosophy',ref:'sep',
      controls:{sign:['Sign points to door',1,5,1,3],goal:['Goal moves to door',1,5,1,3]},
      run:p=>({agree:p.sign===p.goal}),limit:'One agent follows signs. The other knows the current goal. Hold the sign fixed and move the goal. Agreement leaves the rules underdetermined. A distinguishing case rules out a deterministic rule only under these assumptions.'},
    crowd:{title:'The cost of consensus',pillar:'Anthropology, society & culture',ref:'crowd',
      controls:{weight:['Weight on group mean (%)',0,100,5,40],bias:['Shared offset',-10,10,1,3],seed:['Community seed',1,999,1,11]},run:crowd,
      limit:'Fifteen invented estimates of 50. Each person moves the same fraction toward the original mean. This preserves that mean by construction. Question who can speak, which categories are shared and whether averaging makes sense in a particular community.'}
  };
  function defaults(id) {return Object.fromEntries(Object.entries(labs[id].controls).map(([key,v])=>[key,v[4]]));}
  function parseCSV(raw) {
    const lines=raw.trim().split(/\r?\n/);
    if(lines.shift()?.trim()!=='signal,score'||lines.length>10000) throw Error('Expected signal,score and at most 10,000 rows.');
    const rows=lines.map((line,i)=>{
      const [s,x,...extra]=line.split(',').map(v=>v.trim());
      if(!/^[01]$/.test(s)||!x||!Number.isFinite(+x)||Math.abs(+x)>1e6||extra.length) throw Error('Check row '+(i+2));
      return [+s,+x];
    });
    confusion(rows,0);
    return rows;
  }
  globalThis.StudyModels={repeatHits,labs,defaults,detect,phi,quantile,wilson,confusion,posterior,parseCSV,random};
})();
