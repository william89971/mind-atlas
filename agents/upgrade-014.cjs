const {chromium}=require('playwright'), http=require('node:http'), fs=require('node:fs'), assert=require('node:assert/strict');
const path=require('node:path');
if (!process.argv[2]) throw Error('Pass the game directory of an extracted 0.13.0 archive.');
let root=path.resolve(process.argv[2]);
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
 const b=await chromium.launch(process.env.ATLAS_CHROMIUM?{executablePath:process.env.ATLAS_CHROMIUM}:{});
 try{
 const ctx=await b.newContext(), p=await ctx.newPage();
 ctx.setDefaultTimeout(7000);ctx.on("page",pg=>pg.on("pageerror",console.log));
 await p.goto(url+'?field');
 await p.waitForFunction(()=>navigator.serviceWorker.controller);
 await p.click('[data-arrive="1"]');await p.click('[data-ga-action="study-0-standard"]');await p.click('[data-claim="1"]');
 await p.fill('[data-note]','A pre-upgrade note.');
 const data=()=>JSON.parse(localStorage.getItem("mind-atlas-field-campaign-v2"));
 const before=await p.evaluate(data);
 assert.equal(before.snapshot.mission.credits,5);
 await p.click('.study-link');
 await p.goto(url+'study/#unit/rates');
 await p.fill('[data-note=predict-rates]','prior work');
 await p.click('[data-action=record]');
 await p.goto(url+'study/#check/savings');
 await p.fill('[name=answer]','.3');
 await p.fill('[name=confidence]','90');
 await p.click('#diagnostic button');
 const state=()=>JSON.parse(localStorage.getItem('mind-atlas-study-v1'));
 const study=await p.evaluate(state);
 assert.equal(study.checks.length,1);assert.equal(study.runs.length,1);
 
 assert.equal(await p.evaluate(()=>StudyProgram.version),'1.6.0');
 root=path.resolve(__dirname,'../game');
 const next=ctx.waitForEvent('serviceworker',{timeout:20000});
 await p.evaluate(async()=>{
    const reg=await navigator.serviceWorker.ready;
    await reg.update();
    const incoming=reg.installing||reg.waiting;
    if(!incoming)throw Error('Missing update');
    await new Promise((resolve,reject)=>{
      const done=()=>{
        if(incoming.state==='installed')resolve();
        if(incoming.state==='redundant')reject(Error('Update failed'));
      };
      incoming.addEventListener('statechange',done);done();
    });
 });
 const sw=await next;
 // Even a navigation while waiting must use a consistent set of old files.
 await p.goto(url+'study/#unit/rates');await p.reload();await p.waitForSelector('#plot svg');
 assert.equal(await p.evaluate(()=>StudyProgram.version),'1.6.0');
 const activated=sw.evaluate(async()=>{
   const start=Date.now();
   while((await caches.keys()).includes('mind-atlas-field-0.13.0-r1')){
      if(Date.now()-start>15000)throw Error('Update still waiting');
      await new Promise(r=>setTimeout(r,50));
   }
 });
 await p.close();await activated;
 const q=await ctx.newPage();
 await ctx.setOffline(true);await q.goto(url+"?field");
 await q.waitForSelector('.study-link');
 const after=await q.evaluate(data);
 assert.deepEqual(after.snapshot,before.snapshot);
 assert.deepEqual(after.museum,before.museum);
 await q.click('.study-link');await q.waitForSelector('.hero .primary');
 assert.equal(await q.evaluate(()=>StudyProgram.version),'1.7.0');
 await q.goto(url+'study/#unit/rates');assert.equal(await q.inputValue('[data-note=predict-rates]'),'prior work');
 await q.fill('[data-note=reason-rates]','after upgrade');
 assert.equal(await q.evaluate(()=>JSON.parse(localStorage.getItem('mind-atlas-study-v1')).schema),2);
 const restored=await q.evaluate(state);assert.deepEqual(restored.checks,study.checks);assert.deepEqual(restored.runs,study.runs);
 await q.goto(url+'study/#unit/circuits');await q.waitForSelector('#plot svg');
 assert.deepEqual(await q.evaluate(()=>caches.keys()),['mind-atlas-field-0.14.0-r1']);
 console.log('Chromium offline upgrade 0.13.0 to 0.14.0 verified. Identical snapshot, lab records and notes.');
 }finally{await b.close();server.close()}
})()
