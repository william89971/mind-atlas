import assert from 'node:assert/strict';
import './academy-check.mjs';
import '../game/study/eeg-data.js';
import '../game/study/inquiry.js';
const {band,studyCase,chapters,update,cross}=Inquiry;
const near=(a,b,t=1e-9)=>assert(Math.abs(a-b)<t,a+' vs '+b);
const ref=[
  x=>[x/10,1/5,(2*x-4)/20],x=>[x*8/10,10-.1*x,8*x/(8*x+100-x)],
  x=>[x-5,2,x-5-2],x=>[x**2,x**2*.5,2*x*x],
  x=>[.6,.6*x/100,1-.6*(1-x/100)],x=>[x,x/10,1/2],
  x=>[x/5,(x-100)/20,x/5+(x-100)/20]
];
for(const [i,c] of chapters.entries()){
  for(const id of [c.unit,...c.needs])assert(Degree.unit(id),id);
  for(const id of c.refs)assert(StudyProgram.papers[id],id);
  near(Inquiry.repair[i][3],[.75,9,5,30,.8,2,5][i]);
  near(c.ready[1],[.5,8,2,80,.7,1,.7][i]);
  const [min,max,,step=1]=c.range;
  for(let x=min;x<=max;x+=step)c.steps(x).forEach((row,j)=>near(row[1],ref[i](x)[j]));
  const questions=new Set();
  for(let j=0;j<19;j++){
    const [q,y]=studyCase(i+1,j),x=Number(q.match(/\d+(?=%)|\b(?:1[1-9]|2\d)\b/)[0]);
    const v=i===6?Number(q.match(/forms (\d+)/)[1]):i===2?Number(q.match(/to (\d+) words/)[1]):i===5?Number(q.match(/contributes (\d+)/)[1]):x;
    near(y,[(v-6)/30,v/(7+v),v-15+2,v*v/2,.8*(100-v)*(100-v)/1e4,(v+3)/(12+v),(12*v-3*(100-v))/100][i]);
    questions.add(q);
  }
  assert.equal(questions.size,19);assert.equal(studyCase(i+1,19)[0],studyCase(i+1,0)[0]);
}
for(const c of StudyProgram.courses)assert(chapters[cross[c.id][0]-1]);
assert.equal(Object.keys(Academy.disputes).length,13);
for(const [seq,rate,target] of [['1100',.5,.1875],['0011',.5,.75],['01',0,0],['01',1,1]])near(update(seq,rate).at(-1),target);
const wave=Array.from({length:160},(_,i)=>7+4*Math.sin(i*Math.PI/8+.37));
near(band(wave),8);near(band(wave,2,7),0);
for(const args of [[[]],[wave,0],[wave,12,8],[wave,8,80],[wave,1.2],[wave.with(1,NaN)]])assert.throws(()=>band(...args),RangeError);
// Independent offline NumPy reference, np.fft.rfft(x.reshape(40,160))/160
for(const [key,first,avg] of [['01',182.732308,280.6299864008],['02',1054.61059034,2501.6872491533]]){
  const arr=EEGData[key].values;
  assert.equal(arr.length,6400);
  const v=Array.from({length:40},(_,i)=>band(arr.slice(160*i,160*i+160)));
  near(v[0],first,1e-6);near(v.reduce((a,b)=>a+b,0)/40,avg,1e-6);
}
assert.equal(StudyCore.validate({...StudyCore.blank(),version:'1.5.0'}).version,'1.7.0');
console.log('Inquiry prerequisites, sources, guided cases, transfer keys, EEG reference values, model and migration passed.');
