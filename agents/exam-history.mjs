// D1. Disposable pre-expansion records only. No browser state or network needed.
import assert from 'node:assert/strict';
import './academy-check.mjs';

const {blank,validate}=StudyCore;
const {courses,units}=StudyProgram;
const {milestones,unit}=Degree;
const at=1700000000000;
const coursesBefore=courses.map(c=>({
  course:c.id,at,answers:c.units.map(id=>unit(id).tasks[2][1])
}));
const milestonesBefore=milestones.map(m=>({
  course:m.id,at,answers:m.tasks.map(t=>t[1])
}));
const historical={...blank(),version:'1.7.0',exams:[...coursesBefore,...milestonesBefore]};
const before=structuredClone(historical);
validate(historical);
for(const c of courses) c.units.push('extra-unit-in-memory');
for(const m of milestones) m.tasks.push(['Additional task',3,'A new key.']);
try {
  assert.doesNotThrow(()=>validate(historical),'Changing lengths must not break historical backups');
} finally {
  for(const c of courses) c.units.pop();
  for(const m of milestones) m.tasks.pop();
}
assert.deepEqual(historical,before);

const {forms,lessons,attempt,grade,score,transfer,practice}=ExamForms;
const migrated=validate(historical);
const copy=x=>JSON.parse(JSON.stringify(x));
const roundtrip=data=>assert.deepEqual(validate(copy(data)),data);
roundtrip(migrated);
assert.equal(migrated.exams.length,25);
assert.equal(new Set(migrated.exams.map(r=>r.form)).size,25);
assert(Object.isFrozen(forms));
const keys=new Set();
for (const [i,r] of migrated.exams.entries()) {
  assert.equal(r.source,'1.7.0');
  assert.deepEqual(r.answers,historical.exams[i].answers);
  assert.equal(r.at,at);
  assert.equal(r.items.length,r.answers.length);
  assert(grade(r).every(Boolean));
  for (const item of forms[r.form].items) {
    assert(!keys.has(item.id));
    keys.add(item.id);
    assert(Object.isFrozen(item.task));
  }
  const current=attempt(r.course,r.answers.slice(),'A new defense',at+1);
  assert.deepEqual(current.items,r.items);
  current.answers[0]+=1;
  assert.deepEqual(grade(current),r.answers.map((_,i)=>i!==0));
  roundtrip({...migrated,exams:[r,current]});
}
assert.equal(keys.size,90);
for (const u of units) {
  assert.deepEqual(lessons[u.id].practice,u.tasks.slice(0,2),'Issue a new practice version for '+u.id);
  assert.equal(lessons[u.id].lab,u.lab);
}
const m=milestones[0];
const c=courses[0];
const legacy=migrated.exams[0];
const oldMilestone=migrated.exams[courses.length];
const first=unit('rates');
const row={at,id:'rates',form:0,value:.8,assisted:true};
const run={unit:'rates',lab:first.lab,at,prediction:'More hits',params:StudyModels.defaults(first.lab)};
const partial={...historical,results:[row],runs:[run]};
// Position and length changes must never move an old answer to another skill.
c.units.reverse();
m.tasks.reverse();
try {
  const changed=attempt(c.id,c.units.map(id=>unit(id).tasks[2][1]),'Second exam',at);
  assert.deepEqual(changed.items,legacy.items.slice().reverse());
  changed.answers[0]+=2;
  assert.equal(transfer(changed,c.units[0]),false);
  assert.equal(transfer(changed,c.units.at(-1)),true);
  const other=attempt(m.id,m.tasks.map(t=>t[1]),'Second case',at);
  assert.deepEqual(other.items,oldMilestone.items.slice().reverse());
  const mixed={...migrated,exams:[legacy,changed,oldMilestone,other]};
  roundtrip(mixed);
  first.tasks[2][1]+=10;
  first.tasks[0][1]+=10;
  m.tasks[0][1]+=10;
  assert.equal(practice(row).correct,true);
  assert.throws(()=>attempt(c.id,changed.answers,'Unregistered change',at));
  assert.throws(()=>attempt(m.id,other.answers,'Unregistered change',at));
  assert.equal(transfer(legacy,'rates'),true);
  assert(grade(oldMilestone).every(Boolean));
  assert(grade(other).every(Boolean));
  assert(grade(validate(partial).exams[0]).every(Boolean));
  assert.deepEqual(validate(partial).runs,[run]);
} finally {
  first.tasks[2][1]=forms[legacy.form].items[0].task[1];
  first.tasks[0][1]=lessons.rates.practice[0][1];
  m.tasks[0][1]=forms[oldMilestone.form].items[1].task[1];
  c.units.reverse();
  m.tasks.reverse();
}
const retiredIndex=units.indexOf(first);
courses.shift();milestones.shift();units.splice(retiredIndex,1);
try {
  const loaded=validate(partial);
  assert.deepEqual(loaded.exams,migrated.exams);
  roundtrip(loaded);
  assert(grade(oldMilestone).every(Boolean));
  assert.equal(practice(row).correct,true);
} finally {
  courses.unshift(c);milestones.unshift(m);units.splice(retiredIndex,0,first);
}
// No assumptions about which assessment definitions preceded the frozen release.
const fixture={...partial,notes:{'reason-rates':'A claim','defense-signal':'A defense','case-evidence':'A case'},
  params:{[run.lab]:run.params},code:{[first.code]:'// from a notebook'},
  plans:[{at,question:'Why?',prediction:'Higher',design:'Paired',start:1}],
  checks:[{id:'rates',at,index:0,answer:.9,confidence:80,helped:true,explanation:'Because'}]};
