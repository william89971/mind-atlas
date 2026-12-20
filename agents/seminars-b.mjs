// Independent derivations for the five course projects and quantitative assessment keys.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import '../game/study/seminars-b.js';
import '../game/study/eeg-data.js';
import '../game/study/models.js';
import '../game/study/retention.js';

const handoff=JSON.parse(readFileSync(new URL('../docs/handoff/continuation.json',import.meta.url)));
const mean=xs=>xs.reduce((a,b)=>a+b,0)/xs.length;
function close(a,b,epsilon=1e-10) {
  assert.ok(Number.isFinite(a) && Math.abs(a-b)<=epsilon, a+' differs from '+b);
}
const units=new Map();
for(const key of ['neuro','psych','memory','neuralmath','origins']) {
  const c=Seminars[key];
  assert.deepEqual(c.sections.map(s=>s.unit),handoff.courses.find(x=>x.id===key).units);
  for(const section of c.sections) {
    assert(!units.has(section.unit));
    units.set(section.unit,section);
    for(const k of ['title','teach','worked','predict','investigate','check','repair','independent','solution','delayed','standard'])
      assert(section[k].trim(),section.unit+' / '+k);
    assert.notEqual(section.independent,section.delayed);
  }
}
assert.equal(units.size,21);
function printed(unit,field,...values) {
  const passage=units.get(unit)[field];
  for(const value of values)
    assert(passage.includes(String(value)),unit+' / '+field+' is missing '+value);
}

// Dimensional check in SI to avoid assuming undocumented scale factors.
const capacitance=80e-12/(.4e-3/1e-3), leak=80e-12/8e-3;
close(capacitance*1e12,200);
close(leak*1e9,10);
printed('ions','solution','200 pF','10 nS');
const gateSlope=(a,b,p)=>a*(1-p)-b*p;
const opening=.12, closing=opening*(1-.6)/.6;
close(gateSlope(opening,closing,.8),-.04);
close(gateSlope(.3,.1,.9)*.1,-.006);
close(8*.75*(50-(-20)),420);
printed('impulses','solution','−0.04');
function releases(p,q,threshold) {
  const pairs=[[0,0],[0,1],[1,0],[1,1]];
  const likelihood=([a,b])=>(a?p:1-p)*(b?p:1-p);
  const current=([a,b])=>(a+b)*q;
  return [pairs.reduce((a,t)=>a+likelihood(t)*current(t),0),
    160*pairs.filter(t=>current(t)<threshold).reduce((a,t)=>a+likelihood(t),0)];
}
assert.deepEqual(releases(.25,12,8),[6,90]);
assert.deepEqual(releases(.5,6,8),[6,120]);
assert.deepEqual(releases(.5,6,1),[6,40]);
printed('vesicles','check',90,120,40);
close((1-.5)**3,1/8);
close(3*.5*6,9);
for(const [direct,gain] of [[12,-3],[6,-2]]) close(direct+3*2*gain,-6);
printed('circuits','solution','−3','−2');
for(const [second,b] of [[8.02,2],[8.05,5]]) close((8-b)+1.01*b,second);
printed('localize','check','B = 2','B = 5');

// Independent 8–12 Hz energy via a time-domain lag kernel, not the UI's sine/cosine projection.
function power(samples) {
  const n=samples.length, m=mean(samples);
  const x=samples.map(v=>v-m);
  let energy=0;
  for(let lag=0;lag<n;lag++) {
    const product=x.reduce((sum,v,i)=>sum+v*x[(i+lag)%n],0);
    for(let f=8;f<=12;f++) energy+=2*product*Math.cos(2*Math.PI*lag*f/n);
  }
  return energy/n**2;
}
close(power(Array.from({length:160},(_,i)=>77+3*Math.cos(2*Math.PI*i/16))),4.5);
const windows=['01','02'].map(id=>{
  const samples=EEGData[id].values;
  assert.equal(samples.length,6400);
  return Array.from({length:40},(_,i)=>power(samples.slice(160*i,160*(i+1))));
});
const boundary=mean(windows.map(xs=>mean(xs.slice(0,10))));
close(boundary,1000.85301,1e-5);
const calls=threshold=>windows.map(xs=>xs.slice(-10).filter(x=>x>threshold).length);
assert.deepEqual(calls(boundary),[0,10]);
assert.deepEqual(calls(500),[2,10]);
assert(Seminars.neuro.project.includes('500 µV²'));

