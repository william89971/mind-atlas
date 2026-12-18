import assert from 'node:assert/strict';
import '../game/study/cue-study.js';
const {valid,analyze}=CueStudy;
const record={version:1,start:1,delay:60000,prediction:'Constructed',order:[3,1,4,6,8,10,5,9,0,2,7,11],mask:0,
  study:Array.from({length:12},(_,i)=>i+1),test:[]};
assert(valid(record));
assert.throws(()=>analyze(record));
for(const r of [{order:Array(12).fill(1)},{mask:64},{mask:-1},{mask:.5},{delay:2},{prediction:' '},
  {study:[1,0]},{study:[1],test:[[0,60010]]},{test:[[1,60011]]},{test:[[1,60012],[0,60011]]},{test:[[2,60015]]}]){
  assert(!valid({...record,...r}),JSON.stringify(r));
}
// Independently count fair coin outcomes on discordant pairs with Pascal's identity.
function choose(n,k){return !k||k===n?1:choose(n-1,k-1)+choose(n-1,k);}
for(let code=0;code<4096;code++){
  const score=Array.from(code.toString(2).padStart(12,'0'),Number);
  record.test=record.order.map((k,j)=>[score[k],60012+j]);
  let different=0;
  for(let i=0;i<12;i+=2)different+=Number(score[i]!==score[i+1]);
  for(const mask of [0,63,code%64]){
    const assignment=Array.from(mask.toString(2).padStart(6,'0'),Number).reverse();
    const hits=assignment.reduce((sum,k,i)=>sum+score[2*i+k],0);
    const difference=2*hits-score.reduce((a,b)=>a+b);
    let count=0;
    for(let k=0;k<=different;k++)if(Math.abs(2*k-different)>=Math.abs(difference))count+=choose(different,k);
    const r=analyze({...record,mask});
    assert.equal(r.yes,hits);
    assert.equal(r.no,hits-difference);
    assert.equal(r.effect,difference/6);
    assert.equal(r.p,count/2**different);
    assert.equal(r.distribution.length,64);
    assert(r.rows.every((row,i)=>row.correct===score[i]));
  }
}
console.log('Cue study passed all 4,096 binary score vectors with 64 allocations, independent binomial tails, interruption and invalid times.');
