import assert from 'node:assert/strict';
const {defaults,labs}=StudyModels;
const {unit}=Degree;
const run=(id,p={})=>labs[id].run({...defaults(id),...p});
const near=(x,y,eps=1e-8)=>assert(Math.abs(x-y)<eps,`${x} differs from ${y}`);
const known={
  columns:[3,0,5],readout:[9,10,15],slices:[-1,-4,.5],pathslope:[-.6,.09,.3],shrink:[2,2.5,2],
  reconstruct:[.4,.09,.05],resampling:[2,.5,5],backdoor:[.3,-.05,.04],collide:[3,1,1],preempt:[1,2,1],
  habituate:[5,4,8.5],boundaries:[.75,.2,2/3],copyroutes:[.25,.4,.4],inheritance:[0,.75,2/15]
};
const diagnostic={
  columns:x=>[3*x-4,2*x-1],readout:x=>[x-3,x-6],slices:x=>[x+1-3,-.03*x],
  pathslope:x=>[x-4,-.2*x],shrink:x=>[x*.25,x*.5],reconstruct:x=>[.5*(x/20),Math.abs(.2-.01*x)],
  resampling:x=>[x/2-.5,x],backdoor:x=>[(x+20)/100-.2,.5*x],collide:x=>[(10-x)/20,x/(4+x)],
  preempt:x=>[2/x,x-3],habituate:x=>[.8*.8*x,(x+9)*.25],boundaries:x=>[3/(x-1),3/(3+x)],
  copyroutes:x=>[.05*x,2*x/(5+2*x)],inheritance:x=>[x/20-.25,x*(2/3)]
};
assert.deepEqual(Object.keys(known),Object.keys(Pathways.lessons));
for(const [id,answers] of Object.entries(known)){
  const u=unit(id);
  Campus.visit(u);
  assert.equal(Pathways.lessons[id].course,Degree.course(id).id);
  for(const dest of Pathways.targets[id].split(' ')){
    const [i,j]=dest.split('.');assert(AcademicStandards[i][2][j],dest);
  }
  u.tasks.forEach((t,i)=>near(t[1],answers[i]));
  const seen=new Set();
  for(let i=0;i<22;i++){
    const [question,y,d]=Assessment.item(id,i);
    const x=7+(5*i+id.length)%11;
    near(y,diagnostic[id](x)[i%2]);
    assert(Math.abs(y-d)>.001);
    assert(!seen.has(question));seen.add(question);
  }
  const data=StudyCore.blank();
  data.results.push({at:1,id,form:0,value:answers[0],assisted:true});
  assert.equal(StudyCore.progress(StudyCore.validate(data),u).level,0);
  for(let i=0;i<3;i++){
    data.checks.push({id,index:i,answer:Assessment.item(id,i)[1],confidence:80,at:100+i*Assessment.week,explanation:'',helped:i===1});
    assert.equal(Assessment.record(data,id).delayed,i===2);
  }
  StudyCore.validate(data);
}
for(const id of new Set(Object.keys(known).map(k=>unit(k).lab))){
  const m=labs[id];if(id==='chain')continue;
  for(const [k,[,lo,hi,step]] of Object.entries(m.controls)){
    for(const x of [lo-step,hi+step,lo+.5*step,NaN,Infinity,null])assert.throws(()=>run(id,{[k]:x}),RangeError);
    for(const x of [lo,hi]){
      const a=run(id,{[k]:x});
      assert.deepEqual(run(id,{[k]:x}),a);
      assert(!/NaN|Infinity|undefined/.test(m.figure({...defaults(id),[k]:x},a)),id);
    }
  }
}
assert.deepEqual(run('lattice',{a:1,c:1,b:1,d:2}).out,[1,0]);
assert.equal(run('lattice',{a:2,c:1,b:-2,d:-1}).det,0);
for(let angle=0;angle<360;angle+=15){
  const r=run('compass',{angle});
  near(r.v,48);near(r.estimate,angle);
  assert(run('compass',{angle,noise:5,gain:20}).rows.every(a=>a[1]>=0));
}
assert.equal(run('compass',{gain:0}).estimate,null);
near(run('compass',{gain:0,lesion:1}).estimate,180);
for(const l of [0,.4,1])for(const w of [-1,0,2])for(const v of [-1.5,0,3]){
  const loss=(x,y)=>.5*((1-x)**2+(3-x-y)**2+l*(x*x+y*y));
  const h=1e-5,r=run('basin',{w,v,penalty:l});
  near(r.rows[0][5],(loss(w+h,v)-loss(w-h,v))/(2*h));
  near(r.rows[0][6],(loss(w,v+h)-loss(w,v-h))/(2*h));
}
near(run('basin',{w:1,v:2}).rows.at(-1)[1],0);
assert(run('basin',{eta:.9,epochs:35}).rows.at(-1)[1]>1e8);
const boot=run('resample');
assert.deepEqual(boot.ci,[.25,2.625]);
near(boot.seen,1.5);
assert.deepEqual(run('resample',{copies:5}),boot);
const duplicate=run('resample',{copies:5,naive:1});
assert(duplicate.ci[1]-duplicate.ci[0]<boot.ci[1]-boot.ci[0]);
near(PathModels.quantile([0,2,3,7,9],.625),5);
for(const graph of [0,1])for(const strength of [50,80,95])for(const effect of [-10,0,10]){
  const a=run('fork',{graph,strength,effect});
  near(a.rows.reduce((s,r)=>s+r[2],0),1);
  near(a.raw,effect/100+(graph?0:strength/100-.5));
  if(!graph||strength===50)near(a.adjusted,effect/100);
}
const selected=run('fork',{graph:1,effect:0});
near(selected.rows[1][3],.32/(.32+.12));
near(selected.rows[3][3],.4);
for(const series of [0,1])for(const family of [0,1])for(let hold=1;hold<=7;hold++){
  const a=run('holdcurve',{series,family,hold});assert.equal(a.rows.filter(r=>r[4]).length,1);
  near(a.rows[hold-1][3],Retention.delays[hold-1]);
  near(Math.abs(a.rows[hold-1][5]),a.fit.test);
}
for(const early of [0,1])for(const late of [0,1])for(const gate of [0,1])for(const deadline of [1,2]){
  const r=run('relay',{early,late,gate,deadline});
  assert.equal(r.depends,!!early&&(!late||deadline===1));
  assert.equal(r.rows[0][4],late*(1-early*gate));
  assert.equal(r.rows[0][5],Math.max(early,(deadline-1)*late));
}
const look=run('looking',{adapt:50,fatigue:0,novel:3,recovery:40});
assert.deepEqual(look.rows[2],[3,5.5,2.5,3]);
near(look.rows[3][3],1.5);
assert(run('looking',{adapt:0}).rows.every(a=>a[3]===0));
for(let stream=0;stream<19683;stream++)assert.equal(PathModels.pack(PathModels.unpack(stream)),stream);
const tokens=run('segment');
assert.deepEqual(tokens.rows[0],[1,0,1,1,3,3]);
near(run('segment',{smooth:1}).rows[0][3],4/6);
const model=run('lineages',{start:10,fitness:2,vertical:100});
near(model.rows[1][2],2/3);
near(run('lineages',{start:10,prestige:2,vertical:0}).rows[1][2],2/3);
for(const start of [0,20])assert(run('lineages',{start}).rows.every(a=>a[1]===start/20));
for(const row of model.rows.slice(1)){
  near(row[4],20);
  near(row[3]/20,row[1]);
  near(row[5].toString(2).split('1').length-1,row[3]);
}
assert.deepEqual(Degree.milestones.find(m=>m.id==='synthesis').tasks.map(t=>t[1]),[5,7/13]);
console.log('Research pathways passed assessment keys, prerequisite mapping, numerical references, boundaries, assistance and delayed checks.');
