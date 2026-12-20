// Read-only characterization of the supplied 0.14.0 release.
// From the repository root: node docs/handoff/check-baseline.mjs .
import assert from 'node:assert/strict';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const root=resolve(process.argv[2]||'.');
const file=p=>join(root,p);
const version=JSON.parse(readFileSync(file('package.json'),'utf8')).version;
assert.equal(version,'0.14.0','Use the unchanged 0.14.0 release tree');
const lines=readFileSync(new URL('./SHA256SUMS',import.meta.url),'utf8').trimEnd().split('\n');
assert.equal(lines.length,181);
for(const row of lines){
  const name=row.slice(66);
  assert.equal(createHash('sha256').update(readFileSync(file(name))).digest('hex'),row.slice(0,64),name);
}
process.chdir(root);
await import(pathToFileURL(file('agents/academy-check.mjs')).href);
const {courses,units}=StudyProgram;
assert.equal(courses.length,21);
assert.equal(units.length,82);
const rejected=[],diagnostics=[],collisions=[];
for (const c of courses){
  const saved=StudyCore.blank();
  saved.exams=[{at:1700000000000,course:c.id,answers:c.units.map(id=>Degree.unit(id).tasks[2][1])}];
  StudyCore.validate(structuredClone(saved));
  // Simulate a change to exam length, exclusively in memory.
  c.units.push('extra-unit-in-memory');
  try {StudyCore.validate(structuredClone(saved));}
  catch(e){rejected.push({course:c.id,message:e.message});}
  finally {c.units.pop();}
}
for(const {id} of units){
  const forms=Array.from({length:44},(_,i)=>Assessment.item(id,i));
  const unique=new Set(forms.map(row=>row[0])).size;
  const repeats=forms.slice(0,22).every(([q],i)=>forms[i+22][0]===q);
  diagnostics.push({id,unique,repeats});
  forms.slice(0,22).forEach(([question,correct,misconception],index)=>{
    if(Math.abs(correct-misconception)<.00102)
      collisions.push({id,index,question,correct,misconception});
  });
}
const report={version,verifiedFiles:lines.length,rejected,diagnostics,collisions};
assert.equal(rejected.length,21);
assert.equal(diagnostics.filter(x=>x.repeats).length,82);
assert.equal(diagnostics.filter(x=>x.unique===11).length,34);
assert.equal(diagnostics.filter(x=>x.unique===22).length,48);
assert.equal(collisions.length,12);
assert.deepEqual([...new Set(collisions.map(x=>x.id))].sort(),['bayes','bounds','control','crossroads','rates','savings']);
console.log('BEGIN BASELINE EVIDENCE');
console.log(JSON.stringify(report,null,2));