// Psychophysics, crossed items, repeated measurements and assignment units.
close((9*400+800)/10,440);
close((8*600+2*800)/10,640);
close((30*500+10*900)/1000,24);
close(40*580/1000,23.2);
printed('selection','standard',24,23.2);
const cueChange=([a,b,c,d])=>(d-b)-(c-a);
assert.deepEqual([[12,32,8,18],[4,14,2,7]].map(cueChange),[-10,-5]);
printed('control','solution','20 to 10','10 to 5');
const fraction=n=>9/(9+27/n);
assert(fraction(8)<.75 && fraction(9)===.75);
printed('monitor','standard','n ≥ 9');
const readerRows=text=>Array.from(text.matchAll(/\[([0-9, −]+)\]/g),
  m=>m[1].replaceAll('−','-').split(',').map(Number));
const familiar=readerRows(Seminars.psych.project);
const [item4,newReader]=readerRows(Seminars.psych.followup);
assert.deepEqual(familiar.map(row=>row.length),[3,3,3]);
const matrix=[...familiar.map((r,i)=>[...r,item4[i]]),newReader];
assert.equal(matrix.length,4);
const groups=Array.from({length:4},()=>[]);
matrix.forEach((row,i)=>row.forEach((v,j)=>groups[2*(i===3)+(j===3)].push(v)));
assert.deepEqual(groups.map(mean),[100/3,-40/3,-10,-10]);
close(mean(matrix.flat()),13.75);
close((110.3-63.3)/63.3,.7425,.0001);

// Memory. Recompute without consulting any fitted parameter in the application.
close(2/3 + (1-2/3)*.4,.8);
close(mean([.4,.8]),.6);
close(mean([.4**2,.8**2]),.4);
close(mean([.4**3,.8**3]),.288);
printed('decay','solution',.288);
function calibrate(shape,observed) {
  // Bracket the minimum using the loss itself, independently of the normal equation.
  const error=a=>mean(observed.map((v,i)=>(v-a*shape[i])**2));
  let left=0,right=2;
  for(let i=0;i<64;i++) {
    const first=(2*left+right)/3,last=(left+2*right)/3;
    if(error(first)<error(last))right=last;
    else left=first;
  }
  return (left+right)/2;
}
close(calibrate([1,.25],[.9,.2])*.125,.1118,.00005);
printed('fit','solution','−0.1118');
close(mean([.9,.4]),.65);
close(mean([1,.5])-mean([.5,5/6]),1/12);
const balanced=n=>Array.from({length:2**n},(_,i)=>i.toString(2).split('1').length-1).filter(k=>k===n/2).length;
close(2/balanced(6),.1);
close(balanced(12),924);
printed('transfer','standard',924);
const [shape,training]=Array.from(Seminars.memory.project.matchAll(/\[([0-9., ]+)\]/g),m=>m[1].split(',').map(Number));
const [dros,ebbinghaus]=Retention.series;
assert.deepEqual(shape,ebbinghaus);
assert.deepEqual(training,dros.slice(0,3));
const scale=calibrate(shape,training);
close(scale,.81295036,1e-8);
const held=dros.slice(3);
assert.deepEqual(held,Seminars.memory.followup.match(/0\.\d+/g).map(Number));
const scaledErrors=held.map((v,i)=>v-shape[i+3]*scale);
close(mean(scaledErrors.map(Math.abs)),.05401436,1e-8);
close(mean(held.map(v=>Math.abs(v-training.at(-1)))),.1075);

