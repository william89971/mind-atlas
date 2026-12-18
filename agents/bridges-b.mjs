// Reconstruct the three comparisons from the text that a learner receives.
import assert from 'node:assert/strict';
import '../game/study/bridges-b.js';
import '../game/study/seminars-b.js';
import '../game/study/models.js';
import '../game/study/retention.js';

const {psych,memory,origins}=Bridges;
for (const id of ['psych','memory','origins']) {
  const b=Bridges[id];
  for (const k of ['title','teach','example','task','hint','solution','reader']) assert(b[k]?.trim());
  for (const u of b.needs) assert(Seminars[id].sections.some(s=>s.unit===u));
  for (const [label,url,prompt] of b.sources) assert(label&&prompt&&new URL(url).protocol==='https:');
}
const sum=xs=>xs.reduce((x,y)=>x+y,0);
const mean=xs=>sum(xs)/xs.length;
function close(x,y) {assert(Math.abs(x-y)<1e-10,x+' differs from '+y);}
function printed(b,x,places) {
  const key=x.toFixed(places).replace('-','−');
  assert(b.solution.includes(key),key);
}
const miss=(truth,predictions)=>truth.map((x,i)=>x-predictions[i]);
const score=(truth,predictions)=>mean(miss(truth,predictions).map(Math.abs));

// Verify that the agreed forecast rule uses no visit-two data.
// A timeout is never zero response time.
const pairs=Array.from(psych.task.matchAll(/(Ada|Bo|Cy) \((\d+|timeout), (\d+)\)/g),
  m=>[m[1],m[2]==='timeout'?null:Number(m[2]),Number(m[3])]);
assert.deepEqual(pairs.map(p=>p[0]),['Ada','Bo','Cy','Ada','Bo','Cy']);
const personal=pairs.slice(0,3).map(r=>mean(r.slice(1)));
const common=personal.map(()=>mean(personal));
assert.deepEqual(personal,[30,40,50]);
assert.deepEqual(common,[40,40,40]);
assert.deepEqual([1,2].map(j=>pairs[2][j]-pairs[0][j]),[80,-40]);
const trialValues=pairs.slice(3).map(r=>r.slice(1));
const included=row=>row.filter(x=>x!==null);
const available=trialValues.map(row=>mean(included(row)));
const elapsed=trialValues.map(row=>mean(row.map(x=>x===null?800-500:x)));
assert.deepEqual(available,[50,40,0]);
close(mean(included(trialValues.flat())),36);
close(mean(available),30);
assert.deepEqual(elapsed,[50,40,150]);
for (const rule of [personal,common]) {
  printed(psych,score(available,rule),2);
  close(score(elapsed,rule),40);
}
assert(psych.reader.includes('0.60 (95% interval 0.31 to 0.78)'));
assert(psych.reader.includes('0.66 (0.26 to 0.83)'));

// Published 1-day and 31-day rows of Murre & Dros Table 3, CC BY 4.0.
// Original order is Ebbinghaus, Mack, Seitz, Dros (doi:10.1371/journal.pone.0120644.t003).
const day=[.337,.316,.270,.317], late=[.211,.258,.201,.041];
for(const [index,s] of [[0,Retention.series[1]],[3,Retention.series[0]]]){
  close(day[index],s[3]);
  close(late[index],s[6]);
}
for(const [i,label] of ['Ebbinghaus','Mack','Seitz','Dros'].entries()){
  if(i===0||i===3)assert(memory.task.includes(label+' ('+day[i].toFixed(3)+', '+late[i].toFixed(3)+')'));
  else{
    assert(memory.task.includes(label+' '+day[i].toFixed(3)));
    assert(memory.solution.includes(label+' '+late[i].toFixed(3)));
    assert(!memory.task.includes(late[i].toFixed(3)));
  }
}
// Pool the individual ratios by weighting each by the initial score.
const held=late.slice(1,3),initial=day.slice(1,3);
const ratio=ids=>sum(ids.map(i=>late[i]/day[i]*(day[i]/sum(ids.map(j=>day[j])))));
const fitted=initial.map(x=>x*ratio([0,3]));
const reduced=initial.map(x=>x*ratio([0]));
for(const x of [ratio([0,3]),ratio([0]),...fitted,...reduced,...miss(held,fitted)])printed(memory,x,5);
for(const x of miss(held,initial))printed(memory,x,3);
for(const p of [initial,fitted,reduced])printed(memory,score(held,p),5);
assert(score(held,initial)<score(held,fitted));
assert(score(held,initial)>score(held,reduced));
assert(Math.abs(held[0]-initial[0])<Math.abs(held[0]-reduced[0]));
close((.2+.16)/(.4+.2),.6);
close(mean([.2/.4,.16/.2]),.65);

// Complete both possible answers, preserving the tutor as the cluster.
const exposures=[...(origins.task+origins.solution).matchAll(/T(\d) has ([AB]), ([AB]), ([AB?]+)/g)];
assert.equal(exposures.length,4);
const all=[];
for (const replacement of ['A','B']) {
  const rows=exposures.map(([,id,home,tutor,answers])=>{
    assert.notEqual(home,tutor);
    return Array.from(answers,c=>Number((c==='?'?replacement:c)===tutor));
  });
  close(mean(rows.slice(0,2).flat()),5/8);
  close(mean(rows.slice(0,2).map(mean)),5/12);
  all.push([mean(rows.slice(2).flat()),mean(rows.flat()),mean(rows.slice(1).flat())]);
}
assert.deepEqual(all,[[0,.5,0],[.5,.6,.25]]);
close(mean([.75,0]),.375);
console.log('B bridges passed. Reader errors, elapsed-time sensitivity, two historical forecasts, teacher weights and both missing responses checked.');
