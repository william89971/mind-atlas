import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
for (const f of ['models','iris','program','terms','code','search','retention','memory','recall','assessment','sources','foundation-labs','projects','foundations','introduction','neuroscience','language','philosophy','culture','psychology','intelligence','primer','practicum','instruments','college','implementations','quantitative','computational','inference','collective','standards','research-sources','research-models','research-code','path-models','pathways','decoding','causes','origins','workshops','ethics','depth','degree','exam-forms','core','campus','bench','academy','builder']) {
  await import('../game/study/'+f+'.js');
}
const {blank,validate}=StudyCore;
const {units,papers,version}=StudyProgram;
const close=(a,b,tol=1e-7)=>assert(Math.abs(a-b)<tol,a+' vs '+b);
const hasUnit=k=>units.some(u=>u.id===k);
const schema=JSON.parse(readFileSync(new URL('../schemas/assignment.json',import.meta.url)));
const lesson=JSON.parse(readFileSync(new URL('../schemas/lesson.json',import.meta.url)));
for(const u of units) {
  assert(lesson.required.every(key=>Object.hasOwn(u,key)));
  assert(Builder.route(u).at(-1)===u);
  assert(Object.hasOwn(Assessment.bank,u.id));
  for(let i=0;i<22;i++) {
    const [question,answer,distractor,tip,worked]=Assessment.item(u.id,i);
    assert(question&&Number.isFinite(answer)&&Number.isFinite(distractor)&&tip&&worked);
    assert(Assessment.correct({id:u.id,index:i,answer}));
  }
}
for(const [x,y,s] of Academy.connections) assert(hasUnit(x)&&hasUnit(y)&&s);
for(const [,,,k,id] of Academy.history) assert(papers[k]&&hasUnit(id));
for(const [,,,,x,y,refs] of Object.values(Academy.disputes)) assert(hasUnit(x)&&hasUnit(y)&&refs.every(k=>papers[k]));
const a={version,unit:'fit',prompt:'Which prediction?',variable:'hold',first:1,second:7};
assert.equal(schema.properties.version.const,version);
assert.deepEqual(schema.required.sort(),Object.keys(a).sort());
assert(Builder.valid(a));
for(const patch of [{first:1.1},{second:1},{second:8},{unit:'constructor'},{variable:'__proto__'},{prompt:' '},{source:'untrusted'},{version:'future'}]) {
  assert(!Builder.valid({...a,...patch}));
}
const data=blank();
data.runs.push(...Builder.runs(a,'I expect a reversal.',0));
assert.deepEqual(data.runs.map(r=>r.params.hold),[1,7]);
const {checks,recalls,...old}=blank();
old.schema=1;
old.version='1.0.0';
old.notes.project='original';
assert.equal(validate(old).notes.project,'original');
assert.equal(old.schema,1);
assert.throws(()=>validate({...old,checks:[]}));
const r={at:1000,id:'savings',answer:.7,index:0,confidence:90,explanation:'remaining',helped:false};
data.checks.push(r);
assert(!Assessment.correct(r));
assert.match(Assessment.feedback(r),/time still needed/);
close(Assessment.calibration([r]).brier,.81);
assert(Assessment.record(data,r.id,1000+Assessment.week).ready);
assert(!Assessment.record(data,r.id,999+Assessment.week).ready);
data.checks.push({...r,at:1000+Assessment.week,index:1,answer:.6});
assert.equal(Assessment.record(data,r.id).state,'Delayed calculation passed');
assert.throws(()=>validate({...data,checks:[{...r,confidence:101}]}));
assert.throws(()=>validate({...data,checks:[{...r,index:2}]}));
assert.throws(()=>validate({...data,checks:[{...r,explanation:[]}]}));
close(Retention.exp(3,Math.LN2/3),.5);
close(Retention.power(8,.5),1/3);
assert.deepEqual(Retention.series,[[.472,.373,.276,.317,.23,.168,.041],[.582,.442,.358,.337,.278,.254,.211]]);
// Independent scalar minimization in Python over the published input produced these values.
[[.0639424603,.0500070262],[.1164248586,.0420720065]].forEach((pair,person)=>{
  const cv=Retention.cross(person);
  pair.forEach((target,i)=>close(cv[i],target));
  for(let hold=1;hold<=7;hold++) {
    const o=Retention.fit({person,hold,mode:1}),y=o.y.slice();
    y[hold-1]=900;
    const e=Retention.estimate(Retention.exp,y,hold-1);
    assert.equal(e.rate,o.e.rate);assert.equal(e.a,o.e.a);
    assert.equal(o.rows.filter(row=>row[2]).length,1);
  }
});
const original=Retention.fit(StudyModels.defaults('retention'));
close(original.e.test,.0395626373);close(original.p.test,.1001454679);
const reversal=Retention.replay({old:2,newer:2,fast:1,slow:.5,rehearse:0});
close(reversal.a,0);close(reversal.b,.1875);
const six=[0,1,2,3,4,5],perfect=Recall.randomization([1,1,1,1,1,1,0,0,0,0,0,0],six);
assert.deepEqual(perfect.histogram,[1,0,36,0,225,0,400,0,225,0,36,0,1]);
close(perfect.p,2/924);
for(let seed=1;seed<100;seed++){
  const plan=Recall.schedule(seed);
  assert.deepEqual(plan,Recall.schedule(seed));
  for(const [k,v] of Object.entries(plan)) assert.equal(new Set(v).size,k==='retrieve'?6:12);
}
const session={at:123,seed:139,prediction:'retention',delay:60,studied:0,practice:[],scores:[],start:null,end:null};
data.recalls.push(session);
for(let i=0;i<24;i++) {Recall.advance(session,'',124);validate(data);}
assert.equal(Recall.stage(session,60123),'wait');
Recall.advance(session,'ignored',60123);
assert.equal(session.scores.length,0);
for(let i=0;i<12;i++) Recall.advance(session,'',60124);
assert.equal(Recall.analyze(session).p,1);
assert.deepEqual(validate(structuredClone(data)),data);
for(const patch of [{seed:0},{studied:1},{end:124},{practice:[1,1,1]},{delay:-1},{scores:[9]}]) {
  assert.throws(()=>validate({...data,recalls:[{...session,...patch}]}));
}
console.log('Academy contracts, graph links, migrations, diagnostic forms, fitted models, randomization, timing and invalid records passed.');
await import('./foundations-check.mjs');
await import('./campus-check.mjs');
await import('./depth-check.mjs');
await import('./path-check.mjs');
