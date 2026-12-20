// Independent hand-case and empirical cross-checks for seminar forms A1.
// No learner data, network, app state or production numerical helpers.
import assert from 'node:assert/strict';
import '../game/study/seminars-a.js';
import '../game/study/grades.js';
import {readFileSync} from 'node:fs';

const courses=globalThis.Seminars;
const original=JSON.parse(readFileSync(new URL('../docs/handoff/continuation.json',import.meta.url)));
const units={};
let assertions=0;
for (const id of ['signal','estimation','informationlab','decisions','inferences']) {
  const c=courses[id];
  assert.deepEqual(c.sections.map(s=>s.unit),original.courses.find(x=>x.id===id).units);
  for (const s of c.sections) {
    for (const k of ['title','teach','worked','predict','investigate','check','repair','independent','solution','delayed','standard']) {
      assert.equal(typeof s[k],'string');
      assert(s[k].trim(),s.unit+' '+k);
    }
    assert.notEqual(s.delayed,s.independent);
    assert(!units[s.unit]);
    units[s.unit]=s;
  }
  for(const [label,url,action] of c.sources) {
    assert.equal(new URL(url).protocol,'https:');
    assert(label && action);
  }
}
assert.equal(Object.keys(units).length,23);
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const avg=xs=>sum(xs)/xs.length;
const variance=xs=>avg(xs.map(x=>(x-avg(xs))**2));
const close=(a,b,t=1e-10)=>{assert(Math.abs(a-b)<=t, a+' differs from '+b); assertions++};
function keyed(id,field,number,digits) {
  const printed=number.toFixed(digits).replace(/^0\./,'.').replace(/^-0\./,'−.');
  assert(units[id][field].includes(printed),id+' '+field+' lacks '+printed);
  assertions++;
}

// Bound completions by enumerating every pattern of lost sightings.
const possible=Array.from({length:256},(_,i)=>(38+i.toString(2).split('1').length-1)/50);
close(Math.min(...possible),.76);
close(Math.max(...possible),.92);
assert.equal(possible.filter(x=>x>=.9).length,9);
keyed('rates','solution',28/(40-8),3);
// Midpoint quadrature for density x/2 on [0,2].
const grid=Array.from({length:2000},(_,i)=>(i+.5)/1000);
for (const [k,expected] of [[1,.75],[1.5,.4375]]) {
  const above=grid.filter(x=>x>k);
  const h=sum(above.map(x=>x/2000)), f=above.length/grid.length;
  close(h,expected);
  close(h,2*f-f*f);
}
keyed('criterion','standard',.5/(19+1),3);
keyed('sampling','solution',Math.sqrt(.75*.25/64),4);
keyed('sampling','solution',Math.sqrt(.75*.25/16),4);
close((30*6)**2/(180+30*6*5*.2),90);
const risks=q=>[4*(1-q),10*q,2];
for (let i=0;i<=100;i++) assert.equal(Math.min(...risks(i/100).slice(0,2))>2,i>20&&i<50);
close(15*3/5,9);
close(30*3/5,18);
// Finite-difference logistic loss instead of the symbolic derivative.
const loss=(w,x,y)=>Math.log1p(Math.exp((1-2*y)*w*x));
const slope=(x,y)=>(loss(1e-5,x,y)-loss(-1e-5,x,y))/2e-5;
close(-.4*avg([slope(2,1),slope(1,0)]),.1);
close(-.2*slope(-4,0),.4);
close(slope(3,0)+slope(3,1),0);
let points=[2,5,8];
for (let j=0;j<2;j++) points=points.map(x=>(x+avg(points))/2);
close(variance(points),6/16);
close(avg(points),5);
keyed('inquiry','check',avg([3.5,5,8]),1);
for(const [n,errors,total,delta] of [
  [[706,282,102,35],[270,51,10,1],1125,-8.70],
  [[1123,594,196,62],[340,97,12,2],1975,-7.90],
  [[1123,504,196,62],[340,97,12,2],1885,-21.40]
]) {
  close(sum(n),total);
  const cost=threshold=>sum(n.map((m,i)=>i<=threshold?.15*m:errors[i]));
  close(cost(1)-cost(0),delta);
}

