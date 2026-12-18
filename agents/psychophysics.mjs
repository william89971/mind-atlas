// Offline by default. Optional local PLOS JATS XML cross-check in docs/PSYCHOPHYSICS.md.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

const bytes=readFileSync(new URL('../game/packs/psychophysics.json',import.meta.url));
const registry=readFileSync(new URL('../game/study/university.js',import.meta.url),'utf8');
assert(registry.includes(createHash('sha256').update(bytes).digest('hex')),'Stale optional pack digest');
const pack=JSON.parse(bytes);
const {source,rows,task,investigate,answer,extension}=pack;
const near=(v,x,tol=1e-10)=>assert(Number.isFinite(v)&&Math.abs(v-x)<=tol,v+' vs '+x);
assert.deepEqual(Object.keys(pack).sort(),['answer','columns','extension','investigate','rows','source','task','title','url']);
assert.deepEqual(pack.columns,['Rectangles','Cue','Accuracy','SD']);
assert.match(source,/Barrett and Oliver Zobay/);
assert(source.includes('https://creativecommons.org/licenses/by/4.0/'));
assert.equal(pack.url,'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0086848#pone-0086848-t002');

// Barrett & Zobay (2014) Table 2 in the publisher's order. Proportions in hundredths.
const published=[[4,90,7,81,10],[8,82,9,72,12],[12,77,11,69,10],[16,78,10,67,11]];
if(process.argv.length>2){
  assert.equal(process.argv[2],'--source');
  const xml=readFileSync(process.argv[3],'utf8');
  // Check only the expected PLOS table structure. Fail on changed markup for manual review.
  const table=xml.match(/<table-wrap id="pone-0086848-t002"[^>]*>([\s\S]*?)<\/table-wrap>/)?.[1];
  assert(table?.includes('10.1371/journal.pone.0086848.t002'));
  assert(xml.includes('creativecommons.org/licenses/by/4.0/'));
  const body=table.match(/<tbody>([\s\S]*?)<\/tbody>/)[1];
  const values=[...body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(r=>[...r[1].matchAll(/<td[^>]*>([.\d]+)<\/td>/g)]
    .map((m,j)=>Number(m[1])*(j?100:1)));
  assert.equal(values.length,4);
  for(const [j,row] of values.entries()){
    assert.equal(row.length,5);
    row.forEach((v,k)=>near(v,published[j][k]));
  }
  console.log('PLOS JATS table 2 matches all four set sizes and 16 published statistics');
}
const expected=published.flatMap(([size,s,sd,d,dd])=>[[size,'Single',s/100,sd/100],[size,'Dual',d/100,dd/100]]);
const held=expected.pop();
assert.deepEqual(rows,expected);
assert(![task,investigate].join(' ').includes('.67'));
assert.match(task,/absolute errors/);
assert.match(investigate,/4, 8 and 12 only/);
assert(answer.includes('Dual at 16 was .67 (SD .11)'));
assert.match(extension,/constructed observer/);
for(const pair of ['(.67, .33)','(.37038, .03038)','(.78, .22)'])assert(extension.includes(pair));
assert.match(answer,/\.0896\/\.3353/);
const test=rows.at(-1);
const train=rows.slice(0,-1).filter((_,i)=>i%2===0).map(([n,_,s],j)=>[s,rows[2*j+1][2]]);
const sum=a=>a.reduce((x,y)=>x+y,0);
const fit=(pairs,s)=>{
  const x=pairs.map(([a])=>a-.5), y=pairs.map(([a,b])=>a-b);
  const xy=sum(x.map((a,i)=>a*y[i])),xx=sum(x.map(a=>a*a));
  const c=sum(y)/y.length, q=xy/xx;
  assert(q>=0&&q<=1);
  return {xy,xx,c,q,constant:s-c,mixture:(1-q)*s+q/2};
};
const f=fit(train,test[2]);
near(f.c,.09);
near(f.xy,.0896);
near(f.xx,.3353);
// Independent minimization from probabilities, without a slope formula.
let lo=0,hi=1;
const error=q=>sum(train.map(([s,d])=>((1-q)*s+q/2-d)**2));
for(let i=0;i<80;i++){
  const a=(2*lo+hi)/3,b=(lo+2*hi)/3;
  if(error(a)<error(b))hi=b;
  else lo=a;
}
near(f.q,(lo+hi)/2,1e-8);
for(const v of [f.q,f.constant,f.mixture,Math.abs(held[2]-f.constant),Math.abs(held[2]-f.mixture),test[3]/Math.sqrt(14),
  Math.abs(held[3]-test[3])/Math.sqrt(14),(held[3]+test[3])/Math.sqrt(14)])
  assert(answer.includes(v.toFixed(4).slice(1)),String(v));
assert(Math.abs(f.constant-held[2])<Math.abs(f.mixture-held[2]));

// Compare the other omissions. A different held-out condition favors a different model.
const pairs=[...train,[test[2],held[2]]];
const results=pairs.map(([s,d],i)=>{
  const g=fit(pairs.filter((_,j)=>i!==j),s);
  return [Math.abs(g.constant-d),Math.abs(g.mixture-d)];
});
assert.deepEqual(results.map(([a,b])=>a<b),[true,true,false,true]);
near(sum(results.map(r=>r[0]))/4,.0133333333333333);
near(sum(results.map(r=>r[1]))/4,.0222757045074189);

// Direct quadrature for the hypothetical observer. No observed rates follow from accuracy alone.
function cdf(x){
  const density=t=>Math.exp(-t*t/2)/Math.sqrt(2*Math.PI);
  const h=x/256;
  let total=density(0)+density(x);
  for(let i=1;i<256;i++)total+=(i%2?4:2)*density(i*h);
  return .5+total*h/3;
}
function z(p){
  let l=-4,r=4;
  for(let i=0;i<50;i++){
    const m=(l+r)/2;
    if(cdf(m)<p)l=m;
    else r=m;
  }
  return (l+r)/2;
}
const prime=(h,a)=>z(h)-z(a);
near(prime(.78,.22),1.5443864284,1e-8);
near(prime(.67,.33),.8798263313,1e-8);
near(prime(.37038,.03038),prime(.78,.22),1e-5);
near((1+.37038-.03038)/2,.67);
near(-.5*(z(.37038)+z(.03038)),1.10304,1e-5);
console.log('Psychophysics pack passed. Conditional forecasts',f.constant.toFixed(4),f.mixture.toFixed(4),'observed',held[2]);
