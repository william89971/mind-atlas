const {chromium,webkit}=require('playwright'), http=require('node:http'), fs=require('node:fs'), assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,"../game");
const server=http.createServer((req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname;
 const file=root+pathname+(pathname.endsWith('/')?'index.html':'');
 if (!fs.existsSync(file))return res.writeHead(404).end()
 res.setHeader('Content-Type',({js:'text/javascript',html:'text/html',css:'text/css',json:'application/json',woff2:'font/woff2',webp:'image/webp',png:'image/png'})[file.split('.').pop()]||'application/octet-stream')
 res.end(fs.readFileSync(file))
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const engines=[chromium,webkit].filter(e=>!process.argv[2]||e.name()===process.argv[2]);
 try{
  assert(engines.length,'Select chromium or webkit, or omit the engine to test both.');
  for(const engine of engines){
  const b=await engine.launch(engine===chromium&&process.env.ATLAS_CHROMIUM?{executablePath:process.env.ATLAS_CHROMIUM}:{});
  try{
   const p=await b.newPage(), ctx=p.context();
   p.setDefaultTimeout(38000);
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   const act=k=>p.locator('[data-action="'+k+'"]').first().click();
   const change=async k=>{await p.evaluate(k=>location.hash=k,k)};
   const run=async lang=>{
     await p.waitForSelector('[data-note=cell-'+lang+'0]');
     await act('execute-2');
     await p.waitForSelector('#cellout2 pre');
     const out=await p.innerText('#cellout2 pre');
     assert(await p.locator('#cellout2 svg').count(),out);
     const rows=out.trim().split('\n');
     const err=lang==='science'?Math.sqrt(.05):20*(Math.exp(-2.4)-.8**12);
     assert(Math.abs(+rows.at(-1)-err)<1e-4,out);
     if(lang==='science')assert.deepEqual(JSON.parse(rows[0]).map(x=>x.toFixed(3)),['2.100','2.600']);
     return out;
   };
   await p.goto(url+'study/#compute/science');
   await p.waitForFunction(()=>navigator.serviceWorker.controller);
   await p.reload();
   const online=await run('science');
   assert.equal(await p.evaluate(async()=>(await (await caches.open('atlas-cpython-0283')).keys()).length),6);
   await ctx.setOffline(true);
   await change('compute/python');await run('python');
   await change('compute/science');assert.equal(await run('science'),online);
   for(const [key,pattern] of Object.entries({
     incidence:/Fee and daily surplus 10 90\.0/,
     equilibrium:/Regrets \[0\.0, 0\.25\]\nEquilibrium \(0, 1\)\nEquilibrium \(1, 1\)\nEquilibrium \(1, 2\)/,
     coverage:/Adjusted coverage [^\n]*\nMaximum simulation SE 0\.00790569/,
     samples:/Seconds 0\.5/,selectrt:/Eligible 3/,contracts:/Rate 0\.75/,tally:/Transitions .* 3/,arrays:/Loss 0\.52265625/,areas:/Ratio 4/,grades:/649 0\.5069337.*1\.820756[^\n]*\nSensitivity 634 0\.686119/,recording:/280\.6299.*2501\.687/,updating:/Final prediction 0\.1875/,alarms:/None/,neuro:/shortfall/,psych:/Two-sided p/,computation:/Max update error/,mind:/Reverse countermodels 0/,language:/0.3333/,culture:/RMS discrepancy/,readout:/Decoded degrees 45/,shrink:/Stationary weights/,reconstruct:/Maximum disagreement/,resampling:/Whole-person target/,backdoor:/Equal strata/,habituate:/Peak contrast/,boundaries:/Conditional rows/,inheritance:/One-step check/})){
     if(key==='psych'){
       await change('work/psych/lab');
       await p.fill('[data-note=hyp-conflict]','Order inflates the estimate.');
       await act('record');await p.locator('[data-param=effect]').press('ArrowRight');await act('record');
     }
     await change('compute/science/'+key);
     await p.waitForSelector('[data-note=cell-science-'+key+'0]');
     await act('execute-2');
     await p.waitForSelector('#cellout2 pre');
     const out=await p.innerText('#cellout2 pre');
     assert.match(out,pattern);assert(!out.includes('Error'),out);
     assert(await p.locator('#cellout2 svg').count(),out);
     if(key==='psych')assert.match(out,/'effect': 45/);
     console.log(engine.name(),key,'NumPy analysis passed');
   }
   await change('compute/js');await run('js');
   await p.fill('[data-note=cell-js0]','print([typeof document,typeof localStorage].join(","))');
   await act('execute-0');await p.waitForSelector('#cellout0 pre');
   assert.equal((await p.innerText('#cellout0 pre')).trim(),'undefined,undefined');
   await p.fill('[data-note=cell-js0]','while(true){}');await act('execute-0');await act('halt');
   assert.match(await p.innerText('#cellout0'),/stopped/);
   await change('code/backward');
   await p.fill('#editor',await p.evaluate(()=>StudyExercises.backward[3]));await act('run-code');
   await p.waitForFunction(()=>document.querySelector('#output').textContent.includes('passed'));
   assert(!/failed/.test(await p.innerText('#output')));assert.deepEqual(errors,[]);
   console.log(engine.name(),'forced offline CPython + NumPy, MicroPython, JS, stop, isolation checks and graded worker passed');
  }finally{await b.close()}
 }}finally{server.close()}
})()