// Mix and assignment via enumeration of persons, not formula substitution.
const mix=(x,y,m)=>avg(Array.from({length:10},(_,i)=>i<m?y:x));
close(mix(60,85,2)-mix(40,80,7),-3);
const bounds=(known,fraction,f)=>[0,1].map(u=>known*(1-fraction)+fraction*f(u)).sort((a,b)=>a-b);
const [low,high]=bounds(-.05,.3,u=>.6-u);
keyed('standardize','solution',low,3);
keyed('standardize','solution',high,3);
close(bounds(.12,12/37,u=>.75-u)[0],0);
const contrasts=[[4,1],[8,8],[6,3]];
close(avg(contrasts.map(([a],i)=>a-avg(contrasts.filter((_,j)=>i!==j).map(y=>y[1])))),2);
close(.8*(9-4)+.2*(4-3),4.2);
close(.8*(9-4)/1.6+.2*(4-3)/.4,3);
const tWidth=xs=>3.182*Math.sqrt(variance(xs)/(xs.length-1));
keyed('paired','worked',2.5-tWidth([1,2,3,4]),3);
keyed('paired','solution',tWidth([-2,0,2,4]),3);
const pmf=Array.from({length:64},(_,x)=>x.toString(2).split('1').length-1);
keyed('paired','standard',pmf.filter(x=>x===0||x===6).length/64,5);
const gridMass=Array.from({length:1960},(_,i)=>Math.exp(-.5*((i-979.5)/1000)**2)/1000/Math.sqrt(2*Math.PI));
keyed('paired','check',sum(gridMass),3);
close((20*.6+80*.1)/100,.20);
close((20*.6+80*.1-10*6)/110,-4/11);

// Information from cell counts using the direct joint-to-product log ratio.
function bits(table) {
  const n=sum(table.flat()),cols=table[0].map((_,j)=>sum(table.map(row=>row[j])));
  return sum(table.map(row=>sum(row.map((k,j)=>k?k/n*Math.log2(n*k/(sum(row)*cols[j])):0))));
}
keyed('partition','check',(81+25)/(90+50),3);
close((8*8+4*4)/200,.4);
for(const [a,b] of [[.9,.2],[.45,.1]]) close(a/(a+3*b),.6);
close(.6/(.6+.9),.4);
close(-2*.25*Math.log2(.25)-8/16*Math.log2(1/16),3);
const bitScores=[];
for(let first=0;first<4;first++)for(let second=0;second<4;second++){
  const counts=[[0,0],[0,0]];
  for(const n of [first,second])counts[n>>1][n%2]++;
  bitScores.push(bits(counts));
}
keyed('mutual','worked',avg(bitScores),2);
keyed('mutual','solution',bits([[4,0],[2,2]]),3);
keyed('mutual','standard',bits([[0,15],[5,0]]),3);
close(bits([[12,6,2],[2,6,12]]),.285829055,1e-8);
close(bits([[3,5,12],[12,5,3]]),.208553929,1e-8);

// Propagate the entire remaining mass, absorbing at each time step.
const walk=(p,limit)=>{
  let living=new Map([[0,1]]),upper=0,expected=0;
  for(let t=1;t<=limit;t++){
    const next=new Map();
    for(const [x,m] of living) for(const [dx,f] of [[1,p],[-1,1-p]]){
      const y=x+dx;
      if(y===2)upper+=m*f;
      if(Math.abs(y)===2)expected+=t*m*f;
      else next.set(y,(next.get(y)||0)+m*f);
    }
    living=next;
  }
  return {upper,expected,pending:sum([...living.values()])};
};
close(variance([Math.SQRT2,0,0,-Math.SQRT2]),1);
close(10*.3**2,40*.15**2);
keyed('bounds','solution',walk(.6,4).upper,4);
keyed('bounds','solution',walk(.6,4).pending*100,2);
keyed('bounds','standard',walk(.75,140).expected,1);
close(walk(.75,140).upper,.90);
const probabilities=(q,p,later=p)=>[q*p,q*(1-p),(1-q)*q*later,(1-q)*q*(1-later),(1-q)**2];
const logScore=(counts,probs)=>sum(counts.map((n,i)=>n*Math.log(probs[i])));
keyed('censoring','check',probabilities(.25,.8)[4]*100,2);
keyed('identify','solution',probabilities(.36,2/3)[4]*100,2);
close((1-.5**3)*.6*80,42);
// Search the parameter grid without using the closed-form estimates.
const train=[12,4,9,3,12],test=[16,4,4,6,10];
let max=-Infinity, best;
for(let i=1;i<64;i++)for(let j=1;j<64;j++){
  const bins=probabilities(i/64,j/64);
  const score=logScore(train,bins);
  if(score>max){ max=score; best=[i/64,j/64]; }
}
assert.deepEqual(best,[.4375,.75]);
close(logScore(test,probabilities(...best)),-61.6778666,1e-6);
close(logScore(test,probabilities(.5,.8,.4)),-58.3269960,1e-6);