// Dynamics. Simultaneous updates use snapshots. Time is measured in ms.
close(6*Math.exp(-24/(8/Math.log(2))),.75);
close(-50-5*Math.E,-63.59,.005);
close(-50-5/Math.E,-51.84,.005);
printed('relax','standard','−63.59','−51.84');
function passive(h,exact=false) {
  let state=0,peak,crossed;
  for(let i=0;i<10/h;i++) {
    const target=i*h<5?16:0;
    state+=(target-state)*(exact?1-Math.exp(-h/5):h/5);
    if((i+1)*h===5)peak=state;
    if(!crossed && state>8)crossed=(i+1)*h;
  }
  return [peak,state,crossed];
}
const traces=[1,.5,.25].map(h=>passive(h));
assert.deepEqual(traces.map(row=>row[2]),[4,3.5,3.5]);
const exact=passive(.01,true);
close(exact[0],10.11392894,1e-8);
close(exact[1],3.72070653,1e-8);
for(const i of [0,1]) {
  const errors=traces.map(row=>Math.abs(row[i]-exact[i]));
  assert(errors[0]>errors[1] && errors[1]>errors[2]);
}
close(5*Math.log(2),3.46574,1e-5);
for(const [h,expected] of [[.25,.1942],[.125,.0944]]) {
  let v=8;
  for(let j=0;j<2/h;j++)v-=v*h/2;
  close(8/Math.E-v,expected,.00005);
}
printed('euler','check',.1942,.0944);
function step(x,y,h){return [x+h*(y-2*x),y+h*(x-2*y)];}
let pair=[4,0];
for(const values of [[0,2],[1,0],[0,.5]]) {
  pair=step(...pair,.5);
  assert.deepEqual(pair,values);
}
assert.deepEqual(step(...step(4,0,1),1),[8,-8]);
const rate=Math.log(2)/6;
close(Math.exp(-6*rate),.5);
close(Math.exp(-2*(rate+2*rate)),.5);
function oja(w,x) {
  const z=w.reduce((a,v,i)=>a+v*x[i],0);
  return w.map((v,i)=>v+.1*z*x[i]-.1*z**2*v);
}
const w=oja([.6,.8],[1,0]);
close(w[0],.6384);close(w[1],.7712);
close(w[0]**2+w[1]**2,1.002304);
printed('hebb','worked',.6384,.7712,1.002304);
const learned=trace=>oja([.6,.8],trace.slice(0,2).map(v=>v/16));
close(learned(exact)[0],.61656,1e-6);
close(learned(traces[0])[0],.618811,1e-6);

// Development and transmission. Enumerate missing outcomes and work from conditional flows.
const visit=[];
for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)visit.push(mean([6,9,i,j]));
assert.deepEqual([Math.min(...visit),Math.max(...visit)],[1.25,6.25]);
printed('habituate','check','5/4','25/4');
const first={'pa':'ti','so':'ti','li':'na','vu':'na'};
const last={k:'ti',m:'na'};
const match=s=>first[s.slice(0,2)]===last[s.at(-1)];
assert.deepEqual(['lik','som','paak'].map(match),[false,false,true]);
const mix=(p,q,m)=>[p+(q-p)*m,q+(p-q)*m];
const [large,small]=mix(.75,.25,.2);
close((80*large+20*small)/100,.59);
printed('copyroutes','standard',.59);
const gap=([a,b])=>a-b;
for(const m of [.3,.7])close(Math.abs(gap(mix(.75,.25,m))),.2);
const heterozygosity=p=>1-p**2-(1-p)**2;
close(heterozygosity(.3),.42);
close(mean([heterozygosity(.1),heterozygosity(.5)]),.34);
printed('inheritance','standard',.42,.34);
const publicTutor=(p,q,r)=>[p,q].map(start=>start+(0.5-start)*r);
for(const [rule,param,forecast] of [[mix,.25,[.5,.3]],[publicTutor,.5,[.55,.35]]]) {
  const fit=rule(.9,.1,param);
  close(fit[0],.7);close(fit[1],.3);
  const predictions=rule(.6,.2,param);
  for(let i=0;i<2;i++)close(predictions[i],forecast[i]);
}
console.log('21 seminar units checked. EEG boundary',boundary,'savings scale',scale,'trace endpoints',exact.slice(0,2));

// Independent boundary checks on the two adjacent school labs. Compare count
// enumeration with expected proportions only when the constructed counts are integral.
await import('../game/study/schools.js');
const {cognition,psychology}=UniversityCatalog.schools;
for(const n of [0,20,80,100]) for(const h of [0,25,100]) for(const f of [0,10,100]) {
  const [hits,alarms,precision]=Object.values(cognition.calculate([n,h,f]));
  const truth=Array.from({length:100},(_,i)=>i<n);
  const reported=truth.filter((yes,i)=>yes ? i<n*h/100 : i-n<(100-n)*f/100);
  close(hits,reported.filter(Boolean).length);
  close(alarms,reported.filter(x=>!x).length);
  if(reported.length)close(precision,reported.filter(Boolean).length/reported.length);
  else assert.match(precision,/undefined/i);
}
for(const n of [20,80,100])for(const r of [0,70,100])for(const c of [0,60,100]) {
  const observed=n*r/100;
  const possible=Array.from({length:101-n},(_,i)=>observed+i-c);
  const [point,lower,upper]=Object.values(psychology.calculate([n,r,c]));
  close(point,100*observed/n-c);
  close(lower,Math.min(...possible));close(upper,Math.max(...possible));
}
console.log('School checks passed for 36 detection settings and 27 attrition settings.');

