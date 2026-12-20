// Internal author checks. Run offline. To verify the source statistics against
// hash-pinned PhysioNet files, additionally pass a directory of S00xR0y.edf files.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import '../game/study/seminars-d.js';
import '../game/study/faculty.js';
import '../game/study/eeg-data.js';

const registry = JSON.parse(readFileSync(new URL('../docs/handoff/continuation.json',import.meta.url)));
const units = new Map();
for (const id of ['calculuslab','computation','vectors','collective','parsinglab','decode']) {
  const course=Seminars[id];
  assert.deepEqual(course.sections.map(s=>s.unit),registry.courses.find(c=>c.id===id).units);
  for (const section of course.sections) {
    for (const key of ['teach','worked','predict','investigate','check','repair','independent','solution','delayed','standard']) {
      assert.ok(section[key]?.trim(),section.unit+' '+key);
    }
    assert.notEqual(section.independent,section.delayed);
    assert.doesNotMatch(section.independent+' '+section.delayed,/setup above|worked values|original grammar/i);
    units.set(section.unit,section);
  }
}
assert.equal(units.size,23);
const near=(a,b,eps=1e-8)=>assert.ok(Math.abs(a-b)<eps,a+' versus '+b);
const sum=a=>a.reduce((s,v)=>s+v,0);
const mean=a=>sum(a)/a.length;
const dot=(x,y)=>sum(x.map((v,i)=>v*y[i]));
const multiply=(M,x)=>M.map(row=>dot(row,x));
const vec=(a,b)=>{assert.equal(a.length,b.length);a.forEach((x,i)=>near(x,b[i]));};
const plus=(x,y,h=1)=>x.map((v,i)=>v+h*y[i]);
const grad=(f,x,h=.00001)=>x.map((_,j)=>{
  const d=x.map((_,i)=>Number(i===j)*h);
  return (f(plus(x,d))-f(plus(x,d,-1)))/(2*h);
});
const loss=(X,y,w)=>mean(multiply(X,w).map((v,i)=>(v-y[i])**2))/2;
const step=(X,y,w,eta)=>plus(w,grad(z=>loss(X,y,z),w),-eta);

// Original calculus defense re-audit. Fit using distinct sample references.
// Simpson's rule integrates a quadratic exactly without using its primitive.
const rate=(a,b)=>t=>a+b*t*t;
const area=(f,x,y)=>(y-x)*(f(x)+4*f((x+y)/2)+f(y))/6;
const slope=(f,t,h=.125)=>(f(t+h)-f(t-h))/(2*h);
const residual=(f,t,h)=>f(t+h)-f(t)-h*slope(f,t);
const fit=(u,v,r,s)=>[(v*v*r-u*u*s)/(v*v-u*u),(s-r)/(v*v-u*u)];
const expected=[
  [fit(1,3,9,33)[1],slope(rate(5,4),1.5),.4,area(rate(3,6),0,2)],
  [fit(2,4,16,52)[0],slope(rate(8,1.5),4.1),residual(rate(1,5),2,-.25),area(rate(4,3),1,3)]
];
for(const [i,form] of Faculty.courses.calculuslab.forms.entries()) vec(form.map(item=>item[1]),expected[i]);
near(residual(rate(7,2),3,.4),.32);
assert.ok(residual(rate(7,2),3,.401)>.32);
for (const [n,left,right] of [[2,9,21],[4,11.25,17.25]]) {
  const f=rate(3,3);
  const points=Array.from({length:n+1},(_,i)=>f(2*i/n));
  near(sum(points.slice(0,-1))*2/n,left);
  near(sum(points.slice(1))*2/n,right);
  near(area(f,0,2),14);
}
const extremes=[-.3,.3].flatMap(d=>[-.3,.3].map(e=>fit(1,2,7+d,22+e)));
vec(extremes[1],[1.5,5.2]);
vec(extremes[2],[2.5,4.8]);
const bound=(b,delta,h)=>b*h+2*delta/h;
near(bound(2,.04,.1),bound(2,.04,.4));
near(bound(3,.015,.1),.6);
near(.03+.14*.5+.4*.5**2,.2);
near(area(rate(2,3),1,3),30);
near(area(rate(6,3),0,3),45);
near(5.88+2*8.88,23.64);
near(9.12+2*33.12,75.36);
assert.match(Seminars.calculuslab.rubric,/23\.64,75\.36/);