// Published aggregates, clustered bootstrap and causal countermodels.
keyed('reconstruct','check',Math.abs(.230+4*(.230-.317)-.168),3);
close(variance([0,.5,.5,1]),.125);
const outcomes=Array.from({length:16},(_,i)=>(i.toString(2).split('1').length-1)/4);
close(variance(outcomes),.0625);
keyed('resampling','solution',Math.sqrt(variance([0,1])/250),4);
const [min,maxRisk]=bounds(.10,.4,u=>.60-u);
keyed('backdoor','standard',min,2);
keyed('backdoor','standard',maxRisk,2);
const chosen=(x,good,bad)=>[0,1].map(y=>x||y?good:bad);
for (const [g,b,d] of [[.8,.2,-.3],[.2,.8,.3],[.6,.6,0]]) {
  const rates=[0,1].map(x=>chosen(x,g,b)[1]/sum(chosen(x,g,b)));
  close(rates[1]-rates[0],d);
}
for(const a of [0,1])for(const b of [0,1]){
  const parallel=[a,b],priority=[a,a?0:b];
  assert.equal(parallel.some(Boolean),priority.some(Boolean));
  assert.equal(parallel[1]!==priority[1],Boolean(a&&b));
}
const score=[[0,0],[0,0]];
for(const [first,,last,n] of GradeCounts)score[Number(first>=10)][Number(last>=10)]+=n;
assert.deepEqual(score,[[88,69],[12,480]]);
for(const [no,yes] of score)assert(courses.inferences.project.includes(yes+' of '+(no+yes)));
console.log('Seminars A · 23 sections, '+assertions+' numerical comparisons, two archival tables, choice-time fit, causal truth tables and all five course maps checked.');

// Internal cross-read of independent school materials. Use integrals of the
// primitive schedules and a sum over all pair covariances as reference paths.
await import('../game/study/schools.js');
const {economics,mathematics}=globalThis.UniversityCatalog.schools;
const pack = id=>JSON.parse(readFileSync(new URL('../game/packs/'+id+'.json',import.meta.url)));
const market=pack('markets');
const observers=pack('observers');
const gains=(Q,A,C,slope,harm)=>Q*(A-C-harm)-(1+slope)*Q*Q/2;
for(const A of [0,2,30,80])for(const C of [0,6,30,60])for(const tax of [0,1,4,8,24,50]) {
  const out=economics.calculate([A,C,tax]);
  const Q=out['Hours traded'], revenue=out['Revenue ($)'];
  if(A>C+tax) {
    const buy=out['Buyer price ($)'],sell=out['Seller price ($)'];
    close(buy-sell,tax);
    close(buy,A-Q);
    close(sell,C+Q);
    close(out['Buyer surplus ($)'],(A-buy)*Q/2);
    close(out['Seller surplus ($)'],(sell-C)*Q/2);
  } else {
    close(Q,0);
    assert.equal(out['Buyer price ($)'],'No trade');
    assert.equal(out['Seller price ($)'],'No trade');
  }
  close(revenue,Q*tax);
  close(out['Buyer surplus ($)']+out['Seller surplus ($)']+revenue,gains(Q,A,C,1,0));
  const best=Math.max(...Array.from({length:81},(_,i)=>gains(i/2,A,C,1,0)));
  close(out['Lost gains ($)'],best-gains(Q,A,C,1,0));
}
close(gains(6,30,6,3,0)-gains(4,30,6,3,0),8);
close(gains(6,30,6,3,0)-(gains(4,30,6,3,0)-8*4),40);
close(gains(4,30,6,3,8)-gains(6,30,6,3,8),8);
for(const [qty,buy,sell] of market.rows){
  close(buy,32-qty);
  close(sell,2+2*qty);
}
for(const [tax,Q,target] of [[0,10,100],[5,25/3,625/6],[7,23/3,621/6]]){
  close(32-Q-(2+2*Q),tax);
  close(gains(Q,32,2,2,5),target);
}
for(const [g,m,r] of [[1,1,0],[1,60,100],[80,60,100],[10,10,50],[7,11,19],[80,60,0]]) {
  let each=0;
  for(let i=0;i<m;i++)for(let j=0;j<m;j++)each+=i===j?1:r/100;
  const v=g*each/(g*m)**2;
  const model=mathematics.calculate([g,m,r]);
  close(model['Standard error of mean'],Math.sqrt(v));
  close(model['Equivalent independent count'],1/v);
}
const designs=[];
for(let g=1;g<=120;g++)for(let m=1;g*(m+8)<=120;m++) {
  const v=mathematics.calculate([g,m,50])['Standard error of mean']**2;
  assert(v>=1/16-1e-12);
  if(Math.abs(v-1/16)<1e-12)designs.push([g,m]);
}
assert.deepEqual(designs,[[10,4],[12,2]]);
assert.deepEqual(observers.rows.map(r=>r.slice(1)),[
  [0,706,270],[1,282,51],[2,102,10],[3,35,1],
  [0,1123,340],[1,594,97],[2,196,12],[3,62,2]
]);
for(const [name,total,errors] of [['Peirce',1125,332],['Jastrow',1975,451]]) {
  const rows=observers.rows.filter(row=>row[0]===name);
  close(sum(rows.map(row=>row[2])),total);
  close(sum(rows.map(row=>row[3])),errors);
  for(let i=1;i<rows.length;i++)assert(rows[i][3]/rows[i][2]<rows[i-1][3]/rows[i-1][2]);
}
assert(97/504>12/196&&97/504<340/1123);
console.log('Internal calculation review · 96 market cases, all equal-size integer budgets, six covariance matrices and both exercise tables passed.');

