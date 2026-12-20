import assert from 'node:assert/strict';
import './inquiry-check.mjs';
import '../game/study/reading-list.js';
import '../game/study/faculty.js';
import '../game/study/grades.js';
import '../game/study/python-path.js';

const {lessons,courses,figure,accuracy}=Faculty;
const refs=[
  [3/10,5/20,20-12,(20-12)/20,1-8/20],
  [40/4,28/4,40/2,40/2+60/3,20/(20+20)],
  [15/3,18/3,16/2,(4+8)/2,10-(6+10)/2],
  [2+3*16,4+2*9,5,23-5,(23-5)/9],
  [3+2*4,3+2*9,2*(2.5**2-4),2*(2.5**2-4)/.5,4*2],
  [6*2,6*3,8*.5,4+2*4+4,4+2*2.5**2-16],
  [6/4,10*.12,2+5,5+14,2*2+2**3]
];
for(const [i,[id,d]] of Object.entries(lessons).entries()){
  assert.deepEqual([d.entry[1],d.entry[4],...d.steps.map(s=>s[1])],refs[i],id);
  assert(CourseReadings[d.reading[0]]);
  for(let n=+['slope','tangent','integral'].includes(id);n<=20;n++){
    const chart=figure(id,n);
    assert(!/undefined|NaN|Infinity/.test(chart),id);
    assert.match(chart,/aria-label=/);
  }
}
const area=(a,b,t)=>a*t+b*t*t*t/3;
const expected={
  intro:[[(24-18)/24,20/(20+5),.75*10+.25*20],[14/40,18/(18+27),18/3+12*2/3]],
  calculuslab:[[(33-9)/(9-1),2*4*1.5,Math.sqrt(.32/2),area(3,6,2)],
    [16-4*((52-16)/(16-4)),(1.5*4.2**2-1.5*4**2)/.2,1+5*1.75**2-(21-20*.25),area(4,3,3)-area(4,3,1)]]};
for(const [id,d] of Object.entries(courses)){
  const order=StudyProgram.courses.find(c=>c.id===id).units;
  for(const [j,k] of order.entries()){
    assert(lessons[k]);assert.deepEqual(Campus.needs(Degree.unit(k)),order.slice(Math.max(j-1,0),j));
    assert.notEqual(d.forms[0][j][0],d.forms[1][j][0]);
    d.forms.forEach((form,i)=>{
      assert.equal(form.length,order.length);
      const [,key]=form[j];
      assert(Math.abs(expected[id][i][j]-key)<1e-10);
      assert(accuracy(key+.001,key)&&!accuracy(key-.0011,key)&&!accuracy(NaN,key));
    });
  }
}
for(const d of Object.values(PythonPath)){
  assert(CourseReadings[d.ref]);assert(!d.need||Degree.unit(d.need));
  assert(d.code.every(c=>c.length<3000));
}
for(const [,url] of Object.values(CourseReadings))assert.equal(new URL(url).protocol,'https:');
for(const [include,n,mean,sd] of [[true,649,.5069337442,1.820756015],[false,634,.686119874,1.38972638]]){
  let count=0,sum=0,squares=0;
  for(const [a,b,c,w] of GradeCounts){
    assert([a,b,c].every(x=>Number.isInteger(x)&&x>=0&&x<=20)&&Number.isInteger(w)&&w>0);
    if(!include&&!c)continue;
    count+=w;sum+=(c-a)*w;squares+=(c-a)**2*w;
  }
  assert.equal(count,n);
  assert(Math.abs(sum/count-mean)<1e-8);
  assert(Math.abs(Math.sqrt((squares-sum*sum/n)/(n-1))-sd)<1e-8);
}
for(const n of [2,4,8,16]){
  const h=2/n,r=t=>2+3*t*t;
  let x=0;
  for(let i=0;i<n;i++)x+=h*(r(i*h)+r((i+1)*h))/2;
  assert.equal(x-12,4/n**2);
}
console.log('Course prerequisites, practice and transfer keys, chart boundaries, quadrature errors and empirical weighted moments passed.');
for(const [key,[reading,,next]] of Object.entries(Faculty.connections)){
  assert(CourseReadings[reading] && Degree.unit(key) && Degree.unit(next));
}
const xor=(x,y)=>+((+(x+y>=.5))+(+(x+y<=1.5))>=1.5);
for(const x of [0,1])for(const y of [0,1])assert.equal(xor(x,y),x^y);
assert.equal(9*(-75+90)+(-75-60),0);
assert.equal((340+380+420)/3,380);
assert.equal(90*.1/(90*.1+10*.9),.5);
assert(Math.abs(1/(1+Math.exp(-1))-.731)<.0001);
assert.equal((1+1.75+4+7.75)*.5,7.25);
assert.equal((3+3.75+6+9.75)*.5,11.25);