// Parity and one-bit perturbations for all inputs through length eight.
const parity=bits=>bits.reduce((a,b)=>a^b,0);
for(let n=0;n<=8;n++)for(let mask=0;mask<2**n;mask++) {
  const x=Array.from({length:n},(_,i)=>mask>>i&1);
  for(let k=0;k<=n;k++) assert.equal(parity(x.slice(0,k))^parity(x.slice(k)),sum(x)%2);
  for(let i=0;i<n;i++) assert.notEqual(parity(x),parity(x.with(i,1-x[i])));
}
vec(step([[-2,1]],[1],[1,0],.2),[-.2,.6]);
vec(step([[-1,1],[1,1]],[2,2],[0,0],1),[0,2]);
const reward=(p,q)=>q*(p*7-(1-p))+3*(1-q);
near(reward(.64,1),4.12);
const regret=q=>Math.max(...[.2,.8].map(p=>Math.max(reward(p,1),3)-reward(p,q)));
near(regret(.5),1.2);
for(let i=0;i<=100;i++) assert.ok(regret(i/100)>=regret(.5));
near(.9*reward(.8,1)+.1*reward(.2,1),4.92);

// Rank, invisible directions and training stability.
const rows=[[1,1,0],[0,1,1]];
for(let t=-6;t<=6;t++) {
  const w=[3-t,t,7-t];
  vec(multiply(rows,w),[3,7]);
  near(dot([1,2,1],w),10);
  near(dot([1,0,1],w),10-2*t);
  const [x,y]=[t,t*t-3];
  near(dot([.5,1.5],[x,y]),dot([1,-.5],[x+y,x-y]));
}
const dg=grad(w=>loss([[1,-1]],[1],w),[2,3]);
near(dot(dg,[.6,.8]),.4);
near(dot(dg,[1,1]),0);
let w=[1,.01];
for(let j=0;j<3;j++) w=step([[1,0],[0,3]],[0,0],w,.6);
vec(w,[.343,-.04913]);
near(2*loss([[1,0],[0,3]],[0,0],w),.06968640605);
for(let i=0;i<=200;i++)assert.ok(Math.max(Math.abs(1-i/100),Math.abs(1-4*i/100))>=.6);

// Consensus, identifiability and conditional dependence.
const W=[[.5,.5,0,0],[1/3,1/3,1/3,0],[0,1/3,1/3,1/3],[0,0,.5,.5]];
const x=[2,4,16,32];
vec(multiply(W,x),[3,22/3,52/3,24]);
let opinions=x;
for(let i=0;i<150;i++) opinions=multiply(W,opinions);
vec(opinions,[12.8,12.8,12.8,12.8]);
near(mean(x.map(v=>Math.log(v/8))),0);
const D=[[1,0,0,0],[1,0,0,0],[0,1,0,0]];
const paths=[[0,0,0,1],[0,0,1,0]].map(last=>{
  const path=[[1,0,0,0]];
  for(let i=0;i<3;i++) path.push(multiply([...D,last],path.at(-1)));
  return path;
});
assert.deepEqual(paths[0].slice(0,3),paths[1].slice(0,3));
assert.notDeepEqual(paths[0][3],paths[1][3]);
near(dot([.6,.3,.1],[8,15,7]),10);
const majority=p=>{
  let total=0;
  for(let n=0;n<8;n++) {
    const bits=[n&1,n>>1&1,n>>2&1];
    if(sum(bits)>=2)total+=bits.reduce((prob,b)=>prob*(b?p:1-p),1);
  }
  return total;
};
near((majority(.7)+.7)/2,.742);
near((majority(.8)+.8)/2,.848);

// Independent enumeration by tree construction. The exercise implements a chart.
function trees(tokens,rules) {
  if(tokens.length<2) return tokens.length ? rules.filter(r=>r.length===2 && r[1]===tokens[0]).map(r=>r[0]):[];
  const results=[];
  for(let k=1;k<tokens.length;k++) {
    for(const l of trees(tokens.slice(0,k),rules)) for(const r of trees(tokens.slice(k),rules)) {
      for(const [a,b,c] of rules) if(b===l && c===r) results.push(a);
    }
  }
  return results;
}
const grammar=[['N','birds'],['N','fish'],['V','watch'],['V','fish'],['P','N','V'],['Q','V','N'],['S','P','N'],['S','N','Q']];
const count=words=>trees(words,grammar).filter(k=>k==='S').length;
const held=['fish watch birds','birds fish fish','birds birds fish','fish-watch birds'];
assert.deepEqual(held.map(s=>count(s.split(/[ -]/))),[2,2,0,2]);
assert.equal(count(held[3].split(' ')),0);
assert.equal(count([]),0);
for(const [i,n] of [1,1,2,5,14].entries()) assert.equal(trees(Array(i+1).fill('x'),[['A','x'],['A','A','A']]).length,n);
let slots=0,tests=0;
for(let a=0;a<6;a++)for(let b=a+1;b<=6;b++){
  slots+=8;
  for(let k=a+1;k<b;k++) tests+=10;
}
assert.deepEqual([slots,tests+6*20],[168,470]);

