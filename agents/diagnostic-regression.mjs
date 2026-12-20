import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import './academy-check.mjs';
const {blank,validate}=StudyCore;
const {week,open,submit,next,resolve,record,item,correct,feedback}=Assessment;
const ids=Object.keys(Assessment.bank).sort();
const legacy=ids.map(id=>[id,Array.from({length:22},(_,i)=>item(id,i))]);
assert.equal(createHash('sha256').update(JSON.stringify(legacy)).digest('hex'),
  'd07e6fa985278c3e3509ccd543be41d77d493f778463385844c94d43651bdc6f','V1 reconstruction changed');
assert.equal(ids.length,82);
for (const id of ids) {
  const old=blank();
  for(let i=0;i<44;i++)old.checks.push({id,index:i,at:i*week,answer:item(id,i)[1],helped:false,confidence:60,explanation:'V1'});
  assert(record(old,id).repeat);
  const fresh=next(old,id);
  assert(fresh.available && !old.checks.some(r=>item(id,r.index)[0]===fresh.item[0]));
}

// Independent answer and anticipated-error derivations. Each row is indexed by
// the problem parameter x, with V1 (Boolean branch b), then V2 contrasts A/B.
// Use counts, complements, and explicit operations separate from the renderer.
const sq=x=>x*x, mean=(x,y)=>(x+y)/2, share=(part,rest)=>part/(part+rest);
const sumTo=n=>Array.from({length:n},(_,i)=>i+1).reduce((a,b)=>a+b,0);
function reference(id,x,b) {
  return ({
    rates:[x/20,share(x,4),share(5,x),share(5,x+22),4*x-x,x/.25],
    criterion:[x*.1-(-.4),x*.1-.4,x*.05-1,x*.05+1,-mean(-x*.1,-x*.1),0],
    sampling:[Math.sqrt(sq(x)/4),x*.25,sq(2*x/2),2*x/2,x,x/Math.sqrt(9)],
    bayes:[share(x,5),x/20,(100-x)/200,1-x/100,share(1,x),1/x],
    learning:[(1-.5)*.1*x,.1*.5,(0-.5)*.2*x,.5*.2*x,x*.01/.25,x*.01*.25],
    inquiry:[sq(.5)*x,.5*x,x/sq(.5),x/.5,x+2,(x+2)+x],
    savings:[(20-x)/20,x/20,4*x-4*x*.25,4*x*.25,(20-(x+20))/20,((x+20)-20)/20],
    decay:[x*.5**3,x*.5,x/(.5**2),x*.5**2,3*x/Math.log2(8),3*x],
    fit:[Math.sqrt(mean(sq(x),sq(-x))),mean(x,-x),Math.sqrt(4*sq(x)),4*x,Math.hypot(0,2*x)/Math.sqrt(2),mean(0,2*x)],
    plasticity:[x/20+.2*(0-x/20),.2*x/20,x*.025,1-x*.025,x*.05*.5*.5,0],
    transfer:[(x-6)/20,(x-3)*.05,(x+10)*.02-.1,(x+10)*.02+.1,mean(x/50,20/50),(x+20)*.02],
    crossroads:[(20-x)/20,x/20,20-x,30-x,x-2,x],
    symbols:[share(x,5),x/5,(x-1)+2,x+2,share(2*x,5),share(x,5)],
    levels:[x+.5*(20-x),.5*(20-x),x/.5,.5*x,mean(mean(0,4*x),4*x),4*x],
    ions:[-100*(1-x/100),-100*(x/100),(-x)/(-80),1-(-x)/(-80),(20*x-60*3*x)/(4*x),mean(20,-60)],
    impulses:[x+x/2,x/2,(x+2-2)/.5,x,(4*x*.5)*.5-2,4*x*.5-2],
    vesicles:[x/5,x-x/5,x/(4*x),3*x/(4*x),1-sq(x*.05),1-x*.05],
    circuits:[10+x,10,(x+20)-20,(x+20)+20,2*x/(x+3*x),2*x/x],
    localize:[share(x,20),x/20,x/40,share(x,20),share(2,x),2/x],
    phonology:[40-x,x+40,(80-x)-80,x,x/1000*4000,x/4000*1000],
    structure:[x+x,x+2,3*x-2,3*x,x+2+4,x*2*4],
    meaning:[x-1,x,x-2+1,x-2,x,2**x],
    logicform:[1<<x,x+x,(1<<x)/2,1<<x,(1<<x)-1,1<<x],
    rolesmind:[sq(x)-x,sq(x),5*x-2*x,2*x,1<<x,2*x],
    awareness:[x-2,x,3/(x+5-2),3/(x+5),1,x],
    categories:[(25-x)/25,x/25,share(x,4),share(x,6),4*x/2+2,4*x/2-2],
    conventions:[sq(x*.01),x*.01,x/20*((x-1)/19),sq(x*.05),x/20+(1-x/20)*x/20,sq(x*.05)],
    artifacts:[x-x/4,x/4,3*x/.75,3*x*.75,(-2+x)-x,-2+x],
    selection:[sumTo(x)/x,x,mean(2*x,2),mean(2*x,1),2*x-1,2*x],
    control:[20-x,x,x/(40/2),x/40,(x-2)-2,x-2],
    monitor:[sq(x*5/100),x*5/100,sq(x*.01-1),sq(x*.01),Math.sqrt(x*x/10000),sq(x*.01)],
    features:[x+x-1,x+x,-(2*x+3*(-1)),2*x-3,-2*x,2*x],
    optimize:[x-.25*4,x+.25*4,x/(-.5),x/.5,4*x*sq(1-.5),0],
    explore:[x*.01/2,x*.01,1-x*.01+x*.01/4,1-x*.01,x*.01/.5,x*.01],
    functions:[(4+4*x-4)/sq(2),(4+4*x-4)/2,x+18-2*sq(3),x+18-2*3,5+x*sq(3)-(5+x),x*sq(3-1)],
    slope:[2*3*x,3*3*x,4*x/(2*2),4*x/2,x*(sq(3)-1)/2,2*x*3],
    tangent:[x*sq(2),x*2,4*x/sq(2),4*x/2,x*sq(-3),x*(-3)],
    integral:[2*x+2**3,2*mean(x,x+12),4*mean(2,2*x),4*2*x,(2*x+8-2**3)/2,(2*x+8)/2],
    partition:[100-x+2*x,100-x,100-20+x,100+x,200*x*.01,100*x*.01],
    inverse:[1-x/(x+5),share(x,5),share(2,x),2/x,x/40,x/60],
    surprise:[-Math.log2(1/2**x),2**x,-Math.log2(1/2**x*.25),2*x,-Math.log2(2/2**x),x+1],
    mutual:[x*(1-.25),x*.25,2-(x/2)/x,(x/2)/x,1,x],
    dotread:[2*x+(-1)*3,2*x-(-1)*3,x/(-1),x,3*x-x,3*x-x+4],
    nullspace:[x/(-2),x/2,x*2,-x*2,2-1,2-2],
    gradient:[(-2)*x,2*x,(-2*x)/(-2),-2*x/2,x*(-1)+2*0,x],
    stepbound:[2/x,1/x,2/(1/x),1/(1/x),(1/x)/sq(2),(1/x)/2],
    relax:[x/5,-x/5,-2*x,2*x,x*Math.exp(-1),0],
    euler:[-60+x*.2,x*.2,x/.25,x*.25,4*x*sq(1-.5),0],
    stability:[x*(1-(-1)),x,3*x/(1+.5),3*x/(1-.5),4*x*sq(-.5),-4*x*sq(-.5)],
    hebb:[.01*x*(2-4*2),.01*x*2,.1*x*2,.1*x,.1*(x*x-sq(x)),.1*x*x],
    drift:[Math.sqrt(sq(x)*4),4*x,3*x/Math.sqrt(9),3*x/9,x*(-2),x*2],
    bounds:[1/(x*.1),x*.1,(x+2-2)/4,(x+2)/4,Math.ceil(x+.4),Math.floor(x+.4)],
    censoring:[share(x,3+2),share(x,3),share(x,2),share(x,2+7),x/40+6/40,x/40],
    identify:[x*.1/.5,x*.1*.5,x*3,x/3,2*x/(2*(x/2)),4],
    mixture:[x-20,x,-x-2,2-x,x*(.8-.3),x*.8],
    standardize:[x*.75+4*.25,mean(x,4),2*(x-1),x-2,x*.01*(10-(-10)),x*.01*10],
    assignment:[.5*x+.5*(-2),x-2,x*.75+0*.25,x*.5,(1-.5*x)/.5,1-x],
    paired:[x/Math.sqrt(100),x/100,x*Math.sqrt(25),x*25,Math.sqrt(x*sq(4-4)/(x-1)),4],
    edges:[mean(x,mean(4,8)),mean(4,8),x/.5,x*.5,x*.75+0*.25,mean(x,0)],
    conserve:[4*x/4,4*x,6*x,x,mean(x,x),mean(x,0)],
    period:[x*(1-2*.75),x*.5,x*(-1)**7,x,1/2,1],
    witnesses:[x*.05,(x*.05)**3,(x*.01)**3,x*.01,(100-x)*.01,0],
    constituent:[x-1,x,x-1-2,x-1,x+1,x-1],
    treecount:[x*3,x+3,x+2,x*2,3*x/3,3*x*3],
    chartwork:[sumTo(x),sq(x),sumTo(x+1)-sumTo(x),x,sumTo(x)-x,sumTo(x)],
    valuation:[.5*Math.sqrt(x*x),Math.sqrt(.5*x*x),Math.sqrt(x*x)-.25*Math.sqrt(4*x*x),0,mean(x*x,0),mean(x,0)],
    equivalent:[sq(x),Math.sqrt(x),Math.sqrt(x*x),x*x,x*x+4-sq(x),x*x+4-x],
    independence:[(1-.75)*x,.75*x,x/(1-.5),x*.5,mean(x,-2),mean(x,0)],
    columns:[b?2*x-1:3*x-2*2,b?2*x:3*x+2*2,x+2.5*2,3*x+(-1)*2,1*(2*x)-2*x,2*x],
    readout:[x+(b?-6:-3),x+(b?6:3),x+2,x-2,x-x,x+x],
    slices:[b?-3*(x*.01):x+1-3,b?3*(x*.01):2*(x+1-3),4-2*x,x-2,x-x,x+x],
    pathslope:[b?-.2*x:x+(-4),b?.2*x:x-(-4),2-x,2/x,(-x)*(-2),-x-2],
    shrink:[x/(b?2:4),x,x/(1+3),x/3,(-2*x)/(-x),(-2*x)/x],
    reconstruct:[b?Math.abs(.2-x*.01):.5*(x/20),b?x*.01-.2:x/20,(x-25)*.01,(25-x)*.01,x*.01/.5,x*.01*.5],
    resampling:[b?x:mean(0,x-1),b?2*x:x/2,x+x,x,Math.floor((2*x-1)/2),x],
    backdoor:[b?mean(x,0):(x+20)/100-.2,x,mean(x,2),x+2,x*.01-0,x*.01-1],
    collide:[b?share(x,4):.5-x*.05,b?share(4,x):.5+x*.05,share(x,10),x/40,share(x,10+5),share(x,10)],
    preempt:[b?x-3:2/x,b?3:1-2/x,1-2/(2*x+1),2/(2*x+1),x,0],
    habituate:[b?mean(x,9)/2:x*.8*.8,b?mean(x,9):x*.8,x/sq(.5),x/.5,(x+2-x)/x,2/(x+2)],
    boundaries:[b?3/(x+3):3/(x-1),b?3/(x+1):3/x,(x-2)/(x-2),(x-2)/x,(2+1)/(x+4),(2+1)/(x+1)],
    copyroutes:[b?share(2*x,5):x*.05,b?share(x,5):x*.025,share(2*2,x),share(2,x),2*(x/20)*(1-x/20),x/20*(1-x/20)],
    inheritance:[b?share(2*x,x)*x:x/20-5/20,b?x/2:x/20,40*(x/20),x,x*.75-x,x*.75]
  })[id];
}
function compare(id,values,x,b,offset) {
  const expected=reference(id,x,b);
  assert(expected,id);
  const [question,target,distractor,hint,solution]=values;
  for(const text of [question,hint,solution])assert(text && !/undefined|NaN|Infinity/.test(text),id+' invalid prompt');
  for(const [i,actual] of [target,distractor].entries()){
    assert(Number.isFinite(actual));
    assert(Math.abs(expected[offset+i]-actual)<1e-10,question+' expected '+expected[offset+i]+' got '+actual);
  }
}
const collisions={};
let count=0,minimum=Infinity,maximum=0;
for (const [id,forms] of legacy) {
  const safePrompts=new Set();
  forms.forEach((values,i)=>{
    compare(id,values,7+(5*i+id.length)%11,!!(i%2),0);
    const [,target,distractor]=values;
    if(Math.abs(target-distractor)>=.00102){safePrompts.add(values[0]);return;}
    (collisions[id]??=[]).push(i);
    const history={checks:[{id,index:i,answer:target,at:90}]};
    const r=record(history,id);
    assert(r.ambiguous && !r.errors.length && !r.delayed);
    assert.match(feedback(r.last),/methods coincide/);
    assert(!feedback({...r.last,answer:target+.01}).includes('Possible explanation'));
  });
  // Every reachable form must survive actual registration, presentation,
  // submission, feedback, export and read-back. Include both domain endpoints.
  const d=blank(), seen=new Set(), keys=new Set();
  const initial=next(d,id).available;
  assert.equal(initial,safePrompts.size+34,id);
  minimum=Math.min(minimum,initial); maximum=Math.max(maximum,initial);
  for(let i=0;i<initial;i++){
    const start=(week+5000)*(i+1);
    const v=open(d,id,start);
    assert.equal(v.available,initial-i-1);
    assert(!v.practice&&!seen.has(v.item[0])&&!keys.has(v.form));
    const [,kind,n]=v.form.match(/-(base|a|b)-(\d+)$/);
    if(kind==='base')assert.deepEqual(v.item,forms[+n]);
    else compare(id,v.item,+n,false,kind==='a'?2:4);
    seen.add(v.item[0]);keys.add(v.form);
    const [,y,bad]=v.item;
    assert(Math.abs(y-bad)>.00102);
    const row=submit(d,id,Number(y.toFixed(3)),80,false,start+3000);
    assert.deepEqual(resolve(row),v.item);
    assert(correct(row)&& !feedback(row).includes('Possible explanation'));
    assert.equal(record(d,id).delayed,i>0);
    for(const sign of [-1,1]){
      for(const [dx,inside] of [[.000509,true],[.000511,false]]){
        const trial={...row,answer:y+dx*sign};
        assert.equal(correct(trial),inside);
        assert(!feedback(trial).includes('Possible explanation'));
        const mistaken={...row,answer:bad+dx*sign};
        assert(!correct(mistaken));
        assert.equal(feedback(mistaken).includes('Possible explanation'),inside);
        assert.equal(record({checks:[mistaken]},id).errors.length,Number(inside));
      }
    }
    count++;
  }
  assert.equal(keys.size,initial);
  assert.equal(next(d,id).available,0);
  assert.deepEqual(validate(JSON.parse(JSON.stringify(d))),d);
  const when=d.checks.at(-1).at+week;
  const repeated=open(d,id,when);
  assert(repeated.practice);
  submit(d,id,repeated.item[1],100,false,when+500);
  const exhausted=record(d,id,when+2*week);
  assert(exhausted.repeat&&!exhausted.delayed&&!exhausted.ready&&exhausted.exhausted);
  assert.equal(Assessment.independent(d.checks).length,initial);
  assert(!record(d,id).errors.length);
}
assert.deepEqual(collisions,{rates:[3,14],bayes:[5,16],savings:[8,19],crossroads:[3,14],control:[8,19],bounds:[6,17]});
// Synthetic mixed rows, an open form, interrupted attempt, outside help,
// clock reversal and the one-millisecond boundary for delayed eligibility.
for(const id of ids){
  const d=blank();
  d.checks.push({id,index:0,at:10000,answer:item(id,0)[1],helped:false,confidence:20,explanation:'original'});
  const a=open(d,id,10000+week-1);
  d.notes['explain-'+id]='written draft';
  const early=submit(d,id,a.item[1],65,false,10000+week+1000);
  assert(!record(d,id).delayed);
  const b=open(d,id,early.at+week);
  d.notes['hint-'+id]='used';
  const assisted=submit(d,id,b.item[1],75,false,b.opened+500);
  assert(assisted.helped&&!record(d,id).delayed);
  const c=open(d,id,assisted.at+week);
  d.notes['outside-'+id]='yes';
  const restored=validate(structuredClone(d));
  assert.deepEqual(restored,d);
  const again=open(restored,id,c.opened+week);
  assert.equal(again.form,c.form);
  assert(again.practice&&again.resumed);
  const resumed=submit(restored,id,c.item[1],80,false,c.opened+week+500);
  assert(resumed.helped && record(restored,id).repeat&&!record(restored,id).delayed);
  assert.equal(Assessment.independent(restored.checks).length,2);
  const fresh=open(restored,id,resumed.at+week);
  submit(restored,id,fresh.item[1],90,false,fresh.opened+6000);
  assert(record(restored,id).delayed);
  const clock=open(restored,id,fresh.opened+2*week);
  submit(restored,id,clock.item[1],90,false,clock.opened-2);
  assert(!record(restored,id).delayed);
  assert.deepEqual(validate(JSON.parse(JSON.stringify(restored))),restored);
  assert.equal(restored.checks[1].explanation,'written draft');
}
const sample=blank();
open(sample,'rates',0);
for(const raw of ['null','{}','{"form":"constructor","opened":2,"resumed":false}','?']){
  const d=structuredClone(sample);
  d.notes['exposure-rates']=raw;
  assert.throws(()=>validate(d));
}
submit(sample,'rates',0,0,false,100);
for(const patch of [{form:'v2-rates-base-3'},{form:'v2-rates-a-22'},{form:'v2-bayes-a-4'},{form:'toString'},{opened:101},{resumed:1},{answer:Infinity},{confidence:101}]){
  const d=structuredClone(sample);
  Object.assign(d.checks[0],patch);
  assert.throws(()=>validate(d));
}
console.log('Diagnostics: 1,804 historical keys and anticipated errors reconstructed, 12 historical collisions isolated.');
console.log(count+' safe V2 items across '+ids.length+' lessons ('+minimum+'–'+maximum+' per lesson), 34 new variants each. Both tolerance edges, interruption, seven-day boundaries, assisted practice, exhaustion and restoration passed.');
