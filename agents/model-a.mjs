// Reference paths for the ten original experiments used by quantitative seminars.
import assert from 'node:assert/strict';
import '../game/study/seminars-a.js';
for(const file of ['models','iris','program','terms','code','search','retention','memory','recall','assessment','sources','foundation-labs','projects','foundations','introduction','neuroscience','language','philosophy','culture','psychology','intelligence','practicum','instruments','college','implementations','quantitative','computational','inference','collective','standards','research-sources','research-models','research-code','path-models','pathways','decoding','causes','origins','workshops','ethics','depth','degree','exam-forms','core','campus','bench']) await import('../game/study/'+file+'.js');

const {labs,defaults}=StudyModels;
const applications={
  detect:['rates','criterion','sampling','bayes'],iris:['learning'],crowd:['inquiry'],
  channel:['partition','inverse','surprise','mutual'],strata:['mixture','standardize','assignment'],
  diffusion:['paired','drift','bounds','censoring','identify'],
  holdcurve:['reconstruct'],resample:['resampling'],fork:['backdoor','collide'],relay:['preempt']
};
const ids=Object.values(Seminars).flatMap(course=>course.sections.map(s=>s.unit));
assert.deepEqual(Object.values(applications).flat().sort(),ids.sort());
const run=(id,p)=>labs[id].run({...defaults(id),...p});
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const sum=a=>a.reduce((x,y)=>x+y,0);
const mean=a=>sum(a)/a.length;
function close(x,y,tol=1e-10) {
  assert.ok(Number.isFinite(x)&&Math.abs(x-y)<=tol,x+' differs from '+y);
}
for(const [lab,units] of Object.entries(applications)) {
  for(const id of units) {
    const u=Degree.unit(id);
    assert.equal(u.lab,lab);
    assert(Campus.visit(u).has(id));
  }
  const model=labs[lab];
  if(model.figure) {
    const config=defaults(lab), output=model.run(config);
    const rendered=model.figure(config,output);
    assert.match(rendered,/aria-label=/);
    assert(!/NaN|undefined|Infinity/.test(rendered));
  }
}

// Independent integration rather than the model's rational approximation.
function cdf(t) {
  const h=t/5000;
  return .5+h*sum(seq(5000,i=>Math.exp(-.5*((i+.5)*h)**2)))/Math.sqrt(2*Math.PI);
}
for(const cut of [-2,0,1,2,4])for(const signal of [.1,1.5,3]) {
  const d=run('detect',{signal,cut,n:100});
  const H=cdf(signal-cut),F=cdf(-cut);
  close(d.h,H,2e-7);
  close(d.f,F,2e-7);
  for(const cls of [0,1]) {
    const scores=d.rows.filter(([y])=>y===cls).map(row=>row[1]);
    const yes=scores.filter(v=>v>=cut).length;
    assert.equal(scores.length,100);
    close(yes/100,cls?d.H:d.F);
    const interval=cls?d.hitCI:d.falseCI;
    for(const p of interval)close((yes-100*p)**2,1.95996398454**2*100*p*(1-p),1e-6);
  }
  const shift=run('detect',{signal,cut,n:100,prior:2,cost:5});
  assert.deepEqual(shift.rows,d.rows);
  close(shift.risk,.1*(1-H)+.98*F,3e-7);
  close(shift.ppv,2*d.h/(2*d.h+98*d.f));
  close(Math.log(98/10),shift.optimal*signal-signal**2/2);
}
const repeated=StudyModels.repeatHits(defaults('detect'));
assert.equal(repeated.draws.length,200);
assert.equal(repeated.coverage,repeated.draws.filter(x=>x.lo<=repeated.truth&&x.hi>=repeated.truth).length);
const partitioned=[];
for(let fold=0;fold<5;fold++) {
  const fit=run('iris',{fold,cut:5});
  partitioned.push(...fit.rows.map(row=>row[1]));
  assert.equal(fit.rows.length,20);
  for(const y of [0,1]) {
    const all=IrisLengths.slice(y*50,(y+1)*50).filter(x=>x>=5).length;
    const test=fit.rows.filter(([a,x])=>a===y&&x>=5).length;
    const field=y?'hits':'falseAlarms';
    assert.equal(fit[field],test);
    assert.equal(fit.train[field]+test,all);
  }
}
assert.deepEqual(partitioned.sort(),[...IrisLengths].sort());
for(let weight=0;weight<=100;weight+=5) {
  const c=run('crowd',{weight});
  close(c.after.mean,c.before.mean);
  close(c.after.error,c.before.error);
  close(c.after.spread**2,(1-weight/100)**2*c.before.spread**2);
}

// Generate a joint table of 400 signal states and flip outcomes. The ratio
// in each supported cell provides a reference independent of H(out)-H(flip).
for(let a=0;a<=20;a++)for(let e=0;e<=20;e++) {
  const weights=[[a*(20-e),a*e],[(20-a)*e,(20-a)*(20-e)]];
  const [fraction,input,information,output]=run('channel',{prior:a*5,flip:e*5}).point;
  close(fraction,5*a);close(output,(weights[0][0]+weights[1][0])/400);
  const fromTable=f=>sum(weights.flatMap((r,i)=>r.map((x,j)=>x?x/400*Math.log2(f(x,sum(r),weights[0][j]+weights[1][j])):0)));
  close(input,fromTable((x,r)=>400/r));
  close(information,fromTable((x,r,c)=>400*x/(r*c)));
}
for(let a=0;a<=100;a+=5)for(let b=0;b<=100;b+=5)for(const gain of [-10,0,15]) {
  const [,raw,standardized,trained,control]=run('strata',{a,b,low:10,high:85,gain}).point;
  const group=s=>mean(seq(20,i=>5*i<s?85:10));
  close(trained,group(a)+gain);
  close(control,group(b));
  close(standardized,gain);
  close(raw,gain+.75*(a-b));
}