// Inverting sensors and checking reverse accumulation against centered differences.
for(const du of [-.03,.03])for(const dv of [-.03,.03]) {
  const dy=(dv-du)/.24;
  assert.ok(Math.abs(dy)<=.25);
  assert.ok(Math.abs(du-dy)<=.280001);
}
for (const [e,n,w,s] of [[7,2,3,4],[5,8,1,10]]) vec([e-w,n-s],[4,-2]);
const X=[[1,0],[1,2]], y=[1,3];
vec(step(X,y,[0,0],.25),[.5,.75]);
for(const reverse of [false,true]) {
  let w=[0,0];
  for(const i of reverse?[1,0]:[0,1]) w=step([X[i]],[y[i]],w,.125);
  vec(w,reverse?[.453125,.75]:[.484375,.71875]);
}
vec(grad(([x,y])=>((x+y-4)**2+(x*y-8)**2)/2,[2,3]),[-5,-3]);
vec(grad(([x,y])=>((x+y-4)**2+(x-y+2)**2)/2,[1,2]),[0,-2]);
vec(grad(([x])=>((2*x)**2+((2*x)**2-5)**2)/2,[1]),[-4]);
for(const [lambda,min] of [[0,2],[2,1]]) near(grad(([w])=>((w-1)**2+(w-3)**2+lambda*w*w)/2,[min])[0],0);

