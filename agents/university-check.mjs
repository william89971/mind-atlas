// The generated register indexes evidence. Academic judgments are made in the signed review notes.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import './academy-check.mjs';
for(const f of ['schools','specialization','reader-cases','university'])await import('../game/study/'+f+'.js');
const read=file=>readFileSync(file,'utf8');
const json=file=>JSON.parse(read(file));
const base=json('docs/handoff/continuation.json'),{courses,units}=StudyProgram;
const route=read('game/study/study.js');
const core=json('game/assets.json');
const original={},advanced={},reviews={};
for(const part of 'abcd'){
  for(const [prefix,bank,name] of [['seminars',original,'Seminars'],['advanced',advanced,'Advanced']]){
    const file=prefix+'-'+part+'.js';
    await import('../game/study/'+file);
    for(const key of Object.keys(globalThis[name]))bank[key]??=part;
    assert(core.includes('study/'+file)&&read('game/study/index.html').includes('src="'+file+'"'));
    read('docs/'+prefix.toUpperCase()+'-'+part.toUpperCase()+'.md');
    read('agents/'+prefix+'-'+part+'.mjs');
  }
  const file='docs/REVIEW-'+part.toUpperCase()+'.md';
  const data=JSON.parse(read(file).split('```json')[1].split('```')[0]);
  for(const [k,v] of Object.entries(data)){
    assert.equal(original[k],part,k);
    assert(!reviews[k]&&v.gates.length===12&&v.gates.every(g=>['met','open'].includes(g))&&v.scope&&v.evidence&&v.remaining,k);
    reviews[k]={...v,file};
  }
}
const index=json('docs/subjects.json');
const keys=a=>Object.keys(a).sort();
const check=(obj,fields)=>{for(const n of fields.split(' '))assert(typeof obj[n]==='string'&&obj[n].trim(),n+' in '+obj.title);};
const sources=a=>a.map(([name,url,task])=>{
  assert(name&&task&&['https:','http:'].includes(new URL(url).protocol),name);return url;
});
const same=(a,b)=>assert.deepEqual([...a].sort(),[...b].sort());
same(keys(original),courses.map(c=>c.id));
same(keys(reviews),keys(original));
same(keys(advanced),keys(UniversityCatalog.schools));
const nodes={},seen=new Set(),stack=new Set();
function node(id,prerequisites,data){
  assert(!nodes[id]&&prerequisites.every(x=>x!==id),id);
  nodes[id]={prerequisites,...data};
}
function walk(id){
  if(seen.has(id))return;
  assert(nodes[id]&&!stack.has(id),'Broken prerequisite or cycle at '+id);
  stack.add(id);nodes[id].prerequisites.forEach(walk);stack.delete(id);seen.add(id);
}
function paper(id){
  const url='#response/'+id;
  return {first:'paper-v1-'+id+'-initial',initialRoute:url,later:'paper-v1-'+id+'-delayed',delayedRoute:url+'/delayed',delayDays:7,review:'human',result:'no automatic credit'};
}
const catalog=base.courses.map(c=>{
  const a=Seminars[c.id], part=original[c.id], review=reviews[c.id];
  check(a,'title question preparation project rubric');
  const readerSample=a.sections[0].unit;
  assert(ReaderCases[readerSample]?.length===3&&ReaderCases[readerSample].every(x=>x.trim()));
  assert.equal(Object.keys(ReaderCases).length,courses.length);
  same(c.units,a.sections.map(t=>t.unit));
  same(c.units,courses.find(x=>x.id===c.id).units);
  for(const t of a.sections){
    check(t,'title teach worked predict investigate check repair independent solution delayed standard');
    const u=Degree.unit(t.unit);
    assert.equal(University.section(t.unit),t);
    assert.notEqual(t.independent,t.delayed);
    assert(index.evidence[t.unit]?.assessment==='#response/'+t.unit+'/delayed',t.unit);
    node(t.unit,Campus.needs(u),{course:c.id,objective:u.objective,teaching:'#reading/'+t.unit,
      investigation:'#unit/'+t.unit+'/'+c.id+'/experiment',exampleAndCriteria:'docs/subjects.json#/evidence/'+t.unit,
      case:paper(t.unit),diagnostic:Assessment.bank[t.unit]?'diagnostic:'+t.unit:null,review:review.file});
  }
  const carried=['calculuslab','intro'].includes(c.id);
  return {id:c.id,readerSample,status:'partial',priorDecision:carried?'bounded design only, see docs/COMPLETION-014.md':c.status,
    project:'#research/'+c.id,exam:'#exam/'+c.id,units:c.units,originalTeachingGap:c.teachingGap,originalAssessmentGap:c.assessmentGap,
    sources:sources(a.sources),test:'agents/seminars-'+part+'.mjs',review};
});
assert.equal(keys(nodes).length,units.length);
const schools=Object.entries(UniversityCatalog.schools).map(([id,s])=>{
  const a=Advanced[id],part=advanced[id];
  check(a,'title project rubric defense standard');
  check(s,'title lesson task key concept worked limit predict gap');
  for(const c of s.courses.split(' '))assert(Seminars[c],c);
  const entry='school-'+id;
  node(entry,[],{teaching:'#school/'+id,example:s.worked,investigation:s.predict,rubric:s.key,independent:s.task,sources:sources([s.source])});
  for(let bits=0;bits<2**s.controls.length;bits++){
    const inputs=s.controls.map((c,i)=>c[1+((bits>>i)&1)]);
    for(const v of Object.values(s.calculate(inputs)))assert(typeof v==='number'?Number.isFinite(v):typeof v==='string'&&!/NaN|Infinity/.test(v),id+' '+v);
  }
  let previous=entry;
  a.stages.forEach((t,i)=>{
    check(t,'title teach example problem solution hint');
    assert(t.answer===null||Number.isFinite(t.answer)&&t.unit);
    const code='specialization-v1-'+id+'-'+i;
    node(code,i?[previous]:[entry,...a.needs],{teaching:'#specialize/'+id,objective:t.title,
      evidence:'game/study/advanced-'+part+'.js · Advanced.'+id+'.stages['+i+']',task:t.problem,check:t.answer===null?'reader':'absolute error below 0.00051',kind:'practice'});
    previous=code;
  });
  node(entry+'-project',[previous],{project:a.project,rubric:a.rubric,case:paper(entry)});
  return {id,status:'partial',entry,progression:a.stages.map(t=>t.title),advanced:'#specialize/'+id,project:entry+'-project',remaining:s.gap,
    sources:sources(a.sources),test:'agents/advanced-'+part+'.mjs',review:'docs/ADVANCED-'+part.toUpperCase()+'.md'};
});
const programs=Object.entries(UniversityCatalog.programs).map(([id,[title,areas,needs,project,rubric]])=>{
  const code='pathway-'+id;
  assert(UniversityCatalog.defenses[id]?.length===2);
  node(code,[...needs.split(' '),...areas.split(' ').map(x=>'school-'+x)],{title,project,rubric,case:paper(code),review:'human'});
  return {id,status:'partial',route:'#pathway/'+id,node:code};
});
keys(nodes).forEach(walk);
assert(schools.length===8&&programs.length===7);
for(const f of ['schools','specialize','response','pathway','reading','downloads','research','school','preparation'])assert(route.includes(f+':'));
const packs={};
for(const [,id,digest] of read('game/study/university.js').matchAll(/(\w+):\['[^']+','([0-9a-f]{64})'\]/g)){
  const file='game/packs/'+id+'.json', bytes=readFileSync(file),a=json(file);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),digest);
  check(a,'title source task investigate answer extension url');
  assert(a.rows.length&&a.rows.every(x=>x.length===a.columns.length));
  packs[id]={file,digest,bytes:bytes.length,source:a.url};
}
assert(packs.observers&&packs.markets);
const audit=json('docs/requirements.json');
const requirements=[...base.directive,...base.refinements,...base.approvedDefaults.map((requirement,i)=>({id:'A'+(i+1),requirement}))].map(({id,title,requirement})=>{
  const [evidence,remaining]=audit[id];
  assert(read(evidence)&&remaining,id);
  return {id,requirement:title||requirement,status:'partial',evidence,remaining};
});
assert.equal(requirements.length,58);
const gates=read('HANDOFF.md').split('## 31. Apply a strict academic completion contract')[1].split('Apply this contract')[0].split('\n').filter(x=>/^\d+\./.test(x));
assert.equal(gates.length,12);
const register={base:'517ee7f64ff76dcea40bc15624a06c52bd15311b',version:StudyProgram.version,reviewDate:'2026-12-18',reviewer:'Codex internal author and cross-agent QA',
 phase:'Course remediation, school pilots and verification',execution:'docs/execution.jsonl',technicalEvidence:'docs/VERIFICATION.md',
 academicEvidence:'Course and school review files describe selected checks. All expanded scopes require further validation.',
 independentReview:'pending',learnerOutcomes:'unmeasured',gates,decision:'Any open, missing or unverified gate blocks advancement. The prior bounded decisions do not extend to the new material.',
 next:'Begin with signal in the course array. Address open gates and collect adversarial reader judgments on joint model comparisons.',
 defects:base.defects.map(({id,title})=>({id,title,status:'regression-tested',evidence:id==='D1'?'docs/EXAM-HISTORY.md':'docs/DIAGNOSTICS.md'})),
 requirements,courses:catalog,schools,programs,packs,subjects:'docs/subjects.json',nodes};
const file='docs/completion.json',output=JSON.stringify(register,null,2)+'\n';
if(process.argv.includes('--write'))writeFileSync(file,output);
else assert(output===read(file),'Register drift. Review the changes before regenerating with --write.');
console.log('Validated all prerequisite paths across',seen.size,'nodes,',requirements.length,'requirements,',catalog.length,'course decisions and',keys(packs).length,'optional pack hashes.');
