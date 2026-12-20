// Reproduce keys with independent enumeration of cases and scores.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import '../game/study/advanced-d.js';
const {computing,strategy}=Advanced;
const units=JSON.parse(readFileSync(new URL('../docs/handoff/continuation.json',import.meta.url))).courses.flatMap(c=>c.units);
for(const course of [computing,strategy]){
  assert.ok(course.needs.every(id=>units.includes(id)));
  assert.equal(course.stages.length,4);
  for(const s of course.stages){
    for(const key of ['title','teach','example','problem','solution','hint','unit'])assert.ok(s[key]?.trim());
  }
}
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const mean=xs=>sum(xs)/xs.length;
const seq=n=>Array.from({length:n},(_,i)=>i);
const near=(a,b,e=1e-10)=>assert.ok(Math.abs(a-b)<e,a+' versus '+b);
const win=(b,r)=>b===r?.5:Number(b>r);
const key=(course,i)=>course.stages[i-1].answer;
const payoffs=(v,bids)=>seq(v+1).map(b=>mean(bids.map(r=>win(b,r)*(v-b))));
const best=xs=>xs.indexOf(Math.max(...xs));
const u=payoffs(8,[1,4,4,4,4]);
near(best(u),key(strategy,1));
assert.equal(u.filter(x=>x===Math.max(...u)).length,1);
const mids=seq(1200).map(i=>(i+.5)/100);
const continuous=seq(201).map(i=>mean(mids.map(r=>win(i/10,r*10/12)*(14-i/10))));
near(Math.max(...continuous)-continuous[90],key(strategy,2));
const revenue=mean(mids.map(a=>mean(mids.map(b=>Math.max(a,b)<4?0:Math.max(4,Math.min(a,b))))));
near(revenue,key(strategy,3),.000002);

// Count equally likely worlds with own signal high under two latent values.
function worlds(high,correct,total){
  const scenarios=[];
  for(const value of [0,high])for(const own of seq(total))for(const rival of seq(total)) {
    const signal=i=>(i<correct)===(value===high);
    if(signal(own))scenarios.push([value,signal(rival)]);
  }
  return scenarios;
}
const tied=worlds(12,3,4).flatMap(([v,high])=>high?[v]:[v,v]);
near(mean(tied),key(strategy,4));
for(const [b,ex] of [[0,0],[7,.96],[15,-.3],[16,0]]){
  near(mean(worlds(20,4,5).map(([v,high])=>win(b,high?15:6)*(v-b))),ex);
}
for(const high of [2,3]){
  const found=[];
  const values=seq(4).map(i=>i<high?4:2);
  const pairs=values.flatMap(v=>values.map(w=>[v,w]));
  near(mean(pairs.map(([a,b])=>Math.min(a,b))),2+2*(high/4)**2);
  for(const lo of seq(3))for(const hi of seq(5)){
    const bid=v=>v===4?hi:lo;
    if([2,4].every(v=>{
      const xs=payoffs(v,values.map(bid));
      return xs[bid(v)]===Math.max(...xs);
    })){
      found.push([lo,hi]);
      const value=mean(pairs.map(([v,w])=>v*win(bid(v),bid(w))+w*win(bid(w),bid(v))));
      near(value,lo===hi?mean(values):mean(pairs.map(([a,b])=>Math.max(a,b))));
    }
  }
  assert.deepEqual(found,high===2?[[0,2],[1,2],[2,2],[2,3]]:[[0,2],[1,2],[1,3],[2,2],[2,3]]);
}

const rows=(n,k,p)=>seq(n).map(i=>[p,Number(i<k)]);
const brier=cases=>mean(cases.map(([p,y])=>(p-y)**2));
const probability=(z,t)=>1/(1+Math.exp(-z/t));
near(brier([...rows(10,8,.9),...rows(30,6,.2)]),key(computing,1));
const candidate=seq(400).map(i=>(i+1)/100);
const fit=candidate.map(t=>brier(rows(10,8,probability(Math.log(16),t))));
near(candidate[best(fit.map(x=>-x))],key(computing,2));
// Positive and negative score frequencies given class, chosen to realize
// calibrated .8 at source prior .2 and unchanged conditionals at target.
const a=16,b=1;
near(a/(a+4*b),.8);
near((a*7-16*b*3)/(a+16*b),key(computing,3));
const perfect=seq(4096).filter(mask=>[0,4,8].some(offset=>(mask>>offset&15)===15));
near(perfect.length/4096,key(computing,4));
const batch=(t,l,h)=>[...rows(20,l,probability(-Math.log(9),t)),...rows(20,h,probability(Math.log(9),t))];
const cost=(data,alarm,A,M)=>mean(data.map(([p,y])=>alarm(p)?(1-y)*A:y*M));
for(const t of [1,2,Infinity]){
  for(const data of [batch(t,5,15),batch(t,2,12)])near(brier(data),t===1?.21:t===2?.1875:.25);
  const data=batch(t,2,12);
  if(t<Infinity)near(mean(data.map(([p,y])=>Number((p>.5)===!!y))),.75);
  for(const tie of [true,false]){
    near(cost(data,p=>p>.250001||(tie&&p>=.249999),1,3),t===Infinity||(t===2&&tie)?26/40:14/40);
  }
}
const A=[...rows(10,10,.8),...rows(10,4,.2)],B=[...rows(10,6,.8),...rows(10,0,.2)];
for(const d of [A,B,[...A,...B]])near(brier(d),.16);
near(cost(A,p=>p>.3,3,7),28/20);
near(cost(B,p=>p>.3,3,7),12/20);
near(cost(A,()=>true,3,7),18/20);
console.log('Auction and neural evaluation stages passed, including strategy enumeration and grouped calibration checks.');
