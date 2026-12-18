// Run alone with Node 24. Optionally pass the raw, pinned CMUdict as the only argument.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import '../game/study/seminars-c.js';
import '../game/study/faculty.js';

const seminars=globalThis.Seminars;
const baseline=JSON.parse(readFileSync(new URL('../docs/handoff/continuation.json',import.meta.url)));
const units={};
for(const course of ['intro','language','mind','culture','choice']){
  const record=seminars[course];
  assert.deepEqual(record.sections.map(s=>s.unit),baseline.courses.find(c=>c.id===course).units);
  for(const s of record.sections){
    assert(!Object.hasOwn(units,s.unit));
    units[s.unit]=s;
    for(const key of ['teach','worked','predict','investigate','check','repair','independent','solution','delayed','standard'])
      assert(s[key]?.trim(),s.unit+' '+key);
    assert.notEqual(s.independent,s.delayed);
  }
  for(const [label,url,guide] of record.sources){
    assert(label && guide.startsWith('Online'));
    assert.equal(new URL(url).protocol,'https:');
  }
}
const near=(a,b)=>assert(Math.abs(a-b)<1e-10,`${a} vs ${b}`);
function confirm(unit,field,...literals){
  for(const literal of literals) assert(units[unit][field].includes(String(literal)),unit+' '+literal);
}

// Original written forms: disjoint item counts and simulated simultaneous updates.
const expected=[
  [6/24,20/25,10+(30-10)/8],
  [14/40,18/45,18-(18-6)/3]
];
assert.deepEqual(Faculty.courses.intro.forms.map(f=>f.map(row=>row[1])),expected);
for(let i=0;i<=20;i++){
  const caption=Faculty.figure('levels',i);
  const [a,b]=[4,12].map(x=>x+(8-x)*i/20);
  assert(caption.includes('Distance between estimates '+Number((b-a).toFixed(4))+'.'));
  near((a+b)/2,8);
}
// Enumerate possible numbers of matches on conflicts without assuming a response rule.
function overlap(n,match,conflicts) {
  const possible=[];
  for(let k=0;k<=conflicts;k++) if(match-k>=0 && match-k<=n-conflicts) possible.push(k);
  return [possible[0],possible.at(-1)];
}
assert.deepEqual(overlap(10,9,2),[1,2]);
confirm('crossroads','standard',overlap(20,17,5).join('–'));
assert(seminars.intro.rubric.includes(overlap(30,23,12).join('–')));
const range=n=>Array.from({length:n},(_,i)=>i);
assert.deepEqual(range(121).filter(n=>n/2===(120-n)/4),[40]);
confirm('symbols','standard','40 urgent','80 ordinary');
for(const [first,second] of [[4,16],[16,4]]){
  const updated=first+(second-first)/4;
  const next=second+(updated-second)/4;
  confirm('levels','check',(updated+next)/2);
}
const newPair=[8,20].map(x=>x+.75*(14-x));
near(newPair[1]-newPair[0],3);
confirm('levels','standard',...newPair);

// Timing, corpus audit, and extensional semantics.
const agreement=(a,b)=>[...a].filter((x,i)=>x===b[i]).length/a.length;
near(agreement('BBBPPP','BBPPPP'),5/6);
near(agreement('BBPP','BPPP'),.75);
assert.deepEqual([13,17].map(t=>35-t>=20?'P':'B'),['P','B']);
confirm('phonology','standard',35-13,35-17);
const mean=xs=>xs.reduce((x,y)=>x+y)/xs.length;
near(mean([6,8,10]),8);
near(mean([6,8,10,20,26]),14);
const empty=[];
assert(empty.every(x=>x.rolls) && !empty.some(x=>x.rolls));
for(let mask=0;mask<16;mask++){
  const lit=i=>Boolean(mask&(1<<i));
  if([0,1,2].some(lit)) assert([0,1,2,3].some(lit));
}
if(process.argv[2]){
  const data=readFileSync(process.argv[2]);
  assert.equal(createHash('sha256').update(data).digest('hex'),'81917843c7f44ce2b094ac63873c2c7a4cf802040792c455ba3ca406891c3d22');
  const entries=new Map(data.toString().split('\n').map(row=>[row.split(' ')[0],row.slice(row.indexOf(' ')+1).split(' #')[0].trim()]));
  const group=word=>{
    const sounds=entries.get(word);
    if(/ (AH|IH)0 Z$/.test(sounds))return 'extra';
    return sounds.split(' ').at(-1);
  };
  const words=['caps','books','cats','pigs','pans','keys','buses','wishes','judges'];
  assert.deepEqual(words.map(group),['S','S','S','Z','Z','Z','extra','extra','extra']);
  assert.match(entries.get('knife'),/ F$/);
  assert.match(entries.get('knives'),/ V Z$/);
  console.log('Pinned CMUdict sample including the withheld stem change verified.');
}