// The first author check used Python statistics.pstdev. Here we use an online
// centered second moment and a fresh Node implementation of EDF calibration.
function deviation(xs){
  let m=0,s=0,n=0;
  for(const x of xs) {
    const d=x-m;
    m+=d/(++n);
    s+=d*(x-m);
  }
  assert.equal(n,6400);
  return Number(Math.sqrt(s/n).toFixed(2));
}
function edf(file,sha){
  assert.equal(createHash('sha256').update(file).digest('hex'),sha);
  const read=(i,n)=>file.toString('ascii',i,i+n).trim();
  const count=Number(read(252,4));
  const header=Number(read(184,8));
  assert.equal(Number(read(244,8)),1);
  assert.ok(Number(read(236,8))>=45);
  const cols=Array.from({length:count},(_,j)=>{
    const value=(i,n=8)=>read(256+i*count+j*n,n);
    return {label:value(0,16).replaceAll('.',''),unit:value(96),low:+value(104),high:+value(112),a:+value(120),b:+value(128),n:+value(216)};
  });
  const stride=sum(cols.map(c=>c.n));
  return ['Oz','Cz'].map(label=>{
    const ix=cols.findIndex(c=>c.label===label);
    const c=cols[ix];
    assert.equal(c.unit,'uV');
    assert.equal(c.n,160);
    const offset=sum(cols.slice(0,ix).map(x=>x.n));
    const x=[];
    for(let sec=5;sec<45;sec++) for(let j=0;j<c.n;j++) {
      const v=file.readInt16LE(header+2*(sec*stride+offset+j));
      x.push((c.low*(c.b-v)+c.high*(v-c.a))/(c.b-c.a));
    }
    return deviation(x);
  });
}
const hashes={
  'S001R01.edf':'4743b736131a7e147c150e8b37711029b6cda5e356c4b3e8261a03cdcaaf8b0c',
  'S001R02.edf':'31a95e0a880e6c3d89960d9d62c144f24cc4e9f5d7e93c7f864ef61cd49e847e',
  'S002R01.edf':'d542689b31c977838f20b1a2062865b98ecf10a7e9702f56f101000d47f2ec68',
  'S002R02.edf':'666a9299341ece77522df050b1ddd128179a540548d82642ba975a65b4f6d84e',
  'S003R01.edf':'2af68afa8d4f158a7ae7f3903b66f0947925880639b7a8b5b6bb13b0c6c50f96',
  'S003R02.edf':'41044fea497e05650c4b1f4009011b44a50a6cefd55d5afa9e1d1b7988afd6e5',
  'S004R01.edf':'23e9645f492488d2376ac3a606d177043efc6e5fb00281c2d6648e4b06a6ce62',
  'S004R02.edf':'32134f3ce7056fd6487855552636b8f93ea2d67631ef1da6f6474eda6040162f',
  'S005R01.edf':'f84f58d7d96bce1700af8b2c9e333d66e4b2183e34b3ed5634840fff37845af0',
  'S005R02.edf':'bdb498c613cd048a889899282e8f5491c23a76731f3c2be11800362b7bbcb836',
  'S006R01.edf':'bfe32b925fdd469c90ce6913f7409cf85e4492b40d36c77b83511592d6e4c647',
  'S006R02.edf':'f114ee8be3445ff48c78422d4cc7b6b68ab83d79f06cb47634b1710796aeda4f',
};
const pairs=Array.from(Seminars.decode.project.matchAll(/\(([\d.]+),([\d.]+)\)/g),m=>m.slice(1).map(Number));
assert.equal(pairs.length,12);
for(const [i,[name,sha]] of Object.entries(hashes).entries()){
  if(i<2) {
    const row=EEGData['0'+(i+1)];
    assert.equal(row.sha256,sha);
    assert.equal(deviation(row.values),pairs[i][0]);
  }
  if(process.argv[2]) assert.deepEqual(edf(readFileSync(join(process.argv[2],name)),sha),pairs[i],name);
}
function score(f){
  const z=pairs.map(f);
  const cutoff=train=>(mean(train.filter((_,i)=>!(i%2)))+mean(train.filter((_,i)=>i%2)))/2;
  const correct=(test,cut)=>sum(test.map((x,i)=>Number(Number(x>cut)===i%2)));
  const cut=cutoff(z.slice(0,8));
  const folds=Array.from({length:6},(_,k)=>correct(z.slice(2*k,2*k+2),cutoff(z.filter((_,i)=>Math.floor(i/2)!==k))));
  return [cut,correct(z.slice(0,8),cut),correct(z.slice(8),cut),...folds];
}
vec(score(([x])=>x),[44.06375,4,2,1,1,1,1,1,1]);
vec(score(([x,y])=>x-y),[3.195,7,2,2,1,2,2,1,1]);
assert.match(Seminars.decode.rubric,/3\.195/);
console.log('Six seminar sequences, calculus defenses, independent numerical examples, network and grammar enumerations, grouped EEG comparison passed.');
console.log(process.argv[2]?'All 12 PhysioNet files verified and 24 summaries reproduced.':'Offline check used two bundled Oz traces and the printed summary pairs. No external files read.');

