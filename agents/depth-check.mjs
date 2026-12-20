import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const close=(x,y,d=1e-8)=>assert(Math.abs(x-y)<d, x+' versus '+y);
const hasUnit=k=>StudyProgram.units.some(u=>u.id===k);
const migrated=StudyCore.validate({...StudyCore.blank(),version:'1.3.0',notes:{example:'retain'}});
assert.equal(migrated.notes.example,'retain');
assert.equal(migrated.version,StudyProgram.version);
const keys={
 neuro:[[300e-12*50e6*1e3,1e3/(Math.ceil(8.2/2)*2+5),1000/250],[200e6*50e-12*1e3,1000/(8*Math.LN2+4),Math.floor((35+4)/10)]],
 psych:[[(530-470)-(480-410),30-44,2/16],[501+35+12,40/4,4/64]],
 computation:[[.8-.8**2,-.1*2*.25*3,(.1008-.1)/.004],[.7**2/2,1-.4*.2*.25,.3-.1]],
 mind:[[2**6,512-7**3,1],[3**3,2*7**3-512,0]],
 language:[[4*3+4,2,7/10],[17/20,1,(0+1)/2]],
 culture:[[.4*.6/6,2*.5**5,.5*.9**2],[Math.sqrt(.25/25),.8**2,2*.25*.75]]
};
for(const [,,rows] of AcademicStandards)for(const [target,ids,gap,transfer] of rows){
 assert(target&&gap&&transfer);
 if(ids)assert(ids.split(' ').every(hasUnit),ids);
}
for(const {id,model,entry,connects,program,readings,baseline:[i,j]} of Depth.index()){
 const w=Workshops[id];
 assert(AcademicStandards[i][2][j]&&StudyExercises[program]&&entry.every(hasUnit)&&connects.every(hasUnit));
 assert(readings.every(k=>StudyProgram.papers[k]));
 assert.equal(w.chapters.length,4);assert.equal(w.project.length,4);
 for(const chapter of w.chapters)assert(chapter.length===7&&chapter.every(s=>s.trim()));
 for(const [form,values] of keys[id].entries()){
   values.forEach((v,i)=>close(v,w.tests[i][form][1]));
   assert.deepEqual(Depth.score(w,{values,form}),[true,true,true]);
   assert.deepEqual(Depth.score(w,{values:values.map(v=>v+.001),form}),[false,false,false]);
 }
 const data=StudyCore.blank();
 const a={at:Date.now()-StudyCore.day*8,form:0,values:keys[id][0],confidence:80};
 data.notes['attemptlog-'+id]=JSON.stringify([a]);assert(Depth.due(data,id));
 data.notes['attemptlog-'+id]=JSON.stringify([a,{...a,form:1}]);assert(!Depth.due(data,id));
 const m=StudyModels.labs[model],p=StudyModels.defaults(model);
 assert.deepEqual(m.run(p),m.run(p));
 for(const [k,[,lo,hi,step]] of Object.entries(m.controls)){
    for(const v of [lo,hi])assert(m.run({...p,[k]:v}).rows.length);
    for(const v of [NaN,Infinity,lo-step,hi+step,lo+step/2])assert.throws(()=>m.run({...p,[k]:v}),RangeError);
 }
}
const run=(m,p={})=>StudyModels.labs[m].run({...StudyModels.defaults(m),...p});
const {signs,forward}=ResearchModels;
for(const tau of [5,10,30])for(const step of [.25,1,2])for(const pause of [0,10]){
 for(const [d,f,g] of run('frequency',{tau,step,pause}).rows){
   if(d<=10){assert.equal(f+g,0);continue}
   const t=tau*Math.log(d/(d-10));
   close(f,1000/(t+pause));close(g,1000/(Math.ceil(t/step)*step+pause));assert(g<=f+1e-8);
 }
}
assert.equal(run('conflict',{noise:0,balanced:0}).delta,10);
assert.equal(run('conflict',{noise:0,balanced:1}).delta,40);
close(signs([1,1,-1,1]),10/16);close(signs([1,2,3,0]),.25);close(signs([0,0]),1);
for(const x of [-2,0,1])for(const w of [-4,0,1])for(const v of [-3,0,4])for(const target of [0,1]){
 const loss=(u,b)=>.5*(1/(1+Math.exp(-b/(1+Math.exp(-x*u))))-target)**2;
 const r=forward(x,w,v,target),h=1e-5;
 close(r.dw,(loss(w+h,v)-loss(w-h,v))/(2*h));close(r.dv,(loss(w,v+h)-loss(w,v-h))/(2*h));
}
for(const size of [2,3]){
 const outcomes=run('witness',{size}).rows;
 const local=(2**size-1)**size, shared=outcomes.length-local;
 assert.equal(outcomes.filter(x=>x[3]).length,local-shared);
 assert(!outcomes.some(([,a,b])=>b&&!a));
}
const plurals=run('plural',{seen:4});
assert.deepEqual(plurals.rows.map(x=>x[1]),[0,1,2,0,1,2,0,1,2,0,1,2]);
close(plurals.scores[0][0],26/30);close(plurals.scores[0][1],1/3);close(run('plural',{override:1}).scores[1][1],5/6);
for(const prior of [0,25,50,100]){
 const q=prior/100;
 const r=run('bottleneck',{prior,n:4,copies:400});
 const expected=[1,4,6,4,1].reduce((s,c,k)=>s+c*q**k*(1-q)**(4-k)*2*k*(4-k)/16,0);
 close(r.rows[1][2],expected);close(r.rows[1][1],expected,.04);
 if(!prior||prior===100)assert(r.rows.every(x=>x[5]===1&&x[3]===q));
}
const base=new URL('../game/',import.meta.url);
const code=readFileSync(new URL('study/computebook.js',base),'utf8');
const pack=JSON.parse(code.match(/const pack=({[^}]+})/)[1]);
for(const [f,sha] of Object.entries(pack)){
 const raw=readFileSync(new URL('runtime/science/'+f,base));assert.equal(createHash('sha256').update(raw).digest('hex'),sha);
}
console.log('Competency links, new assessments, delayed forms, numerical and discrete models, parameter bounds and runtime hashes passed.');
for(const {supporting} of Depth.index())for(const [i,j] of supporting)assert(AcademicStandards[i][2][j]);
for(let k=0;k<=40;k++)close(ResearchEthics.proportion(k),.6*.8+.4*k/40);
assert.throws(()=>ResearchEthics.proportion(41),RangeError);
