import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import vm from 'node:vm';
const root=new URL('../game/',import.meta.url);
const read=file=>readFileSync(new URL(file,root),'utf8');
const assets=JSON.parse(read('assets.json'));
assert.equal(new Set(assets).size,assets.length);
for(const f of assets) assert(read(f).length);
for(const f of readdirSync(new URL('study/',root))) assert(assets.includes('study/'+f),f+' not available offline');
const context={window:{}};
for(const file of ['ga-kernel.js','rules.js']) vm.runInNewContext(read(file),context);
const kernel=context.window.GAKernel(context.window.GAME_RULES).api;
const requirements=JSON.parse(read('../requirements.json')).requirements;
for(const {id,check} of requirements) {
  kernel.reset(check.seed);
  for(const action of check.script) assert(kernel.step(action),id+' illegal '+action);
  assert(vm.runInNewContext(check.expect,{s:kernel.state()},{timeout:500}),id);
}
console.log(requirements.length,'frozen Game-Anything requirements passed');
for(const file of ['models','iris','program','terms','code','search','retention','memory','recall','assessment','sources','foundation-labs','projects','foundations','introduction','neuroscience','language','philosophy','culture','psychology','intelligence','practicum','instruments','college','implementations','quantitative','computational','inference','collective','standards','research-sources','research-models','research-code','path-models','pathways','decoding','causes','origins','workshops','ethics','depth','degree','exam-forms','core','campus','bench']) await import('../game/study/'+file+'.js');
const {validateCourse,validate,blank,day,progress,recommend}=StudyCore;
const {detect,defaults,quantile,phi,posterior,wilson,parseCSV,confusion,labs}=StudyModels;
const {units}=StudyProgram;
validateCourse(StudyProgram);
for(const [term,definition,question,target,ref] of StudyTerms) {
  assert(term&&definition&&question&&units.some(u=>u.id===target)&&Object.hasOwn(StudyProgram.papers,ref));
}
assert.equal(new Set(StudyTerms.map(t=>t[0])).size,StudyTerms.length);
const bad=structuredClone(StudyProgram);
bad.units[0].requires=['learning'];
assert.throws(()=>validateCourse(bad));
const close=(a,b,tol=1e-6)=>assert(Math.abs(a-b)<tol,a+' vs '+b);
close(phi(1),.841344746);
close(quantile(.975),1.959963985,1e-5);
close(posterior(.1,.8,.1),80/170);
close(wilson(10,10)[0],.7224672);
close(wilson(0,10)[1],.2775328);
assert.throws(()=>wilson(0,0));
const p=defaults('detect'), r=detect(p);
assert.deepEqual(r,detect(p));
const sim=StudyModels.repeatHits(p);
assert.equal(sim.draws.length,200);
assert.deepEqual(sim,StudyModels.repeatHits(p));
close(sim.truth,r.h);
assert.equal(sim.coverage,sim.draws.filter(v=>v.lo<=r.h&&r.h<=v.hi).length);
const width=trial=>trial.draws.reduce((sum,v)=>sum+v.hi-v.lo,0)/200;
assert(width(StudyModels.repeatHits({...p,n:200})) < width(sim));
const stricter=detect({...p,cut:1.8});
assert(stricter.H<=r.H && stricter.F<=r.F && stricter.h<r.h && stricter.f<r.f);
const balanced=detect({...p,prior:50}); close(balanced.optimal,p.signal/2);
const optimum=detect({...p,cut:r.optimal});
assert(optimum.risk<r.risk);
const extreme=confusion([[0,-2],[1,3]],0); assert(Number.isFinite(extreme.d));
assert.deepEqual(parseCSV('signal,score\n0,0\n1,2'),[[0,0],[1,2]]);
for(const broken of ['a,b','signal,score\n0,2','signal,score\n0,\n1,NaN','signal,score\n0,1\n1,1,2']) assert.throws(()=>parseCSV(broken));
assert.equal(IrisLengths.length,100);
for(let fold=0;fold<5;fold++) {
  const v=labs.iris.run({fold,cut:5});
  assert.equal(v.pos,10);assert.equal(v.neg,10);assert.equal(v.train.pos+v.train.neg,80);
}
const pulse=labs.pulses.run(defaults('pulses'));
close(pulse.trace[8],.65*(1+Math.exp(-.5)));assert.deepEqual(pulse.spikes,[8]);
assert.equal(labs.rival.run(defaults('rival')).agree,true);
close(labs.word.run({...defaults('word'),money:80}).probability,.3);
const group=labs.crowd.run(defaults('crowd'));
close(group.before.mean,group.after.mean);close(group.before.spread*.6,group.after.spread);
const search={at:1,n:20,rare:10,size:24,seed:320,prediction:'fewer',answers:[]};
const draws=SearchStudy.trials(search);
assert.deepEqual(draws,SearchStudy.trials(search));
assert.equal(draws.filter(t=>t.target>=0).length,12);
search.answers=draws.map(t=>Number(t.target>=0));
assert(SearchStudy.results(search).every(s=>s.H===1&&s.F===0));
const state=blank(), u=units[0], t=Date.UTC(2026,1,1);
state.searches.push(search);
assert.equal(recommend(state,units,t),u);
state.runs.push(...[p,{...p,cut:0}].map(params=>({unit:u.id,at:t,prediction:'both up',lab:'detect',params})));
state.notes['reason-rates']='Both rates rise.';
const result=(at,form,value)=>state.results.push({at,form,value,id:u.id});
result(t,0,.8);
assert.equal(recommend(state,units,t),units[1]);
result(t+1000,1,.15);
assert.equal(progress(state,u,t+day).level,1);
assert.equal(recommend(state,units,t+day),u);
result(t+day,1,.15);
assert.equal(progress(state,u,t+day).level,2);
result(t+day+1,0,0);
assert.equal(progress(state,u,t+day+1).due,t+day+600001);
assert.deepEqual(validate(JSON.parse(JSON.stringify(state))),state);
for(const patch of [{params:{detect:{seed:0}}},{version:'unknown'},{runs:[{}]},{notes:{x:42}},{searches:[{...search,n:5}]}])
  assert.throws(()=>validate({...state,...patch}));
for(const [k,[name,desc,starter,solution,tests]] of Object.entries(StudyExercises)) {
  const solve=vm.runInNewContext(solution+'; solve');
  for(const [args,expected] of tests) {
    const result=solve(...structuredClone(args));
    const eq=(a,b)=>Array.isArray(b)?a.length===b.length&&b.every((v,i)=>eq(a[i],v)):Math.abs(a-b)<1e-6;
    assert(eq(result,expected),k+' '+JSON.stringify(result));
  }
}
console.log('Validated offline manifest, syllabus, six models, search, code answers, intervals, backups and delayed practice.');