// Cross-review the institutional models with independent payoff comparisons.
// Enumerate ternary payoff entries including weak best responses. Interior
// indifference is detected from changes of sign at the two pure endpoints.
await import('../game/study/schools.js');
const {strategy,computing}=UniversityCatalog.schools;
const labels=['Share / Share','Share / Withhold','Withhold / Share','Withhold / Withhold'];
const list=flags=>labels.filter((_,i)=>flags[i]).join(', ')||'None';
let unique=0,continuum=0;
for(let k=0;k<3**8;k++){
  const table=Array.from({length:4},(_,i)=>[0,1].map(j=>Math.floor(k/3**(2*i+j))%3-1));
  const discount=[0,49,50,99][k%4];
  const result=strategy.calculate([...table.flat(),discount]);
  const best=table.map((_,i)=>[0,1].map(j=>table[i][j]>=table[i^(2-j)][j]));
  assert.equal(result['Pure equilibria'],list(best.map(pair=>pair.every(Boolean))));
  assert.equal(result['Row best-response cells'],list(best.map(pair=>pair[0])));
  assert.equal(result['Column best-response cells'],list(best.map(pair=>pair[1])));
  const r=table.map(pair=>pair[0]),c=table.map(pair=>pair[1]);
  const mix=result['Interior mix · row, column share probabilities'];
  if((r[0]-r[2])*(r[1]-r[3])<0 && (c[0]-c[1])*(c[2]-c[3])<0) {
    const [x,y]=mix.split(', ').map(Number);
    assert.ok(x>0 && x<1 && y>0 && y<1);
    near(dot([y,1-y],r.slice(0,2)),dot([y,1-y],r.slice(2)),.0021);
    near(dot([x,1-x],[c[0],c[2]]),dot([x,1-x],[c[1],c[3]]),.0021);
    unique++;
  }
  else{
    // A player who is indifferent at both endpoints stays indifferent
    // everywhere. Otherwise an interior root requires opposite signs.
    const interior=(u,v)=>u*v<0||(!u&&!v);
    const r0=r[0]-r[2],r1=r[1]-r[3],c0=c[0]-c[1],c1=c[2]-c[3];
    if(interior(r0,r1)&&interior(c0,c1)){
      const choices=mix.split(', ');
      assert.equal(choices.length,2);
      for(const [item,u,v] of [[choices[0],c0,c1],[choices[1],r0,r1]]){
        if(!u&&!v)assert.equal(item,'any probability strictly between 0 and 1');
        else near(Number(item)*u+(1-Number(item))*v,0,.0021);
      }
      continuum++;
    }else assert.equal(mix,'None');
  }
  const punishment=best[3].every(Boolean);
  const deviate=[0,1].some(j=>{
    const delta=discount/100;
    const temptation=table[2-j][j]+delta*table[3][j]/(1-delta);
    return temptation>table[0][j]/(1-delta)+1e-10;
  });
  assert.equal(result['Mutual sharing with permanent punishment'],
    !punishment?'Punishment is not credible':deviate?'A deviation pays':'Incentives hold');
}
assert.equal(unique,324);
assert.equal(continuum,405);

// A virtual cohort of 10,000 represents integer percentages exactly.
for(let f=0;f<=100;f++) for(let p=0;p<=100;p++) for(const guess of [0,1]) {
  const result=computing.calculate([f,p,guess]);
  const familiar=100*f, positive=(100-f)*p, negative=10000-familiar-positive;
  const hits=guess?positive:negative;
  near(result['Accuracy in the mixture (%)'],(familiar+hits)/100);
  if(f<100) {
    const held=hits/(10000-familiar)*100;
    near(result['Accuracy on unfamiliar people (%)'],held);
    near(result['Accuracy gap vs unfamiliar sample (points)'],(familiar+hits)/100-held);
  }else{
    assert.equal(result['Accuracy on unfamiliar people (%)'],'No unfamiliar cases');
    assert.equal(result['Accuracy gap vs unfamiliar sample (points)'],'Undefined');
  }
}
console.log('School cross-checks passed: 6,561 small games including 324 unique and 405 continuous families of interior mixtures and 20,402 grouped accuracy settings.');

