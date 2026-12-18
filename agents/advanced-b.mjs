// Reference calculations for the two advanced sequences and their reader comparisons.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import '../game/study/advanced-b.js';

const ids = new Set(JSON.parse(readFileSync(new URL('../docs/handoff/continuation.json', import.meta.url)))
  .courses.flatMap(course => course.units));
const {psychology, cognition} = globalThis.Advanced;
const sum = xs => xs.reduce((x,y) => x+y, 0);
const mean = xs => sum(xs)/xs.length;
const close = (x,y,tol=1e-10) => assert.ok(Number.isFinite(x) && Math.abs(x-y) < tol, x+' ≠ '+y);
function checkKeys(course, values) {
  assert.equal(values.length, course.stages.length);
  assert.equal(new Set(course.stages.map(s=>s.title)).size, values.length);
  for (const id of course.needs) assert(ids.has(id), id);
  for (const [i,stage] of course.stages.entries()) {
    for (const field of ['teach','example','problem','unit','hint','solution']) assert(stage[field].trim());
    close(stage.answer, values[i]);
    close(stage.answer, Number(values[i].toFixed(3)), 0.00051);
  }
  for (const [title, link, brief] of course.sources) {
    assert.equal(new URL(link).protocol, 'https:');
    assert(title.trim() && brief.trim());
  }
  for (const field of ['project','rubric','defense','standard']) assert(course[field].trim());
}
function mentioned(passage,...values) {
  for (const v of values) assert(passage.includes(String(v)),'Missing '+v);
}

// Rank consistency via pair differences, which are invariant to shifts.
function cross(xs,ys) {
  return sum(xs.flatMap((x,i)=>xs.map((u,j)=>(x-u)*(ys[i]-ys[j]))));
}
const x=[1,3,5,7], y=[6,4,8,10];
const correlation=cross(x,y)/Math.sqrt(cross(x,x)*cross(y,y));
close(mean(y)-mean(x),3);

// Recover reliability by summing every covariance of distinct trial positions.
const designs=[];
for(let k=1;k<=12;k++) for(let n=1;n<=12;n++) {
  if(k*(2+n)!==12) continue;
  const positions=Array.from({length:k*n},(_,i)=>Math.floor(i/n));
  const variance=mean(positions.flatMap((v,i)=>positions.map((w,j)=>6+3*(v===w)+18*(i===j))));
  designs.push({k,n,R:6/variance});
}
assert.equal(designs.length,4);
const [best]=designs.sort((a,b)=>b.R-a.R);
assert.deepEqual([best.k,best.n],[2,4]);

// Construct centered scores and errors with the specified covariance from independent signs.
const signs=[-1,1];
const changes=signs.flatMap(a=>signs.flatMap(b=>signs.flatMap(c=>signs.map(d=>{
  const initial=4*a, later=4.5*a+Math.sqrt(25-4.5**2)*b;
  const error0=2*c, error1=1.5*c+Math.sqrt(9-1.5**2)*d;
  return {truth:later-initial,observed:later+error1-initial-error0};
}))));
const changeR=mean(changes.map(x=>x.truth**2))/mean(changes.map(x=>x.observed**2));
const offset=7-(6/1.5)*2.5;
const standardGap=mean([7,6,6,6])-mean([3,8,8,8]);
checkKeys(psychology,[correlation,best.R,changeR,offset,standardGap]);

// Enumerate every admissible total for the five missing children’s scores.
const raw=Array.from({length:51},(_,i)=>(90+i)/20-4);
const corrected=raw.map(x=>x-1);
close(Math.min(...raw),0.5);
close(Math.max(...raw),3);
close(Math.min(...corrected),-0.5);
close(Math.max(...corrected),2);
mentioned(psychology.rubric,'+0.5 to +3','−0.5 to +2');
mentioned(psychology.standard,'8/10','zero');

// Class replication gives odds 1:3 before conditioning, using the padded cue counts.
const marked=(6+1)/((6+1)+3*(2+1));
const both=9/(9+3);
close(9/15,3/5);
// Solve the two-round inverse problem by forward iteration and bisection.
let lo=0, hi=1;
for(let i=0;i<50;i++) {
  const m=(lo+hi)/2;
  const step=x=>x*(1-m)+0.9*m;
  if(step(step(0.1))<0.45) lo=m;
  else hi=m;
}
// Exponentially weighted history, independently of sequential updating.
function forecast(sequence) {
  const weights=[0.5,...Array.from(sequence,Number)];
  return sum(weights.map((x,i)=>x*2**Math.max(0,i-1)))/2**sequence.length;
}
const gap=forecast('0011')-forecast('1100');
const outcomes=[1,0,0,0,0,0,1,1,1,1];
const loss=(labels,p,q)=>mean(labels.map(([marked,y])=>((marked?p:q)-y)**2));
const rows=outcomes.map((y,i)=>[i<5,y]);
const excess=loss(rows,0.8,0.2)-loss(rows,0.5,0.5);
checkKeys(cognition,[marked,both,(lo+hi)/2,gap,excess]);

// At 16 deliveries per block, collect-marked, collect-unmarked, wait-marked, wait-unmarked.
function posteriors([a,b,c,d]) {
  return [a/(a+c),b/(b+d)];
}
const predictions=[posteriors([6,2,2,6]),posteriors([3,1,3,9]),[0.25,0.25]];
const distinct=Array.from({length:10},(_,i)=>[i<4,Number(i<2)]);
const repeated=distinct.flatMap(row=>[row,row]);
for (const [i,rates] of predictions.entries()) {
  const target=[0.1625,0.106,0.1625][i];
  close(loss(distinct,...rates),target);
  close(loss(repeated,...rates),target);
  mentioned(cognition.rubric,target);
}
function collect(sequence) {
  return [(1+sum(Array.from(sequence,Number)))/(2+sequence.length)>=0.5,forecast(sequence)>=0.5];
}
assert.deepEqual(collect('111'),[true,true]);
assert.deepEqual(collect('000'),[false,false]);
for(const sequence of ['10','110']) {
  assert.deepEqual(collect(sequence),[true,false]);
  mentioned(cognition.standard,forecast(sequence));
}
console.log('Verified 10 advanced stage keys, 2 teaching projects and defense examples.');
