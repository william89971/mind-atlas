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
 await p.waitForSelector('.cover');await p.waitForFunction(()=>navigator.serviceWorker.controller);
 await close();
 await audit('Academy');
 await click('.cover .primary');await p.waitForSelector('[data-coach=ready]');
 await el('[data-coach=ready] input').fill('2');await click('[data-coach=ready] .btn');
 assert.match(await el('[data-coach=ready] [role=status]').innerText(),/half/);
 await click('.mast .ask');await click('button:has-text("Identify my mistake")');
 assert.match(await el('#support').innerText(),/You tried 2/);
 await audit('Mentor');await p.keyboard.press('Escape');
 await el('[data-coach=repair] input').fill('.75');await click('[data-coach=repair] button');
 assert.match(await el('[data-coach=repair] [role=status]').innerText(),/Correct/);
 await el('[data-coach=ready] input').fill('0.5');await click('[data-coach=ready] .btn');
 await el('[data-note=iq-predict-1]').fill('Reward could shift both decisions.');
 await p.reload();assert.equal(await el('[data-note=iq-predict-1]').inputValue(),'Reward could shift both decisions.');
 for(let n=1;n<=7;n++){
   await go('inquiry/'+n);await audit('investigation '+n);
   const mode=el('[data-case]');await mode.press('ArrowRight');
   const answers=await p.evaluate(n=>Inquiry.chapters[n-1].steps(+document.querySelector('[data-case]').value).map(s=>String(s[1])),n);
   for(const [i,s] of answers.entries()){
     const step='[data-coach="'+i+'"]';
     await el(step+' input').fill(s);await click(step+' button');
     assert.match(await el(step+' [role=status]').innerText(),/Correct/);
   }
   if(n===4){
     assert.equal(await el("#wave svg path").getAttribute("fill"),"none");
     assert.match(await el('#wave').innerText(),/2501.69/);
     await el('[data-window]').press('ArrowRight');await el('[data-frequency]').selectOption('3');
     assert.match(await el('#wave').innerText(),/3–7/);
   }
   if(n===5){
     await el('[data-sequence]').fill('203');assert.match(await el('#sequence').innerText(),/binary/);
     await el('[data-sequence]').fill('0011');assert.match(await el('#sequence').innerText(),/0.75/);
   }
   await click('[href="#trial/'+n+'"]');
   await click('.mast .ask');assert.equal(await p.locator('#mentor .actions').count(),0);await click('#close-help');
   const answer=await p.evaluate(n=>Inquiry.studyCase(n,0)[1],n);
   await el('[name=a'+n+']').fill(String(answer));await el('[name=c'+n+']').fill('80');
   if(n===1)await el('[name=help]').check();
   await click('#transfer-check button');
   assert.match(await el('#transfer-result').innerText(),n===1?/Assisted · calculation correct/:/No help recorded · calculation correct/);
 }
 await go('compute/science/recording');await el('h2:has-text("Construct the contrast")').waitFor();await audit('recording notebook');
 await go('inquiry/project');await audit('project');
 await el('[data-note=iq-plan]').fill('Counterbalance order.');await p.reload();
 assert.equal(await el('[data-note=iq-plan]').inputValue(),'Counterbalance order.');
 await go('seminar/understanding');await audit('Seminar');
 await el('[data-note=debate-understanding-claim]').fill('Suspend <judgment>');
 await click('[data-branch=debate-understanding-claim]');
 assert.equal(await p.evaluate(()=>document.activeElement.dataset.note),'debate-understanding-claim');
 await go('trial/all');await audit('exam');
 await p.evaluate(()=>{
   const data=JSON.parse(localStorage.getItem('mind-atlas-study-v1'));
   const rows=JSON.parse(data.notes['iqlog-1']);rows[0][0]-=8*86400000;
   data.notes['iqlog-1']=JSON.stringify(rows);localStorage.setItem('mind-atlas-study-v1',JSON.stringify(data));
 });
 await p.reload();await go('today');assert.match(await el('main').innerText(),/Inquiry review due/);
 await go('trial/all');
 for(let i=1;i<=7;i++){
   const answer=await p.evaluate(i=>Inquiry.studyCase(i,1)[1],i);
   await el('[name=a'+i+']').fill(String(answer));await el('[name=c'+i+']').fill('65');
 }
 await click('#transfer-check button');
 assert.match(await el('#transfer-result').innerText(),/Delayed · no help recorded · calculation correct/);
 await go('check/rates');
 const distractor=await p.evaluate(()=>Assessment.item('rates',0)[2]);
 await el('[name=answer]').fill(String(distractor));await click('.mast .ask');await click('button:has-text("Identify my mistake")');
 assert.match(await el('#support').innerText(),/conditioned on flags/);await click('#close-help');
 await go('unit/rates');await click('.mast .ask');await click('button:has-text("Worked example")');
 await el('[data-rehearsal] input').fill('3');await click('[data-rehearsal] button');
 assert.match(await el('[data-rehearsal] [role=status]').innerText(),/Revisit/);
 await el('[data-rehearsal] input').fill('.8');await click('[data-rehearsal] button');
 assert.match(await el('[data-rehearsal] [role=status]').innerText(),/holds/);
 await click('#close-help');await el('#quiz input').fill('.8');await click('#quiz button');
 assert.match(await el('#practice').innerText(),/Guided practice recorded/);
 await go('notebook');await audit('notes');
 const backup=await p.evaluate(()=>StudyCore.validate(JSON.parse(localStorage.getItem('mind-atlas-study-v1'))));
 await el('#import').setInputFiles({name:'study.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))});
 await act('replace');await p.reload();
 assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('mind-atlas-study-v1'))),backup);
 await p.setViewportSize({width:320,height:700});
 for(const r of ['academy','inquiry','inquiry/4','trial/all','transcript','seminar','compute/science/recording']){await go(r);await audit('narrow '+r);}
 assert.deepEqual(errors,[]);assert.deepEqual(violations,[]);
 console.log('Offline inquiry, recorded data, error coaching, counterargument, assisted and delayed forms, restoration and narrow layout passed',mobile?'WebKit':'Chromium + axe');
}finally{await browser?.close();if(server.listening)await close()}