// Independent seminar review. Small witnesses and falsifying alternatives.
{
  const confirm=(id,...parts)=>{
    for(const part of parts)assert.ok(Seminars[id].rubric.includes(part),id+' review '+part);
  };
  const bitsOf=s=>Array.from(s,Number);
  const policies=['11011001','11111000'].map(s=>{
    assert(Seminars.computation.project.includes(s));
    const bits=bitsOf(s);
    // Compare an explicit last-to-first weighted sum to a running estimate.
    const a=bits.reduce((p,b)=>p+.25*(b-p),.5);
    const b=.5*.75**8+sum(bits.reverse().map((v,i)=>.25*v*.75**i));
    near(a,b);
    near((1+sum(bits))/(bits.length+2),.6);
    return a;
  });
  vec(policies,[.5624923706054688,.37181854248046875]);
  confirm('computation',...policies.map(p=>p.toFixed(5).slice(1)));
  const inspect=(h,p,cost=1)=>h>1&&8*p-cost>3;
  for(const p of [...policies,.6])assert(!inspect(1,p));
  assert.deepEqual(policies.map(p=>inspect(2,p)),[true,false]);
  assert.deepEqual([...policies,.6].map(p=>inspect(2,p,2)),[false,false,false]);
  for(const pct of [35,85]){
    const returns=Array.from({length:200},(_,i)=>i<2*pct?7:-1);
    near(mean(returns),reward(pct/100,1));
  }
  // Use all coupled endpoint error signs. Check forecast and area bounds.
  let areas=[];
  for(const first of [5.88,6.12])for(const last of [32.88,33.12]){
    const [a,b]=fit(0,3,first,last);
    const r=rate(a,b);
    areas.push(area(r,0,3));
    assert(Math.abs(r(1.1)-(9+.6))<.156);
    for(const e of [-.12,.12])for(const d of [-.12,.12]){
      const quotient=(r(1.25)+d-r(1)-e)/.25;
      assert(Math.abs(quotient-slope(r,1))<1.717);
    }
  }
  vec([Math.min(...areas),Math.max(...areas)],[44.64,45.36]);
  confirm('calculuslab','1.717','.156','44.64,45.36');
  const T=([a,b])=>[a+b,a-b];
  const original=[[1,1],[2,2],[-1,-1],[2,0]],transformed=original.map(T);
  const observed=[2,4,-2,1];
  let a=[0,0],b=[0,0],mismatch=[0,0];
  for(const expected of [[.28,.24],[.4752,.4176]]){
    a=step(original,observed,a,.02*observed.length);
    b=step(transformed,observed,b,.01*observed.length);
    mismatch=step(transformed,observed,mismatch,.02*observed.length);
    vec(a,expected);vec(T(b),a);
    assert(Math.abs(T(mismatch)[0]-a[0])>.01);
  }
  confirm('vectors','.4752,.4176');
  const first=multiply(W,x);
  vec(multiply(W,first),[31/6,83/9,146/9,62/3]);
  const diff=[W[0],[0,1,0,0],[0,0,1,0],W[3]];
  const alt=multiply(diff,x);
  vec([alt[0],alt[3]],[first[0],first[3]]);
  vec(multiply(diff,alt),[3.5,4,16,20]);
  near(Math.min(...multiply(W,multiply(W,[0,1,0,0]))),1/6);
  function stats(v,truth){
    const average=mean(v);
    const pairwise=v.flatMap(a=>v.map(b=>(a-b)**2));
    return [(average-truth)**2,mean(pairwise)/2];
  }
  const logs=v=>v.map(z=>Math.log(z/8));
  vec(stats(x,8),[30.25,142.75]);
  vec(stats(first,8),[3481/144,9787/144]);
  vec(stats(logs(x),0),[0,1.2011325347955033]);
  vec(stats(logs(first),0),[.04039713555588868,.6531950062861759]);
  confirm('collective','83/9','24.174','.0404');
  const omitRight=grammar.filter(([s,a])=>s!=='S'||a!=='N');
  assert.deepEqual(held.map(s=>trees(s.split(/[ -]/),omitRight).filter(label=>label==='S').length),[1,1,0,1]);
  const extendN=[...grammar,['M','song'],['N','M','N']];
  assert.equal(trees(['song','birds','watch','fish'],extendN).filter(s=>s==='S').length,2);
  assert.equal(trees(['song','watch','fish'],extendN).filter(s=>s==='S').length,0);
  confirm('parsinglab','2,2,0,2','[1,3)');
  for(const penalty of [0,-3]){
    const values=pairs.slice(0,8).map(([a,b],i)=>a-b+penalty*(i%2));
    const threshold=mean(values); // equal numbers in each condition
    near(threshold,3.195+penalty/2);
    assert.deepEqual(values.map(v=>Number(v>threshold)),[0,1,0,0,0,1,0,1]);
  }
  const err=(x,y)=>[2*x,x,3].map(p=>(p-y)**2);
  vec(err(3,6),[0,9,9]);vec(err(1,3),[1,4,0]);
  confirm('decode','1.695','9/12');
  console.log('Seminar D review checked alternative policies, joint errors, coordinate changes, hidden networks, syntax and recording sensitivity.');
}
{
  const p=.6;
  const candidate=a=>[Math.abs(a-p),reward(p,Number(a>.5))];
  const [e1,r1]=candidate(.49),[e2,r2]=candidate(.8);
  assert(e1<e2&&r1<r2);
  vec([e1,r1,e2,r2],[.11,3,.2,3.8]);
  near(majority(.5),.5);
}
{
  const training=pairs.slice(0,8);
  const labels=training.map((_,i)=>i%2);
  vec(grad(w=>loss(training,labels,w)+2*dot(w,w),[0,0]),[-25.435,-20.3175]);
  assert(Seminars.decode.rubric.includes('−25.435,−20.3175'));
  for(const a of [-3,0,1])for(const b of [-1,0,4])for(const c of [-2,0,2]){
    const f=(i,j)=>a*i+b*j+c;
    near(f(1,0)+f(0,1),f(0,0)+f(1,1));
  }
}
