import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import '../game/study/bridges-c.js';
const {language,mind,culture}=Bridges;
const registry=JSON.parse(readFileSync(new URL('../docs/handoff/continuation.json',import.meta.url)));
const ids=new Set(registry.courses.flatMap(c=>c.units));
for(const c of [language,mind,culture]){
  for(const key of ['title','teach','example','task','hint','solution','reader'])assert(c[key].trim());
  for(const k of c.needs)assert(ids.has(k));
  for(const [label,url,task] of c.sources)assert(label&&new URL(url).protocol==='https:'&&task);
}
const recordings={
  '2_jackson_5.wav':'49df3b86061fc8bfa2e47866b186443a1b429820e3bf38f90cd2794e12be5cd9',
  '2_jackson_6.wav':'88be9fd5f1d1405eddf7f78234f16298fbfbe24777f19fec634c5d786ec42316',
  '2_nicolas_5.wav':'cc455c96a7f239ac51bcb87b43e24911932234a76c39369f4c23c5a4ec85dffc',
  '2_nicolas_6.wav':'ee6a7571be65ad00e0a23ef5caa498891b6ddc8f5b7b5eba55278de413f23f10',
  '6_jackson_5.wav':'f3eff4138b56c1fa374a83fe3ca337cf863ad96c9dd299f8952389b6de0c58fb',
  '6_jackson_6.wav':'e58b2ae0b7e8928e9a14a60c341ebc5c54c33887747d8a6055e1c2350714a8ae',
  '6_nicolas_5.wav':'17745cd180cb7728e90661c8fa56d85d6ea852c06995d7ab4bc79711a0ba6e7d',
  '6_nicolas_6.wav':'3e123348c20b37b9a0804aebde5e2c0a8e67c104f48e617d665ec1e784532e44',
};
const raw=process.argv[2];
const first=(strip,n)=>20*strip.findIndex((x,i)=>x>=20&&(n===1||strip[i+1]>=20));
const a=[],b=[],correct=[],seen=new Set();
for(const line of language.task.split('\n').filter(s=>/^[JN][56][ab] /.test(s))){
  const [id,...cells]=line.split(' '),strip=cells.map(Number);
  const label=id[2]==='a'?2:6;
  const file=[label,id[0]==='J'?'jackson':'nicolas',id[1]].join('_')+'.wav';
  assert(recordings[file]);seen.add(file);
  a.push(first(strip,1));b.push(first(strip,2));
  correct.push((first(strip,2)>100?6:2)===label);
  if(!raw)continue;
  const wav=readFileSync(join(raw,file));
  assert.equal(createHash('sha256').update(wav).digest('hex'),recordings[file]);
  assert.equal(wav.toString('ascii',0,4),'RIFF');
  assert.equal(wav.readUInt16LE(20),1);
  assert.equal(wav.readUInt16LE(22),1);
  assert.equal(wav.readUInt32LE(24),8000);
  assert.equal(wav.readUInt16LE(34),16);
  const start=wav.indexOf('data')+8;
  const n=wav.readUInt32LE(start-4);
  assert.equal(n+start,wav.length);
  const windows=[];
  for(let index=start;index+320<=wav.length;index+=320){
    let mean=0;
    for(let i=0;i<320;i+=2)mean+=Math.abs(wav.readInt16LE(index+i));
    windows.push(mean/160);
  }
  const normalized=windows.map(x=>x*100/Math.max(...windows));
  assert.deepEqual(normalized.slice(0,10).map(Math.round),strip,file);
  if(id==='N5b'){
    assert.deepEqual(normalized.slice(0,3).map(x=>+x.toFixed(2)),[19.84,24.44,19.84]);
    assert.equal(first(normalized,2),80);
  }
}
assert.equal(seen.size,8);
assert.deepEqual(a,[20,100,160,120,0,0,0,0]);
assert.deepEqual(b,[80,100,160,120,0,160,0,0]);
assert.equal(a.filter((x,i)=>b[i]===x).length,6);
assert.deepEqual(correct,[true,true,true,true,true,true,true,false]);
for(const marks of [a,b])assert(language.solution.includes(marks.join(', ')));
const reports=Array.from({length:60},(_,i)=>({yes:i<30,positive:i<24||(i>=30&&i<36)}));
for(const sign of [true,false]){
  const group=reports.filter(row=>row.positive===sign);
  assert.equal(group.filter(row=>row.yes).length/group.length,sign ? .8 : .2);
}
// Construct all assignments of confirmed training among three paired cards.
const pairs=[1,1,0,1,0,0];
const totals=new Set();
for(let mask=0;mask<64;mask++){
  const events=pairs.map((p,i)=>p*((mask>>i)&1));
  totals.add(events.reduce((a,b)=>a+b));
}
assert.deepEqual([...totals].sort(),[0,1,2,3]);
const day=pairs.slice(0,3).reduce((x,y)=>x+y);
assert.equal(day,2);assert.equal(3-day,1);
console.log('Bridge C checks passed for speech landmarks, reports and disclosure. '+(raw?'All eight WAV hashes and summaries reproduced.':'Offline table only.'));