for (let minor=0;minor<=7;minor++) {
  const original={...copy(fixture),version:'1.'+minor+'.0'};
  if (!minor) {original.schema=1;delete original.checks;delete original.recalls;}
  const snapshot=copy(original);
  const next=validate(original);
  assert.deepEqual(original,snapshot);
  assert.equal(next.schema,2);
  assert.equal(next.version,'1.8.0');
  for (const k of ['notes','params','code','plans','runs','results','recalls','checks','searches']) {
    assert.deepEqual(next[k],original[k]||[]);
  }
  for (const [index,r] of next.exams.entries()) {
    assert.equal(r.at,at);
    assert.deepEqual(r.answers,original.exams[index].answers);
    assert.equal(r.source,original.version);
    if (minor<7) {
      assert.equal(grade(r),null);
      assert.match(score(r),/Unscored/);
      assert.equal(transfer(r,'rates'),undefined);
    }
  }
  next.exams.push(attempt('evidence',[.6,0],'New',at+1));
  roundtrip(next);
}
const [a,b]=legacy.items;
const recent=attempt('signal',legacy.answers,'Human review needed',at);
for (const r of [null,{}, {...legacy,course:'unknown'}, {...legacy,form:'__proto__'},
  {...legacy,form:'exam-v1-memory'}, {...legacy,items:[b,a,...legacy.items.slice(2)]},
  {...recent,items:[a,a,...legacy.items.slice(2)]}, {...recent,items:['other',...legacy.items.slice(1)]},
  {...recent,at:-1},{...recent,writing:123},{...recent,score:1},
  {...recent,answers:[null,...recent.answers.slice(1)]},{...recent,answers:[]},
  {...before.exams[0],answers:[0]}, {...before.exams[0],answers:[Infinity,...recent.answers.slice(1)]}]) {
  assert.throws(()=>validate({...historical,exams:[r]}));
}
for(const error of [.0005099,.00051,.0005101,-.0005099,-.00051,-.0005101]) {
  assert.equal(grade(attempt('evidence',[.6,error],'',at))[1],Math.abs(error)<.00051);
}
assert(Builder.valid({version:'1.7.0',unit:'fit',first:1,second:2,variable:'hold',prompt:'Predict'}));

// Simulated quota failure before and after copying the old record, then restart.
const key='mind-atlas-study-v1';
const backup=key+'-before-1.8.0';
const field='mind-atlas-field-campaign-v2';
const raw=JSON.stringify(fixture,null,2);
for (const failAt of [key,backup]) {
  const disk=new Map([[key,raw],[field,'separate']]);
  const storage={getItem:k=>disk.get(k)??null,setItem(k,v){if(k===failAt)throw Error('quota');disk.set(k,v);}};
  const store=StudyCore.openStore(storage,key);
  assert.equal(store.rollback(),null);
  assert.throws(()=>store.commit(store.initial),/quota/);
  assert.equal(disk.get(key),raw);
  assert.equal(disk.get(field),'separate');
  storage.setItem=(k,v)=>disk.set(k,v);
  const again=StudyCore.openStore(storage,key);
  again.commit(again.initial);
  assert.equal(again.rollback(),raw);
  const saved=disk.get(key);
  assert.deepEqual(JSON.parse(saved),again.initial);
  assert.throws(()=>again.replace({...blank(),version:'9.0.0'}));
  assert.equal(disk.get(key),saved);
  assert.deepEqual(again.replace(JSON.parse(again.rollback())),again.initial);
  disk.set(key,'changed in another tab');
  assert.throws(()=>again.replace(blank()));
  assert.throws(()=>again.commit(blank()));
  assert.equal(disk.get(key),'changed in another tab');
  assert.equal(disk.get(field),'separate');
}
assert.throws(()=>StudyCore.openStore({getItem(){throw Error('denied');}},key),/denied/);
assert.throws(()=>StudyCore.openStore({getItem(){return JSON.stringify({...blank(),version:'2.0.0'});}},key));
console.log('Exam history passed for 21 courses and four milestones, revisions, reorder, retirement, older formats, malformed rows, interruption and rollback.');