// Exhaust all binary relations on domains up to three objects per sort.
for(let people=1;people<=3;people++) for(let types=1;types<=3;types++){
  let failed=0;
  for(const mask of range(2**(people*types))){
    const holds=(a,t)=>Boolean(mask&(1<<(a*types+t)));
    const shared=range(types).some(t=>range(people).every(a=>holds(a,t)));
    const each=range(people).every(a=>range(types).some(t=>holds(a,t)));
    assert(!shared||each);
    if(each&&!shared)failed++;
  }
  assert.equal(failed>0,people>=2&&types>=2);
}
const pairSets=['xy','yz','zx'];
for(const a of pairSets)for(const b of pairSets)assert([...a].some(m=>b.includes(m)));
assert(![...'xyz'].some(m=>pairSets.every(row=>row.includes(m))));
function track(gapsKeepBit,sequence){
  let bit=0;
  return sequence.map(signal=>{
    if(signal!==null)bit=signal;
    else if(!gapsKeepBit)bit=0;
    return {bit,lamp:Number(signal!==null&&bit===1)};
  });
}
for(const seq of [[1,null],[0,null],[1,0]]){
  const a=track(true,seq),b=track(false,seq);
  assert.deepEqual(a.map(r=>r.lamp),b.map(r=>r.lamp));
  assert.equal(a.at(-1).bit!==b.at(-1).bit,seq[0]===1&&seq[1]===null);
}
confirm('awareness','standard',27/(21+27));
assert(seminars.mind.rubric.includes('14/'+(14+10)));

// Enumerate every allowed recoding of unresolved records and target weights.
const extrema=xs=>[Math.min(...xs),Math.max(...xs)];
for(const weights of [[.5,.5],[.75,.25]]){
  const [a,b]=weights;
  const possible=range(2).flatMap(x=>range(3).map(y=>(a*(2+x)+b*(4+y))/8));
  assert.deepEqual(extrema(possible),a===.5?[.375,.5625]:[.3125,.46875]);
}
const bounded=range(5).flatMap(x=>range(11).map(y=>(23+x+y)*100/40));
assert.deepEqual(extrema(bounded),[57.5,92.5]);
confirm('categories','standard',...extrema(bounded));
near((8+1)/15-(4+2)/15,.2);
near((8/10+1/5-4/5-2/10)/2,0);
assert.deepEqual(extrema(range(13).map(n=>(9-n)/12/3)),[-1/12,1/4]);
confirm('conventions','standard','−1/12','1/4');
const flips=[[.9,.1],[.1,.9]];
near(flips[0][0]*flips[0][1]+flips[0][1]*flips[1][1],.18);
confirm('artifacts','standard','.18');
assert.deepEqual(extrema(range(5).map(k=>100*(15-(12+k))/20)),[-5,15]);

// Verify benchmark substitution and lottery reversals with explicit ticket vectors.
near((12/30)*81,32.4);
near((12/30)*Math.sqrt(81),3.6);
const p=6/(6+14);
assert(p*49>9&&p*Math.sqrt(49)<3);
let lo=0,hi=1;
for(let i=0;i<4;i++){
  const offer=(lo+hi)/2;
  if(offer<.68)lo=offer;else hi=offer;
}
confirm('equivalent','check',lo,hi);
const lottery=[.4,.4,.4,1];
near(mean(lottery),.55);
near(mean(lottery.map(x=>x*x)),.37);
confirm('equivalent','standard','.55','.37');
const value=xs=>mean(xs)+(xs.every(x=>x>0)?2:0);
for(const [common,u,v] of [[8,6,4.2],[0,.8,1],[7,3.6,3.8]]){
  const same=range(8).map(i=>i<common?4:0);
  near(value([...same,4,4]),u);
  near(value([...same,10,0]),v);
}
for(const utility of [Math.sqrt,x=>x,x=>x*x]){
  const diff=c=>mean([c,c,c,6,6].map(utility))-mean([c,c,c,14,0].map(utility));
  near(diff(2),diff(6));
}
near(value([6,6,6,6,6])-value([6,6,6,14,0]),value([2,2,2,6,6])-value([2,2,2,14,0]));
for(const [middle,expected] of [[.45,.67],[.55,.73],[.65,.79]])near(mean([middle,middle,middle,1,1]),expected);
console.log('Seminars C: 15 unit links, original introduction keys, bounds, countermodels, transfer and lottery checks passed.');

