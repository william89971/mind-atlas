// Executed from academy-check after loading the entire course registry.
import assert from 'node:assert/strict';
const {units,courses,papers}=StudyProgram;
const {labs,defaults}=StudyModels;
const run=(lab,options={})=>labs[lab].run({...defaults(lab),...options});
const near=(x,y)=>assert(Math.abs(x-y)<1e-7,x+' != '+y);
const {plan,weekly,unit,course,milestones,threads}=Degree;
const {blank,validate,day}=StudyCore;
assert.equal(courses.length,new Set(Degree.sequence.map(c=>c.id)).size);
for(const [, ,keys] of threads) for(const k of keys.split(' ')) assert(unit(k));
for(const [,ids] of Primer.concepts) for(const k of ids.split(' ')) assert(unit(k));
for(const c of courses) {
  const [,k,,,header,rows]=Practicum.cases[c.id];
  assert(c.units.includes(k)&&rows.every(row=>row.length===header.length));
}
for(const m of milestones) {
  assert(new Set(m.units.map(k=>course(k).id)).size>=3);
  assert(m.tasks.every(([q,y,h])=>q&&Number.isFinite(y)&&h));
}
for(const [k,ext] of Object.entries(Foundations.extensions)) {
  const u=unit(k);
  assert(ext.course===course(k).id&&u.ideas.length>=3&&u.refs.length>=2,k);
  assert(StudyTerms.some(t=>t[3]===k)&&Academy.connections.some(t=>t[0]===k),k);
  assert(u.ideas.every(([name,explanation])=>name.length>3&&explanation.length>=100),k);
  assert(u.refs.every(ref=>papers[ref][2].startsWith('https://')||ref==='rl'),k);
  assert.equal(new Set(u.tasks.map(t=>t[0])).size,3);
  for(const x of [0,1,2,3,4]) {
    const [q,a,d,h,work]=Assessment.item(k,x);
    assert(!q.includes('undefined')&&h&&work&&Number.isFinite(a)&&Number.isFinite(d));
  }
}
assert.equal(run('membrane',{inside:100,outside:10,leak:0}).ek,-61.5);
near(run('membrane',{inside:100,outside:10,leak:10}).v,-49.35);
const syn={sites:5,prob:100,weight:1,inhibit:0};
near(run('junction',syn).rows[0][2],-700/15);
near(run('junction',{...syn,inhibit:5}).rows[0][2],-52.5);
assert.equal(run('junction',{...syn,inhibit:5}).hits,0);
assert.equal(run('junction',syn).hits,60);
assert.deepEqual([1,2,3,4].map(argument=>run('logic',{argument}).count),[0,1,0,1]);
near(run('grammar',{prior:25}).posterior,.5);
near(run('sound',{boundary:30}).prob,.5);
near(run('transmit',{flip:0,majority:100}).rows[1][2],.648);
assert(run('transmit',{start:0,flip:0}).rows.every(r=>r[1]===0));
assert.equal(run('policy',{epsilon:0}).b,0);
assert.equal(run('coding').agree,3);
assert.equal(run('coding',{a:1,b:1}).agree,10);
near(run('forecast').loss,.21);
near(run('forecast',{easy:90,hard:50}).loss,.17);
near(run('forecast',{easy:50,hard:90}).loss,.33);
const scan=run('selection',{size:6,time:40,base:300,target:100,budget:420});
assert.deepEqual(scan.last,[6,440,340,.5]);
for(let w=-3;w<=3;w+=.5) for(let v=-3;v<=3;v+=.5) for(let bias=-4;bias<=4;bias+=.5) {
  const r=run('xor',{w,v,bias});
  assert(r.correct<4&&r.rows.every(row=>row[2]===row[6]));
}
for(const [id,l] of Object.entries(labs)) {
  for(const index of [1,2,4]) {
    const p=Object.fromEntries(Object.entries(l.controls).map(([k,v])=>[k,v[index]]));
    const r=l.run(p);
    assert.deepEqual(l.run(p),r,id);
    JSON.stringify(r,(_,v)=>{if(typeof v==='number') assert(Number.isFinite(v),id);return v;});
    if(l.csv) assert(r.rows.every(row=>row.length===l.csv.split(',').length),id);
    if(l.figure) assert(!/undefined|NaN|Infinity/.test(l.figure(p,r)),id);
  }
}
const data=blank(),t=new Date(2026,11,10,12).getTime();
assert.equal(plan(data,t).u.id,'crossroads');
data.notes.focus='neuro';
for(const m of [15,30,60,90]) {
  data.notes.duration=String(m);
  assert.equal(plan(data,t).steps.reduce((s,r)=>s+r[0],0),m);
}
data.notes['predict-vesicles']='needs support';
assert.equal(plan(data,t).gaps.length,2);
assert.equal(plan(data,t).u.id,'ions');
data.results.push({id:'ions',form:0,value:-61.5,at:t});
assert.equal(plan(data,t).u.id,'ions');
assert.match(plan(data,t).why,/two settings/);
for(const outside of [4,8]) data.runs.push({unit:'ions',lab:'membrane',at:t,prediction:'Less negative',params:{...defaults('membrane'),outside}});
data.notes['reason-ions']='The gradient falls.';
assert.equal(plan(data,t).u.id,'impulses');
assert.equal(plan(data,t+day).u.id,'ions');
assert.equal(weekly(data,t).days,1);
data.exams.push(ExamForms.attempt('evidence',[.6,0],'Synthetic defense',t));
assert.deepEqual(validate(structuredClone(data)),data);
assert.throws(()=>validate({...data,exams:[{at:t,course:'independent',answers:[]}]}));
const old={...blank(),version:'1.1.0'};
old.results=[{id:'rates',form:0,value:.8,at:t}];
assert.deepEqual(validate(old).results,old.results);
assert.equal(validate(old).version,'1.8.0');
assert.equal(old.version,'1.1.0');
assert(Builder.valid({version:'1.1.0',unit:'fit',first:1,second:2,variable:'hold',prompt:'Predict'}));
console.log('Foundations passed graph, content structure, model and numerical checks, scheduling, integrated exams and migrations.');