// Entire noiseless grid. A duration in ticks is a ratio of integers. The
// older floating accumulation is reproduced only for inspecting old records.
const regression=[];
for(let v=-20;v<=20;v++)for(let b=2;b<=20;b++) {
  const p={...defaults('diffusion'),n:20,drift:v/10,bound:b/10,noise:0};
  const exact=run('diffusion',p),old=labs.diffusion.legacyRun(p);
  const cross=v?Math.ceil(b*100/Math.abs(v)):Infinity;
  const t=Math.min(cross,300)/100,sign=cross<=300?Math.sign(v):0;
  close(exact.rt,t);close(exact.timeout,sign?0:20);
  close(exact.upper,Number(sign===1));
  for(const [,choice,time] of exact.trials){assert.equal(choice,sign);close(time,t);}
  close(exact.rows.at(-1)[1],v*t/10);
  if(Math.abs(exact.rt-old.rt)>1e-10||exact.timeout!==old.timeout)
    regression.push([v,b,old.timeout]);
}
assert.equal(regression.length,30);
assert.deepEqual(regression.filter(r=>r[2]),[[-5,15,20],[5,15,20]]);
assert.throws(()=>labs.diffusion.legacyRun({...defaults('diffusion'),noise:-1}),RangeError);
for(const seed of [1,37,999]) {
  const p={...defaults('diffusion'),drift:.5,noise:.5,bound:.5,seed};
  const d=run('diffusion',p);
  assert.deepEqual(labs.diffusion.legacyRun(p),d);
  assert.deepEqual(d.trials,run('diffusion',{drift:1,noise:1,bound:1,seed}).trials);
  for(const [,x] of d.rows.slice(0,-1))assert.ok(Math.abs(x)<p.bound);
  const [,choice,time]=d.trials[0];
  const [last,x]=d.rows.at(-1);
  close(time,last);assert.equal(choice,Math.abs(x)>=p.bound?Math.sign(x):0);
  close(d.upper,d.trials.filter(row=>row[1]===1).length/d.trials.length);
  close(d.rt,mean(d.trials.map(row=>row[2])));
  for(const n of [40,400]) {
    const paired=DecisionBench.analyze({...p,n},{...p,n,bound:1.5},'time');
    const diffs=paired.rows.map(([,a,t,b,s])=>s-t);
    // Pairwise variance identity for the standard error of a mean.
    const squares=sum(diffs.map(x=>sum(diffs.map(y=>(x-y)**2))));
    close(paired.se,Math.sqrt(squares/(2*n*n*(n-1))));
    close(paired.delta,mean(diffs));
  }
}

// Minimize the training SSE over the same discrete shapes by direct
// residual calculation after finding amplitude via derivative bisection.
for(const series of [0,1])for(const family of [0,1])for(let hold=1;hold<=7;hold++) {
  const r=run('holdcurve',{series,family,hold});
  const train=r.rows.filter(row=>!row[4]);
  assert.equal(train.length,6);
  assert.equal(r.rows[hold-1][4],1);
  let best=Infinity;
  for(let j=1;j<=400;j++) {
    const f=train.map(([,,,t])=>family?(1+t)**(-j/200):Math.exp(-t*10**(j/80-5)));
    let lo=0,hi=1;
    for(let i=0;i<35;i++) {
      const a=(lo+hi)/2;
      if(sum(f.map((x,k)=>x*(a*x-train[k][1])))>0)hi=a;
      else lo=a;
    }
    best=Math.min(best,sum(f.map((x,k)=>(lo*x-train[k][1])**2)));
  }
  close(best,r.fit.sse);
  close(r.fit.test,Math.abs(r.rows[hold-1][5]));
}
for(const last of [-10,4,20])for(const copies of [1,5])for(const naive of [0,1]) {
  const r=run('resample',{last,copies,naive});
  close(r.seen,(8+last)/8);
  const means=r.rows.map(row=>row[1]).sort((a,b)=>a-b);
  close(r.ci[0],.025*means[24]+.975*means[25]);
  close(r.ci[1],.975*means[974]+.025*means[975]);
  if(!naive)assert.deepEqual(r.rows,run('resample',{last,copies:1}).rows);
}
for(let strength=50;strength<=95;strength+=5)for(let effect=-10;effect<=10;effect++) {
  const q=strength/100,t=effect/100;
  const fork=run('fork',{graph:0,strength,effect});
  close(fork.adjusted,t);close(fork.raw,t+.5*(2*q-1));
  const collider=run('fork',{graph:1,strength,effect});
  close(collider.raw,t);
  const baseline=q=>.4*q/(.4*q+.6*(1-q));
  close(collider.adjusted,.4+t-(baseline(q)+baseline(1-q))/2);
}
for(const early of [0,1])for(const late of [0,1])for(const gate of [0,1])for(const deadline of [1,2]) {
  const r=run('relay',{early,late,gate,deadline});
  for(const [,a,b,first,second,answer] of r.rows) {
    close(first,a);
    close(second,b*(1-gate*a));
    close(answer,Number(Boolean(a||b*(deadline-1))));
  }
  assert.equal(r.depends,Boolean(early&&(!late||deadline===1)));
}
console.log('23 unit mappings and 10 lab models checked. All 779 noiseless diffusion settings passed, including 30 historical discrepancies.');