// Cross-review pass. Compare the first issued course exams with distinct
// calculations. Preserve the prompt order and reject changes to the old keys.
for(const file of ['models','retention','foundation-labs','instruments','exam-forms']) {
  await import('../game/study/'+file+'.js');
}
for(const [id,answers] of Object.entries({
  intro:[90/3,14/20,mean([2.5,10])],
  language:[4/5,6/(3+6),range(256).filter(x=>x!==0).length],
  mind:[0,10/40,1],
  culture:[98/100,(72+2)/100,3*2*1],
  choice:[64/4-10,mean([100,0])-mean([10,0])**2,(3-8)/5]
})){
  const {items}=ExamForms.forms['exam-v1-'+id];
  assert.deepEqual(items.map(t=>t.unit),seminars[id].sections.map(s=>s.unit));
  for(const [i,item] of items.entries())assert(Math.abs(item.task[1]-answers[i])<1e-6);
  assert.match(seminars[id].rubric,/Reader example for the extension/);
}
function run(id,params){
  return StudyModels.labs[id].run({...StudyModels.defaults(id),...params});
}
for(const sign of [1,2,3,4,5])for(const goal of [1,2,3,4,5]) {
  assert.equal(run('rival',{sign,goal}).agree,Math.abs(sign-goal)===0);
}
for(const weight of range(21).map(v=>5*v)){
  const {before,after}=run('crowd',{weight});
  near(before.mean,after.mean);
  near(before.spread*(1-weight/100),after.spread);
}
for(const prior of [5,25,50,75,95])for(const river of [5,50,95])for(const money of [5,50,95]){
  const weighted=1/(1+(100/prior-1)*money/river);
  near(run('word',{prior,river,money}).probability,weighted);
  for(const attach of [0,1])near(run('grammar',{attach,prior,verb:river,noun:money}).posterior,weighted);
}
for(const scale of [1,5,20])for(const cue of range(61)){
  const {prob}=run('sound',{cue,boundary:30,scale});
  near(prob+run('sound',{cue:60-cue,boundary:30,scale}).prob,1);
  if(cue<60)assert(run('sound',{cue:cue+1,boundary:30,scale}).prob>prob);
}
for(const [i,wrong] of [[],[[0,1]],[],[[0,1]]].entries()){
  assert.deepEqual(run('logic',{argument:i+1}).rows.filter(row=>row[5]).map(r=>r.slice(0,2)),wrong);
}
for(const a of [0,1])for(const b of [0,1]){
  near(run('coding',{a,b,physical:8,advice:2,both:5,neither:3}).agree,18-8*(1-a)-2*(1-b));
}
for(const start of [0,30,80,100])for(const flip of [0,10,50]){
  const {rows}=run('transmit',{start,size:100,flip,majority:100});
  let prob=start/100;
  for(const [,sample,reference] of rows){
    assert(sample>=0&&sample<=1);
    near(reference,prob);
    const count=range(8).map(mask=>[1,2,4].filter(bit=>bit&mask).length);
    const maj=count.filter(k=>k>=2).reduce((s,k)=>s+prob**k*(1-prob)**(3-k),0);
    prob=maj*(100-flip)/100+(1-maj)*flip/100;
  }
}
for(const p of range(21).map(i=>i*5))for(const power of [.5,1,2]){
  const [,lottery,safe,cash]=run('utility',{p,power,high:64,safe:25}).point;
  const tickets=range(100).map(i=>i<p?64:0);
  near(cash,mean(tickets));
  near(lottery,mean(tickets.map(v=>v**power)));
  near(safe,25**power);
}

// Independently reconstruct the additive projects. Enumerate unknown outcomes.
assert.deepEqual(overlap(8,6,3),[1,3]);
near((4*9/12)/(4*9/12+36*7/28),3/12);
const onset=times=>times.map((v,i)=>v-[6,12,30][i]);
const early=onset([16,30,55]),late=onset([22,35,61]);
assert.deepEqual(early,[10,18,25]);
assert.deepEqual(late,[16,23,31]);
assert.equal(early.filter((t,i)=>(t>=20)===(late[i]>=20)).length,2);
const score=(n,m,k)=>mean([...Array(n).fill(m),...range(16-n).map(i=>i<k?100:0)]);
const differences=range(7).flatMap(a=>range(6).map(b=>score(10,65.7,a)-score(11,56.7,b)));
const limits=extrema(differences);
near(limits[0],-29.16875);
near(limits[1],39.58125);
for(const t of limits)assert(seminars.language.rubric.includes(Math.abs(t).toFixed(2)));
const shared=['R','S'].filter(x=>['R','T'].includes(x));
assert.deepEqual(shared,['R']);
const contacts={A:['B'],B:['A'],C:['D'],D:['C']};
const exposures=who=>Object.keys(contacts).filter(x=>!who.includes(x)&&contacts[x].some(y=>who.includes(y)));
assert.deepEqual(exposures(['A']),['B']);
assert.deepEqual(exposures(['A','B','C']),['D']);
near(61.6-42.9,18.7);
for(const [cancel,plan,rival] of [[0,.75,.73],[40,.42,.438],[10,.63,.657]]){
  const kept=100-cancel;
  const outcome=tickets=>mean(tickets)+(tickets.includes(0)?0:.05);
  const table=(wins,other)=>range(10000).map(i=>i>=100*kept?0:i%100<wins?1:other);
  near(outcome(table(40,.5)),plan);
  near(outcome(table(73,0)),rival);
}
console.log('Group C cross-review passed nine lab models, five original exam keys and project extension calculations.');
