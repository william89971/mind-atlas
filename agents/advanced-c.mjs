import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import '../game/study/advanced-c.js';

const {communication,ethics}=globalThis.Advanced;
const ids=new Set(JSON.parse(readFileSync(new URL('../docs/handoff/continuation.json',import.meta.url))).courses.flatMap(c=>c.units));
for(const school of [communication,ethics]){
  for(const unit of school.needs) assert(ids.has(unit),unit);
  assert.equal(school.stages.length,5);
  for(const s of school.stages){
    for(const k of ['title','teach','example','problem','hint','solution'])assert(s[k]?.trim());
    assert(s.answer===null?s.unit==='':Number.isFinite(s.answer)&&s.unit.trim());
  }
  assert.notEqual(school.defense,school.project);
  for(const [label,url,aim] of school.sources)assert(label&&new URL(url).protocol==='https:'&&aim.startsWith('Online'));
}
const cases=n=>Array.from({length:n},(_,i)=>i);
const span=xs=>[Math.min(...xs),Math.max(...xs)];
const check=(school,i,actual)=>assert(Math.abs(actual-school.stages[i-1].answer)<.00051);
const verify=(s,...terms)=>terms.forEach(t=>assert(s.includes(t),t));
check(communication,1,100*(40/500-18/300));
check(communication,2,Math.max(...cases(41).map(missing=>100*(28+missing)/120)));
const fees=(value,cost,minBuyer,minSeller)=>cases(value+1).filter(f=>f-cost>=minSeller&&value-f>=minBuyer);
assert.deepEqual(fees(23,12,7,4),[16]);
check(communication,3,fees(23+7,12+3,7,4).length);

// Enumerate offers in whole credits. Each optimal boundary here happens to be integral.
let payoff=[0,0];
for(const proposer of [0,1,0]){
  const wait=payoff.map((x,i)=>x*[.6,.8][i]);
  const accepted=cases(101).map(a=>[a,100-a]).filter(v=>v[1-proposer]>=wait[1-proposer]);
  payoff=accepted.reduce((prev,cur)=>cur[proposer]>prev[proposer]?cur:prev,wait);
}
check(communication,4,payoff[1]);
assert.deepEqual(payoff,[68,32]);

const differences=cases(15).flatMap(x=>cases(6).map(y=>66+x-(55+y)));
assert.deepEqual(span(differences),[6,25]);
verify(communication.rubric,'6 to 25','86%','95%','15–18');
assert.deepEqual(fees(19,10,7,3),[]);
assert.deepEqual(fees(25,12,7,3),[15,16,17,18]);
assert.deepEqual(fees(25,12,7,7),[]);
assert.deepEqual(fees(32,14,9,10),[]);
assert.deepEqual(span(fees(40,16,9,10)),[26,31]);
verify(communication.standard,'26–31','18 to 38');

// Enumerate authorizations and endorsements rather than checking the displayed derivation.
const models=cases(16).filter(row=>{
  const [p,a,s,w]=cases(4).map(i=>!!(row&(1<<i)));
  return (!p||a)&&(!a||s||w)&&s&&!p;
});
check(ethics,1,models.length);
for(const copied of [true,false]){
  const endorsed=[];
  for(const state of cases(4))for(const x of cases(5))for(const y of cases(5)){
    const threshold=state===0?4:1;
    if(x<threshold&&(copied||y<threshold))endorsed.push(state===0);
  }
  const probability=endorsed.filter(Boolean).length/endorsed.length;
  if(copied)verify(ethics.stages[1].solution,probability.toFixed(3).slice(1));
  else check(ethics,2,probability);
}

const score=(good,bad,n)=>cases(100).reduce((total,i)=>total+(i<n?bad:good),0)/100;
const ties=(good,bad,fixed)=>cases(101).filter(i=>score(good,bad,i)===fixed);
const [tie]=ties(18,-22,6);
check(ethics,3,tie/100);
assert.deepEqual(ties(22,-38,7),[25]);
assert.deepEqual(span(cases(21).map(i=>score(22,-38,i+15))),[1,13]);
verify(ethics.rubric,'one to thirteen','.25');
verify(ethics.standard,score(18,-22,10)+' versus eight');
console.log('Advanced C: ten stages, six calculation keys, project and defense bounds checked.');
