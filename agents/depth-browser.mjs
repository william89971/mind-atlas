import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {extname,resolve} from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium,webkit}=await import(process.env.ATLAS_PLAYWRIGHT||'playwright');
const mobile=process.argv.includes('--webkit');
const axe=process.env.ATLAS_AXE||createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const root=fileURLToPath(new URL('../game/',import.meta.url));
const server=createServer(async(req,res)=>{
  let path=new URL(req.url,'http://localhost').pathname;
  const file=resolve(root,'.'+path+(path.endsWith('/')?'index.html':''));
  try {
    if(!file.startsWith(root)) throw Error();
    const buf=await readFile(file);
    res.setHeader('Content-Type',({'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.json':'application/json','.webmanifest':'application/manifest+json'})[extname(file)]||'application/octet-stream');
    res.end(buf);
  } catch {res.writeHead(404).end();}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const url='http://127.0.0.1:'+server.address().port+'/';
let browser;
const close=()=>new Promise(done=>server.close(done));
try {
 browser=mobile?await webkit.launch():await chromium.launch(process.env.ATLAS_CHROMIUM?{executablePath:process.env.ATLAS_CHROMIUM}:{});
 const p=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1280,height:840},reducedMotion:'reduce'});
 p.setDefaultTimeout(14000);
 const errors=[],violations=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log('page error',e.message)});
 const el=s=>p.locator(s).first(), click=s=>el(s).click(), act=s=>click('[data-action="'+s+'"]');
 const go=async route=>{
   await p.goto(url+'study/#'+route);
   await p.waitForFunction(()=>document.querySelector('main h1'));
   await p.waitForTimeout(80);
 };
 const audit=async name=>{
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflow');
   if(mobile) return;
   if(!await p.evaluate(()=>!!window.axe))await p.addScriptTag({path:axe});
   const result=await p.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])]));
   if(result.length) {console.log(name,JSON.stringify(result));violations.push(name);}
 };
 await p.goto(url);
 await p.waitForFunction(()=>navigator.serviceWorker.controller);
 await go('work');await audit('workshops');
 await go('compute/science');await audit('scientific Python');
 await close();
 await go('standards');await audit('competencies');
 const note=(k,v)=>el('[data-note="'+k+'"]').fill(v);
 await el('#standard-search').fill('covariance');
 assert((await p.locator('.standard:visible').count())>0);
 await click('.standard:visible summary');
 await el('.standard:visible textarea').fill('A covariance estimate.');
 if(!mobile){
   const [d]=await Promise.all([p.waitForEvent('download'),act('depth-audit')]);
   assert.equal(JSON.parse(await readFile(await d.path())).groups.length,8);
 }
 await go('work/ethics');await audit('ethics case');
 await el('#unknown-count').press('End');assert.match(await el('#cohort').innerText(),/88%/);
 await act('depth-ethics');assert.match(await el('#memo-status').innerText(),/decision/);
 await note('ethics-memo','Do not compel a census.');
 await act('depth-ethics');await note('ethics-revision','Respect withdrawal.');
 await audit('reviewed ethics case');
 const state=()=>JSON.parse(localStorage.getItem('mind-atlas-study-v1'));
 for(const {id:k,model:lab,program:code} of await p.evaluate(()=>Depth.index())){
   const r='work/'+k+'/';
   await go('work');await click('[href="#work/'+k+'"]');
   for(let j=0;j<4;j++){
     await note('recap-'+k+j,'My reconstruction '+j);
     if(!j)await audit(k+' reading');
     await click('article [href="#'+r+(j===3?'lab':'read/'+(j+1))+'"]');
   }
   await note('hyp-'+lab,'I predict a difference');
   await act('record');await el('[data-param]').press('ArrowRight');await act('record');
   const runs=(await p.evaluate(state)).runs.slice(-2);
   assert(runs.every(x=>x.lab===lab));assert.notDeepEqual(runs[0].params,runs[1].params);
   await note('interpretation-'+k,'A rival account'); await audit(k+' instrument');
   await click('[href="#compute/science/'+k+'"]');await el('#runtime-status').waitFor();await audit(k+' NumPy');await go(r+'lab');
   await click('[href="#'+r+'build"]');await audit(k+' build');
   await click('[href="#code/'+code+'"]');
   await el('#editor').fill(await p.evaluate(k=>StudyExercises[k][3],code));await act('run-code');
   await p.waitForFunction(()=>!document.querySelector('#output').textContent.includes('Running'));
   assert.match(await el('#output').innerText(),/passed/);
   await go(r+'assess');await audit(k+' assessment');
   for(let i=0;i<2;i++){
     const vals=await p.evaluate(([k,i])=>Workshops[k].tests.map(t=>t[i][1]),[k,i]);
     for(const [j,v] of vals.entries())await el('[name=n'+j+']').fill(String(!i&&!j?999:v));
     await note('draft-'+k,'Defense '+i);
     await el('[name=certainty]').fill('73');await click('#defend button');
     await p.waitForSelector('#verdict details[open]');
     assert((await el('#verdict summary').innerText()).includes(i?'3/3':'2/3'));
     await note('revision-'+k+'-'+i,'More evidence required');
   }
   await click('[href="#'+r+'project"]');await audit(k+' project');
   for(let j=0;j<4;j++)await note('brief-'+k+j,'Commitment '+j);
   await note('review-work-'+k,'Partial');
   if(!mobile){
     const [d]=await Promise.all([p.waitForEvent('download'),act('depth-'+k)]);
     const report=await readFile(await d.path(),'utf8');
     for(const s of ['Commitment 3','Defense 1','More evidence required','A rival account'])assert(report.includes(s));
   }
   await p.reload();assert.equal(await el('[data-note=brief-'+k+'3]').inputValue(),'Commitment 3');
   console.log('Workshop passed',k);
 }
 const saved=await p.evaluate(state);
 assert.equal(saved.runs.length,12);
 await go('today');await click('.depthbar [href="#work/culture/project"]');
 await go('notebook');
 await el('#import').setInputFiles({name:'data.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(saved))});
 await p.waitForSelector('[data-action=replace]');
 await act('replace');await p.reload();
 assert.deepEqual((await p.evaluate(state)).notes,saved.notes);
 assert.deepEqual(errors,[]);assert.deepEqual(violations,[]);
 console.log('Offline workshops, saved records and layout passed',mobile?'WebKit':'Chromium + axe');
}finally{await browser?.close();if(server.listening)await close()}