// Second-reader verification of the deferred comparisons and added defenses.
function visible(passage,...parts) {
  for (const x of parts) assert(passage.includes(String(x)),'Expected reader comparison '+x);
}
for(const id of ['signal','estimation','informationlab','decisions','inferences']) {
  const {project,followup,rubric}=courses[id];
  assert(followup.trim() && !project.includes(followup));
  assert(rubric.trim());
}
assert(!courses.informationlab.project.includes('(3,5,12)'));
assert(!courses.decisions.project.includes('(16,4)'));
assert(!courses.decisions.project.includes('p = .8 then .4'));
assert(!units.reconstruct.investigate.includes('.168'));

// Binomial dimensions and held-out losses checked via the probability of
// the entire ordered label sequence.
for(const [n,m] of [[706,270],[1123,340]]) {
  const labels=Array.from({length:n},(_,i)=>Number(i>=m));
  const se=Math.sqrt(variance(labels)/n);
  visible(courses.signal.rubric,(n-m)+'/'+n,se.toFixed(4).slice(1));
}
const meanPenalty=(pred,truth)=>-Math.log(truth.reduce((prod,y)=>prod*(y?pred:1-pred),1))/truth.length;
const logistic=w=>Math.exp(w)/(1+Math.exp(w));
visible(courses.signal.rubric,meanPenalty(logistic(.2),[1,0]).toFixed(3).slice(1));
keyed('learning','solution',meanPenalty(.75,[1,1,1,0]),3);
keyed('learning','standard',meanPenalty(logistic(.4),[1,0]),3);
close(.8-(-.5),1.1-(-.2));
close(.4-(-.8),.1-(-1.1));
visible(units.criterion.standard,'−1.1','1.2');
const labValues=[.6,.1],labs=labValues.flatMap((x,i)=>Array(i?80:20).fill(x));
close(avg(labValues),.35);
close(avg(labs),.2);
const complete=Array.from({length:121},(_,i)=>(sum(labs)-60+i)/110);
close(Math.min(...complete),-40/110);
close(Math.max(...complete),80/110);
visible(courses.estimation.rubric,'−40/110','80/110',(2/2**5).toFixed(4).slice(1));
const trainCorpus=[[12,6,2],[2,6,12]],validationCorpus=[[3,5,12],[12,5,3]];
const choose=(matrix,col)=>Number(matrix[0][col]<matrix[1][col]);
const correct=(fitting,cases)=>sum(cases[0].map((_,j)=>cases[choose(fitting,j)][j]));
assert.deepEqual([correct(trainCorpus,trainCorpus),correct(trainCorpus,validationCorpus),correct(validationCorpus,validationCorpus)],[30,11,29]);
visible(courses.informationlab.rubric,'= 30','= 11','29/40',bits(trainCorpus).toFixed(3).slice(1),bits(validationCorpus).toFixed(3).slice(1));
const tickCounts=[6,3,1],ticks=tickCounts.flatMap((n,j)=>Array(n).fill(Math.min(j+1,2)));
close(avg(ticks),1.4);
keyed('censoring','solution',avg(ticks),1);
for(const y of probabilities(...best))visible(courses.decisions.rubric,y*80);
visible(courses.decisions.rubric,'−61.678','−58.327');
const quantile=(xs,p)=>xs.toSorted((a,b)=>a-b)[Math.ceil(p*xs.length)-1];
const means=[.4,.24,.6,.52,.48,.32,.68,.36,.56,.44];
for(const p of [.1,.9])keyed('resampling','solution',quantile(means,p),2);
const hits=score[1][1],falseNegative=score[0][1],total=sum(score.flat());
assert.equal(hits+score[0][0],568);
assert.equal(hits+falseNegative,549);
assert.equal(total,649);
const diffuse=added=>hits/sum(score[1])-(falseNegative+added)/(sum(score[0])+20);
const risksByCompletion=Array.from({length:21},(_,i)=>diffuse(i));
for(const contrast of [hits/sum(score[1])-falseNegative/sum(score[0]),Math.min(...risksByCompletion),Math.max(...risksByCompletion)]) {
  visible(courses.inferences.rubric,contrast.toFixed(3).slice(1));
}
console.log('Second review · revised written keys, empirical sensitivity calculations and deferred project exemplars passed.');
