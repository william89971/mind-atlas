import assert from 'node:assert/strict';
import '../game/study/advanced-a.js';
const {economics:e,mathematics:m}=globalThis.Advanced;
const sum=a=>a.reduce((x,y)=>x+y,0);
const mean=a=>sum(a)/a.length;
const grid=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
const minBy=(xs,fn)=>xs.reduce((a,b)=>fn(a)<=fn(b)?a:b);
const eq=(a,b,tol=1e-9)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=tol,a+' != '+b);
function key(c,i,expected) {
  const s=c.stages[i];
  eq(s.answer,expected);
  assert.ok(s.unit);
}
for(const c of [e,m]){
  assert.equal(c.stages.length,6);
  for(const s of c.stages) {
    for(const field of ['problem','hint','solution','teach','example'])assert(s[field].trim());
    if(s.answer===null)assert.equal(s.unit,'');
  }
}
assert.equal(e.stages[1].answer,null);
assert.equal(m.stages[0].answer,null);
assert.equal(m.stages[2].answer,null);

// Consumer choice on independent price grids, including corners and admission.
const utility=(x,p,r,income)=>Math.sqrt(x*(income-p*x)/r);
const bundles=grid(0,15,600);
key(e,0,minBy(bundles,x=>-utility(x,6,2,90)));
assert(utility(e.stages[0].answer,6,2,90)>0);
for(const y of grid(0,9,90))eq(6*(54-6*y)/9+4*y,36);
eq(minBy(grid(0,2,200),y=>-(6*(54-4*y)/9+4*y)),2);
const old= Math.max(...grid(0,24,240).map(x=>utility(x,3,3,72)));
const budget=x=>12*x+3*old**2/x;
key(e,2,budget(minBy(grid(.01,30,2999),budget))-72);
const net=(q,p)=>q*p-(18+3*q+2*q*q);
const outputs=grid(0,20,2000);
const bestProfit=p=>Math.max(...outputs.map(q=>net(q,p)));
key(e,3,grid(10,20,1000).find(p=>bestProfit(p)>=0));
eq(bestProfit(e.stages[3].answer),0);

// Enumerate individual profit deviations and efficient quantities separately.
function symmetricBest(A,B,c,t,candidate) {
  const profit=q=>q*(A-B*(q+candidate)-c-t);
  const best=minBy(grid(0,80,1600),q=>-profit(q));
  eq(candidate,best);
}
symmetricBest(42,2,6,0,6);
symmetricBest(54,2,9,3,7);
key(e,4,grid(0,30,30).find(Q=>54-2*Q===9+3)-14);
function surplus(Q,A,B,c,h) {
  const price=A-B*Q;
  return (A-price)*Q/2+(price-c-h)*Q;
}
function efficient(A,B,c,h){
  return minBy(grid(0,60,1200),Q=>-surplus(Q,A,B,c,h));
}
const target=efficient(50,2,8,16);
const implementing=grid(-30,30,600).filter(t=>{
  const x=target/2;
  const profit=q=>q*(50-2*(q+x)-8-t);
  return profit(x-1e-4)<profit(x)&&profit(x+1e-4)<profit(x);
});
assert.equal(implementing.length,1);
key(e,5,implementing[0]);
for(const [harm,qty,tax] of [[10,25,-15],[20,20,0],[30,15,15]]) {
  eq(efficient(68,2,8,harm),qty);
  symmetricBest(68,2,8,tax,qty/2);
}
eq(efficient(56,2,32,8),8);
eq(efficient(56,2,20,8),14);
symmetricBest(56,2,20,0,6);
symmetricBest(56,2,20,-6,7);

// Independent calculus and covariance checks.
for(const epsilon of [.001,.5,1,10,100]) {
  const d=Math.min(1,epsilon/7);
  for(const h of [-.99*d,-.2*d,.2*d,.99*d])assert(Math.abs(((2+h)**3-8)/h-12)<epsilon);
}
const score=t=>{
  const x=1+3*t,y=4-t;
  return 2*(x*x+y)-x*y;
};
key(m,1,(score(.0001)-score(-.0001))/.0002);
const f=(x,y)=>x*x+4*x*y+y*y;
for(const x of [-1,.3,.0001])assert(f(x,x)>0&&f(x,-x)<0);
key(m,3,minBy(grid(0,7,700),x=>3*x*x+(14-2*x)**2));
const variance=(a,b,c,w)=>w*(w*a+(1-w)*c)+(1-w)*(w*c+(1-w)*b);
key(m,4,Math.min(...grid(0,1,100).map(w=>variance(1,4,1.5,w))));
eq(variance(9,4,5,-1/3),11/3);
eq(minBy(grid(-1,1,600),w=>variance(9,4,5,w)),-1/3);
eq(Math.min(...grid(0,1,100).map(w=>variance(9,4,5,w))),4);
const popVariance=a=>{const center=mean(a);return mean(a.map(x=>(x-center)**2));};
function samples(data,callback) {
  const n=data.length;
  for(let code=0;code<n**n;code++){
    const sample=[];
    for(let j=0;j<n;j++)sample.push(data[Math.floor(code/n**j)%n]);
    callback(sample);
  }
}
const bootstrap=[];
samples([[0,8],[4,6],[8,4]],sample=>bootstrap.push(mean(sample.map(mean))));
assert.equal(bootstrap.length,27);
key(m,5,popVariance(bootstrap));

// Fit the portfolio from sample covariances and exhaust the ordered resamples.
const pairs=[[8,9],[9,11],[10,8],[10,12],[11,9],[12,11]];
function fit(data) {
  const x=mean(data.map(r=>r[0])),y=mean(data.map(r=>r[1]));
  const dot=(i,j)=>sum(data.map(([a,b])=>{
    const d=[a-x,b-y];
    return d[i]*d[j];
  })) / (data.length-1);
  const a=dot(0,0), b=dot(1,1), c=dot(0,1);
  const singular=Math.abs(a+b-2*c)<1e-12;
  const w=singular ? .5 : Math.min(1,Math.max(0,(b-c)/(a+b-2*c)));
  return {x,y,a,b,c,w,singular};
}
const {a,b,c,w}=fit(pairs);
eq(a,2);
eq(b,2.4);
eq(c,.4);
eq(w,5/9);
eq(variance(a,b,c,w),58/45);
const fixed=[],refit=[];
let singularCount=0;
samples(pairs,sample=>{
  const s=fit(sample);
  singularCount+=Number(s.singular);
  fixed.push(w*s.x+(1-w)*s.y);
  refit.push(s.w*s.x+(1-s.w)*s.y);
});
assert.equal(fixed.length,46656);
assert.equal(singularCount,2*2**6+2);
eq(mean(fixed),10);
eq(mean(refit),10);
eq(popVariance(fixed),variance(a,b,c,w)*5/36);
console.log('Advanced A · household, tax, quantity, derivatives, constrained variance and paired bootstrap checks passed.');
console.log({resamples:fixed.length,singularCount,fixedVariance:popVariance(fixed),refitVariance:popVariance(refit)});
