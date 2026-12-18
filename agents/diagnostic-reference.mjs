// Independent internal reference for v2 contrasts. Recover supplied quantities,
// enumerate small sample spaces and evaluate known invariants at the engine's key.
// No calls to the scoring, feedback or misconception routines.
import assert from 'node:assert/strict';
import './academy-check.mjs';
const seq=n=>Array.from({length:n},(_,i)=>i);
const sum=xs=>xs.reduce((s,x)=>s+x,0);
const average=xs=>sum(xs)/xs.length;
const pairs=(n,predicate)=>sum(seq(n).map(i=>seq(n).filter(j=>predicate(i,j)).length));
const twice=(f,x)=>f(f(x));
const halfToward=goal=>x=>(x+goal)/2;
const variance=xs=>average(xs.map(x=>(x-average(xs))**2));
let count=0, context;
function eq(a,b) {
  assert(Number.isFinite(a) && Math.abs(a-b)<1e-8,context+' · '+a+' vs '+b);
  count++;
}
const tests={
  rates(x,a,b){eq(a*(x+5),5);eq(x/(x+b),.25);},
  criterion(x,a,b){eq(x/20-a,1);eq(b,-average([.4-x/10,-.2-x/10])+.1);},
  sampling(x,a,b){eq(2*x/Math.sqrt(a),2);eq(b,Math.sqrt(variance([-x,x].map(u=>average(Array(9).fill(u))))));},
  bayes(x,a,b){eq(a*200+x,100);eq((1-b)/b,x);},
  learning(x,a,b){eq(a/.2,-.5*x);eq(-b*(-.25),x/100);},
  inquiry(x,a,b){eq(variance([Math.sqrt(a),-Math.sqrt(a)].map(halfToward(0))),x);
    eq(b,variance([Math.sqrt(x+2)+x,-Math.sqrt(x+2)+x]));},
  savings(x,a,b){eq((4*x-a)/(4*x),.25);eq((1-b)*20,x+20);},
  decay(x,a,b){eq(twice(v=>v/2,a),x);eq(8*x*Math.pow(.5,3*x/b),x);},
  fit(x,a,b){eq(average([0,0,0,a*a]),x*x);eq(b*b,average([x,3*x].map(v=>(v-x)**2)));},
  plasticity(x,a,b){eq(0+a*(1-0),x/40);eq(b,twice(halfToward(0),x/20));},
  transfer(x,a,b){eq(a+.1,(x+10)/50);eq(b,average([x/50,.4]));},
  crossroads(x,a,b){eq(x+a,20);eq(b+2,x);},
  symbols(x,a,b){eq(a,new Set([...seq(x),x-1,x]).size);eq(b/(1-b),2*x/5);},
  levels(x,a,b){eq(halfToward(a)(0),x);eq(b,twice(halfToward(4*x),0));},
  ions(x,a,b){eq(a*(-80),-x);eq(x*(b-20)+3*x*(b+60),0);},
  impulses(x,a,b){eq(a*.5+2,x+2);eq(b,twice(v=>v*.5,4*x)-2);},
  vesicles(x,a,b){eq(4*x*a,x);eq(b,pairs(20,(i,j)=>i>=x||j>=x)/400);},
  circuits(x,a,b){eq(20+a,x+20);eq(b*(x+3*x),2*x);},
  localize(x,a,b){eq(a*40,x);eq(b/(1-b),2/x);},
  phonology(x,a,b){eq(80+a,80-x);eq(x/1e3,b/4e3);},
  structure(x,a,b){eq(a+2,seq(3).flatMap(()=>seq(x)).length);eq(b,[seq(x),seq(2),seq(4)].flat().length);},
  meaning(x,a,b){eq(a,seq(x+1).filter(v=>v>=2).length);eq(b,new Set(seq(x).map(i=>1<<i)).size);},
  logicform(x,a,b){eq(a,seq(1<<x).filter(i=>(i&1)===((i>>1)&1)).length);eq(b,seq(1<<x).filter(Boolean).length);},
  rolesmind(x,a,b){eq(a,seq(x).flatMap(()=>[2,3,4]).length);eq(b,seq(x).reduce(n=>n+n,1));},
  awareness(x,a,b){eq(a*(x+5-2),3);eq(b,[...seq(x).map(()=>true),false].filter(v=>!v).length);},
  categories(x,a,b){eq(a*(x+4+2-2),x);eq((b-2)/(4*x),.5);},
  conventions(x,a,b){eq(a,pairs(20,(i,j)=>i!==j&&i<x&&j<x)/pairs(20,(i,j)=>i!==j));
    eq(b,pairs(20,(i,j)=>i<x||j<x)/400);},
  artifacts(x,a,b){eq(a-a/4,3*x);eq(b,(8+x)-(10+x));},
  selection(x,a,b){eq(a,average([2*x,2]));eq(x,average(seq(b).map(i=>i+1)));},
  control(x,a,b){eq(a*(40/2),x);eq(b,2*(x-2)-x);},
  monitor(x,a,b){eq(Math.sqrt(a)+x/100,1);eq((100*b)**2,x*x);},
  features(x,a,b){eq(2*x-3+a,0);eq(b,-2*(x+1)-(-2));},
  optimize(x,a,b){eq(-.5*a,x);eq(b,twice(w=>w-.5*w,4*x));},
  explore(x,a,b){eq(a,(100-x)/100+x/400);eq(b*.5,x/100);},
  functions(x,a,b){eq(a+2*9,x+18);eq(b,(5+9*x)-(5+x));},
  slope(x,a,b){eq((9*a-a)/2,4*x);eq(2*b+x,9*x);},
  tangent(x,a,b){eq(a*9-(a+2*2*a),4*x);eq(b,4*x-(x-6*x));},
  integral(x,a,b){eq(a,sum(seq(4).map(t=>2+(2*x-2)*(t+.5)/4)));
    eq((b+4*(b+3)+(b+12))/3,2*x+8);},
  partition(x,a,b){eq(a,seq(200).filter(i=>i<x||i>=120).length);eq(b,seq(200).filter(i=>i%100<x).length);},
  inverse(x,a,b){eq((1-a)/a,x/2);eq(b*40,x);},
  surprise(x,a,b){eq(2**(-a),2**(-x)*.25);eq(2**(-b),2*2**(-x));},
  mutual(x,a,b){eq(x*(2-a),x/2);eq(b,Math.log2(new Set([Array(x).fill(0).join(),Array(x).fill(1).join()]).size));},
  dotread(x,a,b){eq(2*0-a,x);eq(b,(4+3*x-x)-4);},
  nullspace(x,a,b){eq(2*x-a,0);eq(2-b,1+Number(1*2*x!==2*x));},
  gradient(x,a,b){eq(-2*a,-2*x);eq(b,(x*(-1)+2*0));},
  stepbound(x,a,b){eq(2/a,1/x);eq(b*(2*Math.sqrt(2*x))**2,2);},
  relax(x,a,b){eq(a/x,-2);eq(Math.log(b/x),-1);},
  euler(x,a,b){eq(a*.25,x);eq(b,twice(g=>g-g*.5,4*x));},
  stability(x,a,b){eq(1-3*x/a,-.5);eq(b,twice(g=>g*(-.5),4*x));},
  hebb(x,a,b){eq(a/.1,x*2);eq(b/.1,x*(x-x));},
  drift(x,a,b){eq(9*(a**2),(3*x)**2);eq(b,sum(Array(x).fill(-2)));},
  bounds(x,a,b){eq(2+4*a,x+2);eq(b,seq(x+2).find(v=>v>=x+.4));},
  censoring(x,a,b){eq(a*(x+2),x);eq(b,Math.max(...seq(7).map(v=>(x+v)/40)));},
  identify(x,a,b){eq(a/3,x);eq(b*(2*x/2),2*x);},
  mixture(x,a,b){eq(2+a,-x);eq(b,(.8*x+.3*(100-x))-30);},
  standardize(x,a,b){eq(average([2,a]),x);eq(b,((50+x)*10+(50-x)*(-10))/100);},
  assignment(x,a,b){eq(a,average([x,x,x,0]));eq(average([x,b]),1);},
  paired(x,a,b){eq(a/Math.sqrt(25),x);eq(b,Math.sqrt(variance(seq(x).map(i=>i+4-i))*x/(x-1)));},
  edges(x,a,b){eq(average([0,a]),x);eq(b,average([x,x,x,0]));},
  conserve(x,a,b){eq(a/6,x);eq(b,average([x,x]));},
  period(x,a,b){eq(a,seq(7).reduce(v=>-v,x));eq((1-2*b)*x,0);},
  witnesses(x,a,b){eq(a,seq(3).reduce(p=>p*x/100,1));eq(b,seq(100).filter(i=>2*Number(i<x)+1<2).length/100);},
  constituent(x,a,b){eq(a,seq(x).filter(k=>k>=2&&x-k>=2).length);eq(b-1,x);},
  treecount(x,a,b){eq(a,[seq(x),seq(2)].flat().length);eq(seq(3).flatMap(()=>seq(b)).length,3*x);},
  chartwork(x,a,b){eq(a,seq(x+1).filter(i=>i<x+1).length);eq(b,pairs(x,(i,j)=>i<j));},
  valuation(x,a,b){eq(a,Math.sqrt(x*x)-average([Math.sqrt(4*x*x),0,0,0]));eq(b,average([x*x,0]));},
  equivalent(x,a,b){eq(a*a,x*x);eq(Math.sqrt(x*x+4-b),x);},
  independence(x,a,b){eq(average([a,0]),x);eq(b,average([x,-2]));},
  columns(x,a,b){eq(a,x*1+2*2.5);eq(b,1*(2*x)-x*2);},
  readout(x,a,b){eq(a-2,x);eq(b,(5+x-(2+x))-(5-2));},
  slices(x,a,b){const loss=v=>(x-2*v)**2/2;eq(a,(loss(2)-loss(0))/2);eq(b,1*x+(-1)*x);},
  pathslope(x,a,b){eq(x+a,2);eq(b,-2*(-x));},
  shrink(x,a,b){const loss=w=>((w-x)**2+3*w*w)/2;eq(loss(a+1)-loss(a-1),0);eq(b*(-x),-2*x);},
  reconstruct(x,a,b){eq(a+.25,x/100);eq(.5*b,x/100);},
  resampling(x,a,b){eq(a,seq(x).flatMap(i=>[i,i]).length);eq(b,seq(2*x).slice(0,x).at(-1));},
  backdoor(x,a,b){eq(a,average([x,2]));eq(b,Math.max(...seq(101).map(i=>(x-i)/100)));},
  collide(x,a,b){eq(a*(x+10),x);eq(b,Math.min(...seq(6).map(i=>(x+i)/(x+15))));},
  preempt(x,a,b){eq(a,seq(2*x+1).filter(i=>i>=2).length/(2*x+1));eq(b,seq(x).filter(()=>13>12).length);},
  habituate(x,a,b){eq(twice(halfToward(0),a),x);eq(x*(1+b),x+2);},
  boundaries(x,a,b){eq(a*(x-2),x-2);eq(b*((x-2)+3+3),3);},
  copyroutes(x,a,b){eq(a,4/([...seq(x),1,1,2,2].length));eq(b,pairs(20,(i,j)=>(i<x)!==(j<x))/400);},
  inheritance(x,a,b){eq(a/40,x/20);eq(x+b,.75*x);}
};
assert.deepEqual(Object.keys(tests).sort(),Object.keys(Assessment.bank).sort());
for(const [id,test] of Object.entries(tests)){
  for(let x=3;x<=19;x++){
    context=id+' x='+x;
    const [a,b]=['a','b'].map(which=>{
      const form='v2-'+id+'-'+which+'-'+x;
      const result=Assessment.resolve({id,form});
      assert(result,form);
      return result[1];
    });
    test(x,a,b);
  }
}
console.log('Checked',count,'contrast key invariants across',Object.keys(tests).length,'lesson families.');

// At the six historical coincidences the wrong operation gives the very same
// number. Retain the answer while suppressing both error labels and delayed credit.
const coincidences=[
  ['rates',3,16/20,16/(16+4)],
  ['bayes',5,15/(15+5),15/20],
  ['savings',8,(20-10)/20,10/20],
  ['crossroads',3,(20-10)/20,10/20],
  ['control',8,20-10,10],
  ['bounds',6,1/1,1]
];
for (const [id,index,target,alternative] of coincidences) {
  assert.equal(target,alternative);
  for(const i of [index,index+11]) {
    const [,key,distractor]=Assessment.item(id,i);
    assert.equal(key,target);
    assert.equal(distractor,alternative);
    const data=StudyCore.blank();
    for(let n=0;n<=i;n++) data.checks.push({id,index:n,at:n*Assessment.week,answer:Assessment.item(id,n)[1],
      confidence:60,explanation:'Synthetic record',helped:false});
    const seen=Assessment.record(StudyCore.validate(data),id);
    assert(seen.ambiguous);
    assert(!seen.delayed);
    assert.equal(seen.errors.length,0);
  }
}
console.log('Preserved all twelve ambiguous historical keys without mechanism labels or delayed credit.');
