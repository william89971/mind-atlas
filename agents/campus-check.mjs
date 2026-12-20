import assert from 'node:assert/strict';
const {labs,defaults}=StudyModels,{blank,validate}=StudyCore;
const run=(k,p={})=>labs[k].run({...defaults(k),...p});
const near=(x,y,t=1e-8)=>assert(Math.abs(x-y)<t,x+' != '+y);
const data=blank(),g=Campus.graph(data);
assert.equal(Campus.departments.length,6);
assert.equal(Campus.centers.length,8);
for(const [,,...links] of Campus.centers)assert.equal(links.length,6);
for(const [,ids,,lab] of Campus.departments){
  assert(labs[lab]);for(const k of ids.split(' '))assert(g.courses.some(c=>c.id===k));
}
assert.deepEqual(new Set(g.programs.berkeley),new Set(g.courses.map(c=>c.id)));
for(const u of StudyProgram.units){
  const path=[...Campus.visit(u)];
  assert.equal(path.at(-1),u.id);
  for(const k of Campus.needs(u))assert(path.includes(k));
}
assert.throws(()=>Campus.visit({id:'bad',requires:['missing']}));
const prereq=CollegeCatalog.dependencies.relax;
CollegeCatalog.dependencies.relax=['hebb'];
assert.throws(()=>Campus.visit(Degree.unit('relax')));
CollegeCatalog.dependencies.relax=prereq;
data.notes.focus='neuralmath';
assert.equal(Degree.plan(data).u.id,'ions');
data.notes.duration='120';assert.equal(Degree.plan(data).steps.reduce((a,[m])=>a+m,0),120);
const old={...blank(),version:'1.2.0'};
old.results=Array.from({length:5001},(_,i)=>({at:i,value:.8,form:0,id:'rates'}));
assert.equal(validate(old).results.length,5001);
assert(Builder.valid({unit:'ions',version:'1.2.0',first:4,second:5,variable:'outside',prompt:'Which direction?'}));
assert(!Builder.valid({unit:'slope',version:'1.2.0',first:4,second:5,variable:'a',prompt:'Which direction?'}));
for(const id of ['rates','relax']){
  const sample=blank();
  for(let index=0;index<=22;index++){
    const [q,answer,d]=Assessment.item(id,index);
    sample.checks.push({id,index,at:index*Assessment.week,helped:false,answer,explanation:'',confidence:80});
    const r=Assessment.record(sample,id);
    if(answer===d)assert(r.ambiguous&&!r.delayed,q);
  }
  const r=Assessment.record(validate(sample),id);assert(r.repeat&&!r.delayed);
}
// Independent answer expressions for the new course exams, in authored order.
const solutions={
  calculuslab:[5-(21-5)/(9-1),20+.4*20/4,3*(6/2)**2,.2*(17-2)],
  informationlab:[(.35-.25)/(1-2*.25),1/28,Math.log2(4),20*(.8-.6)],
  vectors:[.8/4,1-6,4/2,8*(-.5)**3],
  neuralmath:[Math.log(32),8*Math.exp(-1),2*2.25,.1*2*(1-4)],
  decisions:[.3**2,Math.ceil(.31/.1)*.1,(4+3)/5,2/.5],
  estimation:[.7-8/40,6/(6+4),120/20,1.96*.05],
  collective:[8/2,8-(8+2)/2,1/2,3*.8*.8*.2],
  parsinglab:[7-1,5+3,6*5*4/6],
  choice:[64/4-10,50-Math.sqrt(100)**2/4,(3-8)/5]
};
for(const [k,answers] of Object.entries(solutions)){
  const c=Degree.sequence.find(c=>c.id===k);assert.equal(c.units.length,answers.length);
  c.units.forEach((id,i)=>near(Degree.unit(id).tasks[2][1],answers[i]));
}
for(const [id,lab] of Object.entries(labs).filter(([,l])=>l.plot)){
  for(const [k,[,min,max,step]] of Object.entries(lab.controls)){
    for(const v of [NaN,Infinity,min-step,max+step,min+step/2])assert.throws(()=>run(id,{[k]:v}),RangeError);
    for(const v of [min,max])assert.deepEqual(run(id,{[k]:v}),run(id,{[k]:v}));
  }
}
near(run('curve',{a:2,b:3,t:2}).total,12);
near(run('curve',{a:2,b:3,t:2}).secant,13.5);
for(let prior=0;prior<=100;prior+=5)for(let flip=0;flip<=100;flip+=5){
  const [,entropy,mi]=run('channel',{prior,flip}).point;
  assert(mi>=-1e-10&&mi<=entropy+1e-10);near(mi,run('channel',{prior,flip:100-flip}).point[2]);
}
near(run('channel',{prior:50,flip:10}).point[2],.53100440641);
near(run('projection',{x:2,y:-1,target:3,a:0,b:0}).rows[1][3],1.125);
const trace=run('solver',{h:5,tau:2}).rows;near(trace[2][1],-95);
near(trace[2][2],-50-20/Math.exp(5));
assert(run('solver',{h:1}).rows.at(-1)[3]<run('solver',{h:2}).rows.at(-1)[3]);
near(run('association',{a:1,b:0,rate:.2}).rows[1][5],.575);
near(run('association',{a:1,b:0,rate:.2}).rows[1][6],.475);
assert.equal(run('diffusion',{drift:0,noise:0}).timeout,100);
near(run('diffusion',{drift:1,noise:0,bound:1}).rt,1);
const scaled=v=>run('diffusion',{drift:v,noise:v,bound:v}).trials;
assert.deepEqual(scaled(.5),scaled(1));
const p={...defaults('diffusion'),drift:0,noise:0,n:20};
const result=DecisionBench.analyze(p,{...p,drift:1},'upper');
near(result.delta,1);near(result.se,0);near(result.probability,2/2**20);
assert.throws(()=>DecisionBench.analyze(p,{...p,n:40},'time'));
const mixed=DecisionBench.analyze(defaults('diffusion'),{...defaults('diffusion'),bound:1.5},'time');
near(mixed.delta,mixed.b.rt-mixed.a.rt);
assert(mixed.rows.every(r=>r.at(-1)>=0));
assert.deepEqual(run('strata').point,[20,-14,10,48,62]);
for(const r of run('walk').rows)near(r[3],20);
for(let words=2;words<=10;words++){
  const chart=run('chart',{words,limit:10}),n=chart.rows.at(-1)[3];
  assert.equal(n,[1,2,5,14,42,132,429,1430,4862][words-2]);
  assert.equal(run('chart',{words,limit:1}).rows.at(-1)[3],1);
  const outputs=new Set(Array.from({length:n},(_,i)=>Instruments.tree(chart,i).split('</svg>')[1]));
  assert.equal(outputs.size,n);
}
assert.deepEqual(run('utility').point,[50,4,5,32]);
console.log('Campus passed graph, migration, repeat protection, new exam keys, boundary and numerical tests, paired inference and parse enumeration.');
