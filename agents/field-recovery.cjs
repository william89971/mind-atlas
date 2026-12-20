// Inject the missing deferred dependency on a return to an existing reading.
const {chromium,webkit}=require('playwright'),{createServer}=require('node:http');
const {readFile}=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'../game'));
let failures=0,hits=0;
const server=createServer(async(req,res)=>{
 const key=new URL(req.url,'http://localhost').pathname;
 const file=path.resolve(root,'.'+(key==='/'?'/index.html':key));
 if(!file.startsWith(root+'/'))return res.writeHead(404).end();
 if(key==='/learning/research.js'){hits++;if(failures>0){failures--;return res.writeHead(503).end();}}
 try{const bytes=await readFile(file);
 res.setHeader('Cache-Control','no-store');
 res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.css':'text/css'})[path.extname(file)]||'application/octet-stream');
 res.end(bytes);}catch{res.writeHead(404).end();}
});
(async()=>{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 try{for(const engine of [chromium,webkit]){
   const b=await engine.launch(engine===chromium&&process.env.ATLAS_CHROMIUM?{executablePath:process.env.ATLAS_CHROMIUM}:{});
   try{
    const p=await b.newPage({serviceWorkers:'block'}),errors=[];
    p.setDefaultTimeout(4500);
    p.on('pageerror',e=>{console.error(e.stack);errors.push(e.message)});
    await p.goto('http://127.0.0.1:'+server.address().port+'/?field');
    await p.click('[data-arrive="2"]');await p.click('nav [data-ui="home"]');await p.click('[data-reading="psych"]');
    await p.fill('[data-reading-note="prediction"]','A prediction');await p.click('[data-reading-action="reveal"]');
    const [a,c]=await p.evaluate(()=>AtlasResearch.psych.key);
    await p.click('[data-design="change-'+a+'"]');await p.click('[data-design="measure-'+c+'"]');
    await p.click('[data-reading-action=check]');
    const input=p.locator('[data-reading-note="explanation"]');
    await input.fill('Preserve the original explanation');
    hits=0;failures=1;await p.reload();
    await p.waitForTimeout(300);console.log(engine.name(),hits,await p.locator('#scene').innerText().then(s=>s.slice(0,55)));assert.equal(await input.inputValue(),'Preserve the original explanation');assert.equal(hits,2);
    const saved=()=>p.evaluate(()=>localStorage.getItem('mind-atlas-field-campaign-v2'));
    const before=await saved();hits=0;failures=8;await p.reload();await p.waitForSelector('[data-retry-field]');
    assert.equal(hits,2);assert.equal(await saved(),before);
    failures=0;await p.click('[data-retry-field]');assert.equal(await input.inputValue(),'Preserve the original explanation');
    assert.deepEqual(errors,[]);console.log(engine.name(),'reading recovery and persistent failure protection passed');
   } finally {await b.close();}
 }}finally{server.close();}
})();