// Second-reader checks for the numerical claims and the new comparison examples.
// Use the same precision as each displayed excerpt. A correct key still requires
// a reader to judge interpretation, assignment units and evidence of assistance.
function excerpt(key, digits, ...numbers) {
  for (const value of numbers) {
    const needle=value.toFixed(digits).replace('-','−');
    assert(Seminars[key].rubric.includes(needle), key+' comparison missing '+needle);
  }
}
excerpt('neuro',2,...windows.map(w=>mean(w.slice(0,10))),boundary);
const reference=xs=>xs.map(x=>x-mean(xs));
assert.deepEqual(reference([6,2]),[2,-2]);
assert.deepEqual(reference([9,5]),reference([6,2]));
assert.deepEqual([-75,-55].map(v=>2*(-65-v)),[20,-20]);
const posterior=(hits,alarms)=>hits/(hits+alarms);
close(posterior(6,2),.75);
close(posterior(5,3),.625);
excerpt('psych',2,mean(groups[0]),mean(groups[1]),mean(matrix.flat()));
excerpt('psych',1,108.7-63);
excerpt('psych',0,110.3-63.3);
close(mean([8,12].map(x=>(x-10)**2)),4);
close((40-10),30);
excerpt('memory',5,scale,...scaledErrors,mean(scaledErrors.map(Math.abs)),mean(held.map(y=>Math.abs(y-training[2]))));
excerpt('memory',3,held[0]-training[2]);
assert(Math.abs(held[0]-training[2])<Math.abs(scaledErrors[0]));
// Tail probability by actual enumeration. The two extreme assignments are complements.
const family=[1,1,0,0], contrasts=[];
for(let i=0;i<family.length;i++)for(let j=i+1;j<family.length;j++) {
  const treatment=family.filter((x,k)=>k===i||k===j);
  const control=family.filter((x,k)=>k!==i&&k!==j);
  contrasts.push(mean(treatment)-mean(control));
}
assert.deepEqual(contrasts.sort(),[-1,0,0,0,0,1]);
close(.75-.75**2,3/16);
excerpt('neuralmath',5,...exact.slice(0,2),...traces.flatMap(r=>r.slice(0,2)),learned(exact)[0],learned(traces[0])[0]);
// Reconstruct the event independently by bisection. Then use only the
// remaining drive after reset. A second event would require two crossing times.
const rise=t=>16*(-Math.expm1(-t/5));
let left=0,right=5;
for(let i=0;i<60;i++){
  const t=(left+right)/2;
  if(rise(t)<8)left=t;
  else right=t;
}
close(right,5*Math.log(2));
assert(rise(5-right)<8);
const eulerEstimate=(h,tau,start,target)=>target+(start-target)*(1-h/tau);
close(eulerEstimate(1,2,8,0),4);
close(eulerEstimate(.5,2,8,0),6);
close(8/Math.exp(1)-8*(.75**4),.4118,.00005);
const ojaAt=(v,eta)=>v+eta*v*(1-v**2);
for(const eta of [.25,1.25]){
  const h=1e-5;
  close((ojaAt(1+h,eta)-ojaAt(1-h,eta))/(2*h),1-2*eta,1e-9);
}
function siteErrors(counts) {
  return [mix(.6,.2,.25),publicTutor(.6,.2,.5)].map(model=>mean(model.map((p,i)=>Math.abs(p-counts[i]/100))));
}
assert(!Seminars.origins.project.includes('52 and 32'));
assert(Seminars.origins.followup.includes('52 and 32'));
const scores=siteErrors([52,32]);
excerpt('origins',2,...scores);
close(scores[0],.02);
close(scores[1],.03);
siteErrors([53,33]).forEach((score,i)=>close(score,scores[1-i]));
// Count the A copies among 8 initial individuals after selection.
const survivors=['AA','AA','Aa','Aa','Aa','Aa','aa'];
close(survivors.join('').split('').filter(c=>c==='A').length/(2*survivors.length),4/7);
console.log('Reader exemplars passed for reference shifts, Stroop scoring, clustered assignment, switch/reset timing and site influence.');
