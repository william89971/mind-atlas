(() => {
  const project=CollegeCatalog.project;
  project('lifgrid','Spike detector audit','Given a constant drive D in mV, time constant tau in ms, recording step h in ms and positive observation count n, return the first sampled time in ms reaching 10 mV from zero. Return −1 if absent. Use the exact passive recurrence. Include a threshold-asymptote test and a halved step.','D,tau,h,n',
    'if(D<=10)return -1; let v=0;\n  for(let k=1;k<=n;k++){v=D+(v-D)*Math.exp(-h/tau);if(v>=10)return k*h;}return -1;',
    [[[20,10,1,100],7],[[20,10,2,10],8],[[10,10,1,100],-1],[[30,10,1,3],-1]]);
  project('interactions','Analyze the paired contrast','Each row contains times [AN,AC,BN,BC]. Return [mean interaction, exact two-sided sign-flip probability] including ties. Enumerate all assignments for up to 12 people. Do not round intermediate integer contrasts. Explain why a deterministic time trend can break the inference.','rows',
    'const a=rows.map(([u,v,w,x])=>x-w-v+u);\n  const sum=a.reduce((s,v)=>s+v,0);let hits=0;\n  for(let i=0;i<2**a.length;i++){let t=0;for(let j=0;j<a.length;j++)t+=a[j]*((i>>j)&1?1:-1);if(Math.abs(t)>=Math.abs(sum))hits++;}\n  return [sum/a.length,hits/2**a.length];',
    [[[[[10,12,10,15],[20,24,20,27]]],[3,.5]],[[[[10,11,10,11],[12,13,14,15]]],[0,1]],[[[[1,3,1,2],[1,3,1,2],[1,3,1,2]]],[-1,.25]]]);
  project('backward','Write reverse differentiation','For h = sigmoid(wx) and y = sigmoid(vh), return [y, dL/dw, dL/dv] for L = (y−t)²/2. Evaluate before any updates. Check an arbitrary point with a central difference and include the absolute discrepancy in your report.','x,w,v,t',
    'const s=z=>1/(1+Math.exp(-z));\n  const h=s(w*x),y=s(v*h),e=(y-t)*y*(1-y);\n  return [y,e*v*h*(1-h)*x,e*h];',
    [[[1,0,0,1],[.5,0,-.0625]],[[1,0,2,1],[.73105857863,-.02643854639,-.02643854639]],[[0,2,-2,0],[.26894142137,0,.02643854639]]]);
  project('scopecheck','Find a counterinterpretation','Each row is a person and each column a candidate region. 1 means related. For a nonempty rectangular binary matrix return [all have some, some serves all, counterexample to the forward implication] as three zero or one numbers. Check a non-square structure.','a',
    'const each=a.every(row=>row.some(Boolean));\n  const one=a[0].some((_,j)=>a.every(row=>row[j]));\n  return [+each,+one,+(each&&!one)];',
    [[[[[1,0],[0,1]]],[1,0,1]],[[[[1,1],[0,1],[1,1]]],[1,1,0]],[[[[0],[1]]],[0,0,0]]]);
  project('heldout','Separate familiar and unfamiliar items','Each row is [known flag, observed class, predicted class, positive frequency]. Return [frequency-weighted accuracy, accuracy across unknown types counting each row once]. Each type appears once. At least one unknown type is present. Test a familiar type with large frequency.','items',
    'const unseen=items.filter(r=>!r[0]);\n  const hit=([,y,z])=>y===z;\n  const total=xs=>xs.reduce((s,r)=>s+r[3],0);\n  return [total(items.filter(hit))/total(items),unseen.filter(hit).length/unseen.length];',
    [[[[[1,0,0,8],[0,1,0,1],[0,1,1,1]]],[.9,.5]],[[[[0,2,0,4],[0,1,1,1]]],[.2,.5]]]);
  project('diversity','Track diversity across histories','Each row gives counts of variant A at the same time across equally sized groups of size n. Return an array of [mean share, mean within-group disagreement] pairs. Prove why pooling first changes the second statistic.','rows,n',
    'return rows.map(a=>{const p=a.map(x=>x/n);const avg=f=>p.reduce((s,x)=>s+f(x),0)/p.length;return [avg(x=>x),avg(x=>2*x*(1-x))];});',
    [[[[[2,2],[0,4],[1,3]],4],[[.5,.5],[.5,0],[.5,.375]]],[[[[0,0],[1,1]],1],[[0,0],[1,0]]]]);
})();
